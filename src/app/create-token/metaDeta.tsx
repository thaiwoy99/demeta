import { Keypair, PublicKey, Connection } from "@solana/web3.js";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { 
  createMetadataAccountV3,
} from "@metaplex-foundation/mpl-token-metadata";
import { 
  fromWeb3JsPublicKey 
} from "@metaplex-foundation/umi-web3js-adapters";
import { clusterApiUrl } from "@solana/web3.js";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { walletAdapterIdentity } from "@metaplex-foundation/umi-signer-wallet-adapters";
import { Metaplex, irysStorage } from "@metaplex-foundation/js";
import { walletAdapterIdentity as jsWalletAdapterIdentity } from "@metaplex-foundation/js";

import type { WalletContextState } from "@solana/wallet-adapter-react";
import { DemataMetadata, DemataTokenFormInput } from "./demeta";

// ==================== IMAGE UPLOAD TO ARWEAVE ====================

/**
 * Upload image to Arweave using Metaplex/Irys
 * Permanent storage paid with SOL
 */
export async function uploadImageToArweave(
  file: File,
  wallet: WalletContextState["wallet"],
  connection: Connection
): Promise<string> {
  try {
    if (!wallet?.adapter) {
      throw new Error('Wallet not connected');
    }

    // Initialize Metaplex with wallet adapter
    const metaplex = Metaplex.make(connection)
      .use(jsWalletAdapterIdentity(wallet.adapter))
      .use(
        irysStorage({
          address: "https://devnet.bundlr.network",
          providerUrl: connection.rpcEndpoint,
          timeout: 60000,
        })
      );

    console.log('Uploading image to Arweave via Irys...');

    // Convert File to Buffer and create MetaplexFile
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const metaplexFile = {
      buffer,
      fileName: file.name,
      displayName: file.name,
      uniqueName: `${Date.now()}-${file.name}`,
      contentType: file.type,
      extension: file.name.split('.').pop() || '',
      tags: [],
    };

    // Upload to Arweave
    const imageUri = await metaplex.storage().upload(metaplexFile);
    
    console.log('✅ Image uploaded to Arweave:', imageUri);
    return imageUri;
  } catch (error) {
    console.error('❌ Error uploading image to Arweave:', error);
    throw error;
  }
}

// ==================== METADATA UPLOAD TO ARWEAVE ====================

/**
 * Upload metadata JSON to Arweave using Metaplex/Irys
 * Permanent storage with one-time SOL payment
 */
export async function uploadMetadataToArweave(
  metadata: DemataMetadata,
  wallet: WalletContextState["wallet"],
  connection: Connection
): Promise<string> {
  try {
    if (!wallet?.adapter) {
      throw new Error('Wallet not connected');
    }

    console.log('Uploading metadata to Arweave via Irys...');

    // Initialize Metaplex with wallet adapter
    const metaplex = Metaplex.make(connection)
      .use(jsWalletAdapterIdentity(wallet.adapter))
      .use(
        irysStorage({
          address: "https://devnet.bundlr.network",
          providerUrl: connection.rpcEndpoint,
          timeout: 60000,
        })
      );

    // Upload metadata using Metaplex NFT standard
        // Normalize attributes so all attribute values are strings (Metaplex expects value?: string)
        const normalizedAttributes = (metadata.attributes || []).map((attr) => ({
          ...attr,
          value: attr.value != null ? String((attr as any).value) : undefined,
        }));
    
        const { uri } = await metaplex.nfts().uploadMetadata({
          name: metadata.name,
          symbol: metadata.symbol,
          description: metadata.description || '',
          image: metadata.image || '',
          external_url: metadata.external_url || '',
          attributes: normalizedAttributes,
          properties: {
            files: metadata.image ? [{
              uri: metadata.image,
              type: 'image/png' // Adjust based on actual file type
            }] : [],
            category: 'image',
          }
        });
        
        console.log('✅ Metadata uploaded to Arweave:', uri);
        return uri;
  } catch (error) {
    console.error('❌ Error uploading metadata to Arweave:', error);
    throw error;
  }
}

// ==================== CREATE ON-CHAIN METADATA ACCOUNT ====================

/**
 * Create Metaplex metadata account on Solana blockchain
 * This should be called AFTER the Demata token mint is created
 */
export async function createDemataMetadataAccount(
  demataMint: PublicKey,
  metadataUri: string,
  name: string,
  symbol: string,
  wallet: WalletContextState["wallet"] | null
): Promise<PublicKey> {
  try {
    const network = WalletAdapterNetwork.Devnet;
    const rpcUrl = clusterApiUrl(network);
    const umi = createUmi(rpcUrl);

    if (!wallet?.adapter) {
      throw new Error("Wallet not connected");
    }

    // Use wallet as authority
    umi.use(walletAdapterIdentity(wallet.adapter));

    const METADATA_PROGRAM_ID = new PublicKey(
      "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
    );

    const [metadataPda] = PublicKey.findProgramAddressSync(
      [
        Buffer.from("metadata"),
        METADATA_PROGRAM_ID.toBuffer(),
        demataMint.toBuffer(),
      ],
      METADATA_PROGRAM_ID
    );

    console.log("Creating metadata account at:", metadataPda.toBase58());

    await createMetadataAccountV3(umi, {
      metadata: fromWeb3JsPublicKey(metadataPda),
      mint: fromWeb3JsPublicKey(demataMint),
      mintAuthority: umi.identity,
      payer: umi.identity,
      updateAuthority: umi.identity,
      data: {
        name,
        symbol,
        uri: metadataUri,
        sellerFeeBasisPoints: 0,
        creators: null,
        collection: null,
        uses: null,
      },
      isMutable: true,
      collectionDetails: null,
    }).sendAndConfirm(umi);

    console.log("✅ Metadata account created successfully:", metadataPda.toBase58());
    return metadataPda;
  } catch (error) {
    console.error("❌ Error creating metadata account:", error);
    throw error;
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Create metadata object from form input
 */
export function createDemataMetadata(
  input: DemataTokenFormInput,
  creatorAddress: string,
  imageUrl?: string
): DemataMetadata {
  return {
    name: input.name,
    symbol: input.ticker,
    description: `Demata basket token containing ${input.tokens.length} Solana tokens`,
    image: imageUrl,
    external_url: input.socialLinks || undefined,
    creator: creatorAddress,
    attributes: [
      {
        trait_type: 'Token Count',
        value: input.tokens.length,
      },
      {
        trait_type: 'Type',
        value: 'Demata Basket',
      },
      {
        trait_type: 'Creator',
        value: creatorAddress,
      },
    ],
  };
}

/**
 * Complete metadata workflow:
 * 1. Upload image to Arweave (if provided)
 * 2. Create metadata JSON with image URL
 * 3. Upload metadata to Arweave
 * 4. Return metadata URI
 */
export async function handleCompleteMetadataUpload(
  metadata: DemataMetadata,
  wallet: WalletContextState["wallet"],
  connection: Connection,
  imageFile?: File | null
): Promise<string> {
  try {
    if (!wallet?.adapter) {
      throw new Error('Wallet not connected');
    }

    // Step 1: Upload image if provided
    let imageUrl: string | undefined;
    if (imageFile) {
      console.log('📸 Uploading image to Arweave...');
      imageUrl = await uploadImageToArweave(imageFile, wallet, connection);
      console.log('✅ Image uploaded:', imageUrl);
    }

    // Step 2: Update metadata with image URL
    const completeMetadata: DemataMetadata = {
      ...metadata,
      image: imageUrl,
    };

    // Step 3: Upload metadata JSON to Arweave
    console.log('📄 Uploading metadata to Arweave...');
    const metadataUri = await uploadMetadataToArweave(
      completeMetadata,
      wallet,
      connection
    );
    console.log('✅ Metadata uploaded:', metadataUri);

    return metadataUri;
  } catch (error) {
    console.error('❌ Error in complete metadata upload:', error);
    throw error;
  }
}

// ==================== COST ESTIMATION ====================

/**
 * Estimate Arweave storage cost in SOL
 * Approximate: 0.00001 SOL per KB
 */
export function estimateStorageCost(fileSizeKB: number): number {
  const SOL_PER_KB = 0.00001;
  return fileSizeKB * SOL_PER_KB;
}

/**
 * Get estimated cost for image + metadata upload
 */
export async function getUploadCostEstimate(
  imageFile: File | null,
  metadata: DemataMetadata
): Promise<{ imageCost: number; metadataCost: number; total: number }> {
  let imageCost = 0;
  
  if (imageFile) {
    const imageSizeKB = imageFile.size / 1024;
    imageCost = estimateStorageCost(imageSizeKB);
  }

  const metadataJson = JSON.stringify(metadata);
  const metadataSizeKB = new Blob([metadataJson]).size / 1024;
  const metadataCost = estimateStorageCost(metadataSizeKB);

  return {
    imageCost,
    metadataCost,
    total: imageCost + metadataCost
  };
}

// ==================== USAGE EXAMPLE ====================

/*
// In your component:

import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import {
  handleCompleteMetadataUpload,
  createDemataMetadataAccount,
  createDemataMetadata,
  getUploadCostEstimate,
} from '@/lib/demata-metadata-utils';

const { wallet, publicKey } = useWallet();
const { connection } = useConnection();

// Estimate cost before upload
const costEstimate = await getUploadCostEstimate(imageFile, metadata);
console.log(`Estimated cost: ${costEstimate.total.toFixed(6)} SOL`);

// Step 1: Create metadata object
const metadata = createDemataMetadata(
  formInput,
  publicKey.toBase58(),
  undefined // imageUrl will be added during upload
);

// Step 2: Upload image + metadata to Arweave
const metadataUri = await handleCompleteMetadataUpload(
  metadata,
  wallet,
  connection,
  imageFile
);

// Step 3: Create Demata token with metadata URI
const transaction = await basket.create(
  formData.name,
  formData.ticker,
  metadataUri,  // ← Arweave URI (permanent!)
  publicKey,
  tokenComponents
);

// Step 4: Sign and send
const signedTx = await signTransaction(transaction);
const signature = await sendTransaction(signedTx, connection);
await connection.confirmTransaction(signature);

// Step 5: Create on-chain metadata account (if needed)
const demataMintAddress = /* get from transaction */;

'use client'
import React, { useState,useEffect } from 'react'
import { Link,ChevronDown,Images,FileImage,File ,Coins} from 'lucide-react'
import Image from 'next/image'
import getBasketClass from '@deserialize/meta-sdk'
import { CurrentTokenInput, DEMATA_CONSTRAINTS, DemataTokenFormInput, formInputToTokenComponents, TokenInput,validateDemataForm} from './demeta'
import { PublicKey, Keypair } from '@solana/web3.js'
import { getTokenDetails_DEXSCREENER } from './Tokens'
import { TokenDetails } from './Dextype'
import { createDemataMetadata, createDemataMetadataAccount, handleCompleteMetadataUpload } from './metaDeta'
import { useWalletContext } from '@/context/WalletFuncProvider'


const page = () => {
  const [openAddCoinModal, setOpenAddCoinModal] = useState<boolean>(false)
  const { publicKey,signTransaction,sendTransaction,connection ,wallet} = useWalletContext()
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [balanceInfo, setBalanceInfo] = useState<{
    balance: number;
    sufficient: boolean;
  } | null>(null);
  

     // Basic form data
  const [formData, setFormData] = useState({
    name: '',
    ticker: '',
    socialLinks: '',
    image: null as File | null,
  });
  // Tokens for blockchain (only what's needed for transaction)
  const [tokens, setTokens] = useState<TokenInput[]>([]);

  // Full token details (for display purposes)
  const [tokenDetails, setTokenDetails] = useState<TokenDetails[]>([]);

  // Current token being input (before adding)
  const [currentToken, setCurrentToken] = useState<CurrentTokenInput>({
    mintAddress: '',
    percentage: 0,
    priceInSol: '',
  });

  // Validation states
  const [isValidMint, setIsValidMint] = useState(false);
  const [isLoadingTokenDetails, setIsLoadingTokenDetails] = useState(false);
  const [fetchedDetails, setFetchedDetails] = useState<TokenDetails | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  // ==================== FETCH TOKEN DETAILS ====================

  // Fetch token details when valid mint address is entered

useEffect(() => {
  // Only run validation if the user has typed something
  if (!currentToken.mintAddress) {
    setIsValidMint(false);
    setFetchedDetails(null);
    return;
  }

  const fetchDetails = async () => {
    try {
      // Trim any extra spaces
      const mintAddr = currentToken.mintAddress.trim();

      // Validate Solana address format (throws if invalid)
      const pubkey = new PublicKey(mintAddr);

      // ✅ If no error above, it's a valid Solana address
      setIsValidMint(true);
      setIsLoadingTokenDetails(true);

      // Fetch token details from your API
      const details = await getTokenDetails_DEXSCREENER(mintAddr);
      console.log('Fetched token details:', details);

      if (details) {
        setFetchedDetails(details);

        // Auto-fill price in SOL if available
        if (details.priceNative) {
          setCurrentToken(prev => ({
            ...prev,
            priceInSol: details.priceNative.toString(),
          }));
        }
      } else {
        setFetchedDetails(null);
      }
    } catch (error) {
      console.error("Error fetching token details:", error);
      setIsValidMint(false);
      setFetchedDetails(null);
    } finally {
      setIsLoadingTokenDetails(false);
    }
  };

  // Debounce to avoid too many API calls
  const timeoutId = setTimeout(fetchDetails, 500);
  return () => clearTimeout(timeoutId);
}, [currentToken.mintAddress]);

    

    // ==================== ADD TOKEN HANDLER ====================

  const handleAddToken = () => {
    // Validation checks
    if (!currentToken.mintAddress.trim()) {
      alert('Please enter a mint address');
      return;
    }

    if (!isValidMint) {
      alert('Invalid Solana mint address');
      return;
    }

    if (!currentToken.percentage || currentToken.percentage <= 0) {
      alert('Please enter a valid percentage greater than 0');
      return;
    }

    if (!currentToken.priceInSol || parseFloat(currentToken.priceInSol) <= 0) {
      alert('Please enter a valid price in SOL');
      return;
    }

    // Check if max tokens reached
    if (tokens.length >= DEMATA_CONSTRAINTS.MAX_TOKENS) {
      alert(`Maximum ${DEMATA_CONSTRAINTS.MAX_TOKENS} tokens allowed`);
      return;
    }

    // Check for duplicate
    const isDuplicate = tokens.some(
      t => t.mintAddress.toLowerCase() === currentToken.mintAddress.toLowerCase()
    );

    if (isDuplicate) {
      alert('This token has already been added. Each token can only be added once.');
      return;
    }

    // Check if total percentage would exceed 100%
    const currentTotal = tokens.reduce((sum, t) => sum + t.percentage, 0);
    if (currentTotal + currentToken.percentage > 100) {
      alert(
        `Adding this token would exceed 100%.\n\n` +
        `Current total: ${currentTotal}%\n` +
        `Adding: ${currentToken.percentage}%\n` +
        `New total would be: ${currentTotal + currentToken.percentage}%`
      );
      return;
    }

    // Add to tokens array (for blockchain)
    const newToken: TokenInput = {
      mintAddress: currentToken.mintAddress,
      percentage: currentToken.percentage,
      priceInSol: currentToken.priceInSol,
    };

    setTokens(prev => [...prev, newToken]);

    // Add to token details array (for display) if we have fetched details
    if (fetchedDetails) {
      setTokenDetails(prev => [...prev, fetchedDetails]);
    }

    // Clear current input
    setCurrentToken({
      mintAddress: '',
      percentage: 0,
      priceInSol: '',
    });
    setFetchedDetails(null);
    setIsValidMint(false);

    console.log('Token added successfully');
  };



    // ==================== VALIDATION ====================

  useEffect(() => {
    // Build complete form input for validation
    const completeFormInput: DemataTokenFormInput = {
      ...formData,
      tokens,
    };

    const validation = validateDemataForm(completeFormInput);
    if (!validation.isValid) {
      setErrors(validation.errors.map(e => e.message));
    } else {
      setErrors([]);
    }
  }, [formData, tokens]);

  // ==================== SUBMIT HANDLER (COMPLETE FLOW) ====================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check wallet
    if (!publicKey || !signTransaction || !sendTransaction || !connection) {
      alert('Please connect your wallet first');
      return;
    }

    // Check balance
    if (balanceInfo && !balanceInfo.sufficient) {
      alert(
        `Insufficient balance!\n\n` +
        `You need at least 0.05 SOL for transaction fees.\n` +
        `Current balance: ${balanceInfo.balance.toFixed(4)} SOL`
      );
      return;
    }

    // Check tokens
    if (tokens.length < DEMATA_CONSTRAINTS.MIN_TOKENS) {
      alert(`Please add at least ${DEMATA_CONSTRAINTS.MIN_TOKENS} tokens`);
      return;
    }

    // Check percentage
    const totalPercentage = tokens.reduce((sum, t) => sum + t.percentage, 0);
    if (totalPercentage !== 100) {
      alert(`Total percentage must equal 100%. Current: ${totalPercentage}%`);
      return;
    }

    // Check validation errors
    if (errors.length > 0) {
      alert(`Please fix errors:\n\n${errors.join('\n')}`);
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('[Step 1] Validating form data...');
      
      // Build complete form input
      const completeFormInput: DemataTokenFormInput = {
        name: formData.name,
        ticker: formData.ticker,
        socialLinks: formData.socialLinks,
        image: formData.image,
        tokens,
      };

      // Validate
      const validation = validateDemataForm(completeFormInput);
      if (!validation.isValid) {
        throw new Error(`Validation failed: ${validation.errors.map(e => e.message).join(', ')}`);
      }

      console.log('[Step 2] Converting tokens to blockchain format...');
      
      // Convert tokens to DemataTokenComponent format
      const tokenComponents = formInputToTokenComponents(tokens);
      
      console.log('Token components:', tokenComponents);

      console.log('[Step 3] Creating metadata...');
      
      // Create metadata object
      const metadata = createDemataMetadata(
        completeFormInput,
        publicKey.toBase58(),
        undefined // imageUrl will be added by handleCompleteMetadataUpload
      );

      console.log('[Step 4] Uploading image and metadata to IPFS...');
      
      // Step 4: Upload image + metadata to Arweave

      const metadataUri = await handleCompleteMetadataUpload(
    metadata,
  wallet,
  connection,
  
formData.image
      );
      
      console.log('Metadata URI:', metadataUri);

      console.log('[Step 5] Creating transaction...');
      
      // Get basket instance
      const tempKeypair = Keypair.generate();
      const basket = getBasketClass(tempKeypair, "https://devnet.helius-rpc.com/?api-key=535c2be4-cf9d-405f-a185-ae81810d97ee");

      /* // Create transaction
      const transaction = await basket.create(
        formData.name,
        formData.ticker,
        metadataUri,
        publicKey, // User's wallet is the authority
        tokenComponents // ← Converted to DemataTokenComponent[]
      );

      console.log('[Step 6] Requesting wallet signature...');

      // Sign transaction
      const signedTx = await signTransaction(transaction);
      
      console.log('[Step 7] Sending transaction to Solana...');

      // Send transaction
      const signature = await sendTransaction(signedTx, connection);
      
      console.log('Transaction sent:', signature);

      console.log('[Step 8] Waiting for confirmation...');

      // Wait for confirmation
      await connection.confirmTransaction(signature, 'confirmed');

      const txInfo = await connection.getTransaction(signature, {
  commitment: 'confirmed'
});

// Extract mint address from logs/accounts
//const demataMintAddress = /* parse from txInfo */
/*
await createDemataMetadataAccount(
  demataMintAddress,
  metadataUri,
  formData.name,
  formData.ticker,
  wallet
);


      // Success!
      alert(
        `🎉 Success! Your Demata token has been created!\n\n` +
        `Transaction: ${signature}\n\n` +
        `Metadata URI: ${metadataUri}\n\n` +
        `View on Solana Explorer:\n` +
        `https://explorer.solana.com/tx/${signature}?cluster=devnet`
      ); */

      // Create transaction
    const transaction = await basket.create(
      formData.name,
      formData.ticker,
      metadataUri,
      publicKey,
      tokenComponents
    );

    // ✅ Get latest blockhash BEFORE sending
    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash('finalized');
    transaction.recentBlockhash = blockhash;
    transaction.feePayer = publicKey;

    // Sign transaction
    const signedTx = await signTransaction(transaction);

    console.log('Sending transaction...');

    // Send transaction
    const signature = await sendTransaction(signedTx, connection);

    console.log('Transaction sent:', signature);
    console.log('Waiting for confirmation...');

    // ✅ Confirm with new method
    const confirmation = await connection.confirmTransaction({
      signature,
      blockhash,
      lastValidBlockHeight
    }, 'confirmed');

    if (confirmation.value.err) {
      throw new Error(`Transaction failed: ${JSON.stringify(confirmation.value.err)}`);
    }

    console.log('✅ Transaction confirmed!');

    // ✅ Get transaction details (if needed for mint address)
    const txInfo = await connection.getTransaction(signature, {
      maxSupportedTransactionVersion: 0,
      commitment: 'confirmed'
    });

    console.log('Transaction info:', txInfo);

    // Extract mint address from transaction (if needed)
    // const demataMintAddress = /* parse from txInfo */;

    // Success!
    alert(
      `🎉 Success! Demata token created!\n\n` +
      `Transaction: ${signature}\n\n` +
      `Metadata URI: ${metadataUri}\n\n` +
      `View on Explorer:\n` +
      `https://explorer.solana.com/tx/${signature}?cluster=devnet`
    );


      // Reset form
      setFormData({
        name: '',
        ticker: '',
        socialLinks: '',
        image: null,
      });
      setTokens([]);
      setTokenDetails([]);
      setCurrentToken({
        mintAddress: '',
        percentage: 0,
        priceInSol: '',
      });

      console.log('✅ Demata token creation completed successfully!');

    } catch (error: any) {
      console.error('❌ Error creating token:', error);
      alert(`Error: ${error.message || 'Failed to create Demata token'}`);
    } finally {
      setIsSubmitting(false);
    }
  }


  // Handle opening the Add Coin modal



const HandleOpenCoinModal =()=>{
    setOpenAddCoinModal(true)

  }
  





  return (
<main className='mt-[150px] px-10' >
  <h3 className='font-montserrat text-base font-bold mb-10'>Create New Token</h3>
  <form onSubmit={handleSubmit}  className=''>

     <section className='flex items-start justify-between mb-20'>    
      <section className='font-montserrat w-[56%] '>
       { /*Token name and Ticker */}
        <div className='mb-4  flex items-start justify-between'>
          {/*Token name */}
      <div   className=' flex flex-col space-y-2 w-[49%] '>
        <label htmlFor="Token" className='text-[12px] font-semibold'>Token Name</label>
        <input
          type="text"
          id="Token"
          placeholder=" Name your coin"
          
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            maxLength={DEMATA_CONSTRAINTS.MAX_NAME_LENGTH}
            
            required
          className='border border-[#FFFFFF2E] focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none rounded-[8px] p-2.5 placeholder:text-sm placeholder:font-normal '
        />
        </div>

          {/*Ticker */}

        <div  className=' flex flex-col space-y-2 w-[49%]'>
        <label htmlFor="ticker" className='text-[12px] font-semibold '>Ticker</label>
        <input
          type="text"
          id="ticker"
          placeholder=" Add a coin ticker (e.g. DOGE)"
                      value={formData.ticker}
            onChange={(e) => setFormData({ ...formData, ticker: e.target.value.toUpperCase() })}
            maxLength={DEMATA_CONSTRAINTS.MAX_SYMBOL_LENGTH}
            required

          className='border border-[#FFFFFF2E] focus:ring-2 focus:ring-yellow-500 focus:border-transparent rounded-[8px] p-2.5 placeholder:text-sm placeholder:font-normal '
        />
           </div>
        </div>



                <div className='mb-20  '>      
        <div  className='flex items-center space-x-2 text-[#F8F1FC] '>
          <Link  className=' size-[10px]'/>
          <label className='text-[12px] font-normal '>Add social links <span className='text-[#495365]'>(Optional)</span></label>
          <ChevronDown  className=' w-2 h-1'/>

        </div>
          <input
            type="url"
            placeholder="https://twitter.com/yourtoken"
            value={formData.socialLinks}
            onChange={(e) => setFormData({ ...formData, socialLinks: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          />
        </div>


        {/*select tokens*/}

        <div className='relative'>

        <div className=' w-full px-2 py-3 rounded-xl  bg-[#100D01] border-[1.16px] border-[#191919] shadow-[0px_1.16px_2.33px_0px_rgba(0,0,0,0.03)]' >
          <h4 className='text-base font-medium mb-2'>Add coins to Your Meta Token</h4>
<p className='font-normal text-xs text-[#ACADAE] mb-10'>Sum of tatal percentage must be equals to 100% </p>
<button className=
'py-2.5 bg-[#FFC800] rounded-full font-medium text-sm w-full text-black'

     onClick={HandleOpenCoinModal} type='button'>Add coin</button>
                   
                           {/* added coins*/}

                <div className='flex items-center space-x-3 mt-6'>

             {Array.from({ length:5 }).map((_, i) => (
              <div key ={i} className='bg-[#141415] border-[#191919] border-[1.16px] 
              size-[65px]  rounded-full flex justify-center items-center shadow-[0px_1.16px_2.33px_0px_rgba(0,0,0,0.03)]'>
        
          <Image src='/Images/Cryptocurrency.png' alt =''  width={47} height={46} />
        
        </div>
      ))}
      </div>


      <div className='flex items-center space-x-8'>
      <p className=' font-normal text-xs flex items-center space-x-3'>Preview Coins <ChevronDown className='size-4'/></p>
      <p className='font-light text-[10px]  text-[#FFD700] '>How it works?</p>

      </div>
      
      </div>


      {/*Add coins Modal*/}
      {/* Background overlay */}
      <div
        className={`absolute inset-0  items-start pt-[60px] bg-black/50 z-50
          transition-opacity duration-300 ease-in-out
          ${openAddCoinModal ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
        onClick={() => setOpenAddCoinModal(false)}
      >

      <div onClick={(e) => e.stopPropagation()} className={`w-[70%] bg-[#100D01] rounded-xl px-4 pb-10 shadow-lg pt-3 absolute top-[60px]
          transition-all duration-300 ease-in-out transform
          ${
            openAddCoinModal
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-95 pointer-events-none"
          }`}>
        <input type="text" placeholder=' input mint address'  
        className='w-full rounded-full border-[0.5px]  mb-3 border-[#FFFFFFE5] placeholder:text-xs
         placeholder:font-montserrat placeholder:font-normal px-2.5 py-1.5 '
                 value={currentToken.mintAddress}
                onChange={(e) => setCurrentToken({ 
                  ...currentToken, 
                  mintAddress: e.target.value 
                })}
/>
         <p className='text-xs font-bold text-[#ACADAE]'>Top coins</p>

             <div className='flex items-center justify-around mt-6'>

             {Array.from({ length:5 }).map((_, i) => (
              <div className='' key={i}>  
          <Image src='/Images/Cryptocurrency.png' alt =''  width={47} height={46} />
        
        </div>
      ))}
      </div>

      <div  className='flex items-center space-x-2 mb-4'>
        <div className=' font-light text-[#B6B6B6] flex items-center '>Coin Power <p  className=' ml-2 bg-[#909090] text-black flex text-bold justify-center text-[6px]  items-center size-3  rounded-full'>i</p> </div>
        <input  
        type="number"
                  placeholder="e.g., 50"
                  value={currentToken.percentage || ''}
                  onChange={(e) => setCurrentToken({ 
                    ...currentToken, 
                    percentage: parseFloat(e.target.value) || 0 
                  })}
                  min="0"
                  max="100"
                  step="0.01"
        className=' outline-none bg-[#2B2B2B] w-[50%] px-2   py-1.5 placeholder:text-sm font-light rounded-full '/>
        

      </div>
      

     <button type='button' className='font-medium bg-[#FFD700] 
     w-full py-2 rounded-full text-black' onClick={handleAddToken}>Add</button>
      </div> 
      </div>



      </div>






      </section>


      
      
    
    <section className='w-[40%] '>
<input
  type="file"
  accept="image/*,video/*"
  
  className="hidden"
  id="imageUpload"

  
            
          onChange={(e) => {
            const file = e.target.files?.[0];
              if (file) {
                const sizeMB = file.size / (1024 * 1024);
                if (sizeMB > DEMATA_CONSTRAINTS.MAX_IMAGE_SIZE_MB) {
                  alert(`Image must be less than ${DEMATA_CONSTRAINTS.MAX_IMAGE_SIZE_MB}MB`);
                  return;
                }
                if (
                  !DEMATA_CONSTRAINTS.ALLOWED_IMAGE_TYPES.includes(
                    file.type as "image/jpeg" | "image/jpg" | "image/png" | "image/gif"
                  )
                ) {
                  alert('Image must be JPG, PNG, or GIF');
                  return;
                }
                setFormData({ ...formData, image: file });
              }
            }}
/>

<label
  htmlFor="imageUpload"
  className=" mb-10 flex flex-col items-center justify-center border border-[#FFFFFF4D] border-dashed w-[397px] h-[172px] rounded-xl p-8 text-center cursor-pointer hover:bg-gray-800/40 transition"
>
 <Images  className='size-[48px] '/>
  <p className="font-semibold text-base ">Select image to upload</p>
  <p className=" text-base font-normal text-[#495365]">or drag and drop it here</p>
</label>


    <div className=' flex items-center justify-between'>
      <div>
        <div className='space-y-3 mb-3'>
          <File className='size-4.5 text-[#495365]' />
          <h3 className='font-bold text-[10.88]'>File size and type</h3>
        </div>
        <ul className='font-normal leading-3 text-[9.33px] list-disc list-inside marker:text-[#495365] text-[#495365]'>
          <li>Image - max 15mb, .jpg, .gif or .png recommended</li>
          <li>Video - max 30mb, .mp4 recommended</li>
        </ul>
      </div>

      <div>
        <div className='space-y-3 mb-3'>
          <FileImage  className='text-[#495365] size-4.5'/>
          <h3 className='font-bold text-[10.88]'>Resolution and aspect ratio</h3>
        </div>
        <ul className='font-normal leading-3 text-[9.33px] list-disc list-inside marker:text-[#495365] text-[#495365]'>
          <li>Image - min. 1000x1000px, 1:1 square recommended</li>
          <li>Video - 16:9 or 9:16, 1080p+ recommended</li>
        </ul>
      </div>
    </div>


</section>
</section>

<p className='font-normal text-xs mb-20 font-montserrat text-[#495365] flex items-start'><Coins  className=' size-5'/>Coin data (social links, banner, etc) can only be added now,
 and can't be changed or edited after creation</p>
 

<button className='font-semibold text-sm bg-[#FFC800] px-4 py-2.5 text-black rounded-full w-[25%] ' >Create Token</button>
    
  </form>
  

</main>
  )
}

export default page


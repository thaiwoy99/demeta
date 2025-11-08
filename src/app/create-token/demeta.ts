import { PublicKey } from "@solana/web3.js";
import { getTokenDetails_DEXSCREENER } from "./Tokens";
import { BN } from "@coral-xyz/anchor";

export interface DemataTokenFormInput {
  name: string;                 // Token name
  ticker: string;               // Token ticker/symbol
  socialLinks?: string;         // Optional social links
  image: File | null;           // Uploaded image file
  tokens: TokenInput[];         // Array of tokens to include
}

/**
 * Individual token input from form
 */
export interface TokenInput {
  mintAddress: string;          // Token mint address as string
  percentage: number;           // Percentage (0-100)
  priceInSol: string;           // Token price in SOL (e.g., "0.4", "1.5", "0.0025")
}

export interface CurrentTokenInput {
  mintAddress: string;
  percentage: number;
  priceInSol: string;
}

export const DEMATA_CONSTRAINTS = {
  MIN_TOKENS: 2,
  MAX_TOKENS: 5,
  TOTAL_PERCENTAGE: 100,
  MAX_NAME_LENGTH: 32,
  MAX_SYMBOL_LENGTH: 10,
  MAX_IMAGE_SIZE_MB: 15,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
  RECOMMENDED_IMAGE_SIZE: '1000x1000px',
  MIN_PRICE_SOL: 0.000001,      // Minimum price in SOL
  MAX_PRICE_SOL: 1000000,       // Maximum price in SOL (1M SOL)
} as const;

export interface DemataTokenFormInput {
  name: string;                 // Token name
  ticker: string;               // Token ticker/symbol
  socialLinks?: string;         // Optional social links
  image: File | null;           // Uploaded image file
  tokens: TokenInput[];         // Array of tokens to include
}
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

// ==================== DEMATA TOKEN TYPES ====================

/**
 * Individual token/coin in the Demata token
 */
export interface DemataTokenComponent {
  mint: PublicKey;              // Token mint address
  percentageBps: number;        // Percentage in basis points (10000 = 100%)
  rateNumerator: BN;            // Price numerator (e.g., 4 from 0.4 SOL)
  rateDenominator: BN;          // Price denominator (e.g., 10 from 0.4 SOL)
}

/**
 * Demata token metadata structure
 */
export interface DemataMetadata {
  name: string;                 // Token name (e.g., "DeFi Blue Chip")
  symbol: string;               // Ticker symbol (e.g., "DEFI")
  description?: string;         // Optional description
  image?: string;               // Image URL (uploaded to IPFS/Arweave)
  external_url?: string;        // Optional social links
  attributes?: MetadataAttribute[];
  creator?: string;             // Creator wallet address
}

export interface MetadataAttribute {
  trait_type: string;
  value: string | number;
}

/**
 * Form input data from user
 */
export interface DemataTokenFormInput {
  name: string;                 // Token name
  ticker: string;               // Token ticker/symbol
  socialLinks?: string;         // Optional social links
  image: File | null;           // Uploaded image file
  tokens: TokenInput[];         // Array of tokens to include
}

/**
 * Individual token input from form
 * Note: mintAddress serves as unique identifier - no separate id needed
 */
export interface TokenInput {
  mintAddress: string;          // Token mint address as string (unique identifier)
  percentage: number;           // Percentage (0-100)
  priceInSol: string;           // Token price in SOL (e.g., "0.4", "1.5", "0.0025")
}

/**
 * Complete params for creating Demata token
 */
export interface CreateDemataTokenParams {
  name: string;
  symbol: string;
  uri: string;                  // Metadata URI (from IPFS/Arweave)
  authority: PublicKey;         // Creator's wallet address
  tokens: DemataTokenComponent[];
}


// ==================== HELPER FUNCTIONS ====================

/**
 * Convert percentage to basis points
 * Example: 50% -> 5000 bps
 */
export function percentageToBps(percentage: number): number {
  return Math.round(percentage * 100);
}

/**
 * Convert basis points to percentage
 * Example: 5000 bps -> 50%
 */
export function bpsToPercentage(bps: number): number {
  return bps / 100;
}

/**
 * Convert SOL price to fraction (numerator/denominator)
 * Examples:
 * - "0.4" SOL -> { numerator: 4, denominator: 10 }
 * - "1.5" SOL -> { numerator: 15, denominator: 10 }
 * - "0.0025" SOL -> { numerator: 25, denominator: 10000 }
 * - "100" SOL -> { numerator: 100, denominator: 1 }
 */
export function solPriceToFraction(priceInSol: string): {
  numerator: BN;
  denominator: BN;
} {
  // Remove any whitespace
  const cleanPrice = priceInSol.trim();
  
  // Handle empty or zero
  if (!cleanPrice || cleanPrice === '0' || cleanPrice === '0.0') {
    return {
      numerator: new BN(0),
      denominator: new BN(1),
    };
  }

  // Split by decimal point
  const parts = cleanPrice.split('.');
  
  // If no decimal point (whole number)
  if (parts.length === 1) {
    return {
      numerator: new BN(parseInt(parts[0], 10)),
      denominator: new BN(1),
    };
  }

  // If has decimal point
  const wholePart = parts[0] || '0';
  const decimalPart = parts[1] || '0';
  
  // Calculate denominator (10^decimal_places)
  const denominator = Math.pow(10, decimalPart.length);
  
  // Combine whole and decimal parts into numerator
  const numerator = parseInt(wholePart + decimalPart, 10);

  return {
    numerator: new BN(numerator),
    denominator: new BN(denominator),
  };
}

/**
 * Convert fraction back to SOL price (for display)
 * Example: numerator=4, denominator=10 -> "0.4"
 */
export function fractionToSolPrice(numerator: BN, denominator: BN): string {
  const num = numerator.toNumber();
  const den = denominator.toNumber();
  
  if (den === 0) return '0';
  
  return (num / den).toString();
}

/**
 * Validate SOL price string
 */
export function isValidSolPrice(price: string): boolean {
  // Remove whitespace
  const cleanPrice = price.trim();
  
  // Check if empty
  if (!cleanPrice) return false;
  
  // Check if valid number format
  const priceRegex = /^\d+\.?\d*$/;
  if (!priceRegex.test(cleanPrice)) return false;
  
  // Parse as float
  const priceFloat = parseFloat(cleanPrice);
  
  // Check range
  if (isNaN(priceFloat)) return false;
  if (priceFloat <= 0) return false;
  if (priceFloat < DEMATA_CONSTRAINTS.MIN_PRICE_SOL) return false;
  if (priceFloat > DEMATA_CONSTRAINTS.MAX_PRICE_SOL) return false;
  
  return true;
}

 /* Validate form input
 */
export function validateDemataForm(input: DemataTokenFormInput): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate name
  if (!input.name || input.name.trim().length === 0) {
    errors.push({ field: 'name', message: 'Token name is required' });
  } else if (input.name.length > DEMATA_CONSTRAINTS.MAX_NAME_LENGTH) {
    errors.push({
      field: 'name',
      message: `Token name must be ${DEMATA_CONSTRAINTS.MAX_NAME_LENGTH} characters or less`,
    });
  }

  // Validate ticker
  if (!input.ticker || input.ticker.trim().length === 0) {
    errors.push({ field: 'ticker', message: 'Ticker symbol is required' });
  } else if (input.ticker.length > DEMATA_CONSTRAINTS.MAX_SYMBOL_LENGTH) {
    errors.push({
      field: 'ticker',
      message: `Ticker must be ${DEMATA_CONSTRAINTS.MAX_SYMBOL_LENGTH} characters or less`,
    });
  }

  // Validate image
  if (input.image) {
    const sizeMB = input.image.size / (1024 * 1024);
    if (sizeMB > DEMATA_CONSTRAINTS.MAX_IMAGE_SIZE_MB) {
      errors.push({
        field: 'image',
        message: `Image size must be less than ${DEMATA_CONSTRAINTS.MAX_IMAGE_SIZE_MB}MB`,
      });
    }
    if (!DEMATA_CONSTRAINTS.ALLOWED_IMAGE_TYPES.includes(input.image.type as "image/jpeg" | "image/jpg" | "image/png" | "image/gif")) {
      errors.push({
        field: 'image',
        message: 'Image must be JPG, PNG, or GIF format',
      });
    }
  }

  // Validate tokens
  if (input.tokens.length < DEMATA_CONSTRAINTS.MIN_TOKENS) {
    errors.push({
      field: 'tokens',
      message: `You must add at least ${DEMATA_CONSTRAINTS.MIN_TOKENS} tokens`,
    });
  } else if (input.tokens.length > DEMATA_CONSTRAINTS.MAX_TOKENS) {
    errors.push({
      field: 'tokens',
      message: `Maximum ${DEMATA_CONSTRAINTS.MAX_TOKENS} tokens allowed`,
    });
  }

  // Validate each token
  input.tokens.forEach((token, index) => {
    // Validate mint address
    if (!token.mintAddress || token.mintAddress.trim().length === 0) {
      errors.push({
        field: `tokens[${index}].mintAddress`,
        message: `Token ${index + 1}: Mint address is required`,
      });
    } else {
      try {
        new PublicKey(token.mintAddress);
      } catch {
        errors.push({
          field: `tokens[${index}].mintAddress`,
          message: `Token ${index + 1}: Invalid Solana address`,
        });
      }
    }

    // Validate percentage
    if (token.percentage <= 0) {
      errors.push({
        field: `tokens[${index}].percentage`,
        message: `Token ${index + 1}: Percentage must be greater than 0`,
      });
    } else if (token.percentage > 100) {
      errors.push({
        field: `tokens[${index}].percentage`,
        message: `Token ${index + 1}: Percentage cannot exceed 100`,
      });
    }

    // Validate price in SOL
    if (!token.priceInSol || token.priceInSol.trim() === '') {
      errors.push({
        field: `tokens[${index}].priceInSol`,
        message: `Token ${index + 1}: Price in SOL is required`,
      });
    } else if (!isValidSolPrice(token.priceInSol)) {
      errors.push({
        field: `tokens[${index}].priceInSol`,
        message: `Token ${index + 1}: Invalid price format. Use format like "0.4" or "1.5"`,
      });
    }
  });

  // Validate total percentage
  const totalPercentage = input.tokens.reduce((sum, token) => sum + token.percentage, 0);
  if (totalPercentage !== DEMATA_CONSTRAINTS.TOTAL_PERCENTAGE) {
    errors.push({
      field: 'tokens',
      message: `Total percentage must equal ${DEMATA_CONSTRAINTS.TOTAL_PERCENTAGE}%. Current total: ${totalPercentage}%`,
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function formInputToTokenComponents(tokens: TokenInput[]): DemataTokenComponent[] {
  return tokens.map((token) => {
    const { numerator, denominator } = solPriceToFraction(token.priceInSol);
    
    return {
      mint: new PublicKey(token.mintAddress),
      percentageBps: percentageToBps(token.percentage),
      rateNumerator: numerator,
      rateDenominator: denominator,
    };
  });
}



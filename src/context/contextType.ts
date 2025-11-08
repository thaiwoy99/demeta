import  { PublicKey, Connection } from "@solana/web3.js";
import { ReactNode } from "react";
import type { WalletContextState } from "@solana/wallet-adapter-react";

 export  type ContextType = {
    publicKey :PublicKey|null|undefined;
    connected:boolean
    connectWallet:()=>void;
    disconnectWallet:()=>Promise<void>
    displayAddress: (key: PublicKey | null | undefined) => string;
    checkBalance: (publicKey: PublicKey, feeLamports: number) =>Promise<{balance: number,
      gasFee: number
      hasSufficientBalance:boolean}>;
       wallet: WalletContextState["wallet"] | null; 
        signTransaction: WalletContextState["signTransaction"] | null;
        sendTransaction: WalletContextState["sendTransaction"] | null;
        connection: Connection | null;



}

export interface ChildrenProp {
    children:ReactNode
}
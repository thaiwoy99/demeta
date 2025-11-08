'use client'
import React, { createContext ,useCallback, useContext,useEffect} from 'react'
import {  useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useWallet,useConnection } from "@solana/wallet-adapter-react";
import type { PublicKey  } from "@solana/web3.js";
import { ContextType } from './contextType';
import { ChildrenProp } from './contextType';







const WalletContext =createContext<ContextType|undefined>(undefined)

export  const useWalletContext = ()=>{
    const context=useContext(WalletContext)
    if(!context){
        throw new Error("useWalletContext must be used within a WalletProvider");
    }
    
        return context
    
    
    
}



const WalletFuncProvider = ({children}:ChildrenProp) => {
    const {connected,disconnect,publicKey,wallet,signTransaction, sendTransaction } = useWallet()
    const LAMPORTS_PER_SOL = 1_000_000_000;

    const {connection} = useConnection()
    const {setVisible}= useWalletModal()
    const connectWallet =  useCallback(():void=>{
        if(!connected){
            setVisible(true)
        }
        
    },[setVisible,connected])

    const disconnectWallet =useCallback( async():Promise<void>=>{
        try{await disconnect()
            console.log("Wallet disconnected successfully");

        }
        catch(error){
        console.error("Failed to disconnect wallet:", error);

        }
        
    },[disconnect])

      const displayAddress = (key: PublicKey | null | undefined): string =>
    key ? `${key.toBase58().slice(0, 4)}...${key.toBase58().slice(-4)}` : "";
      

    const checkBalance= async (publicKey: PublicKey, feeLamports: number)=>{
        try{
    const balanceLamports = await connection.getBalance(publicKey);
    const balance = balanceLamports / LAMPORTS_PER_SOL;
    const gasFee = feeLamports / LAMPORTS_PER_SOL;

    // Compare balance with passed gas fee
    const hasSufficientBalance = balanceLamports >= feeLamports;
    return {balance, gasFee, hasSufficientBalance};

    }catch(error){
        console.error("Error checking balance:", error);
    return {
      balance: 0,
      gasFee: 0,
      hasSufficientBalance: false,



      } 
    }
      }


  return (
    <WalletContext.Provider value={{
        connected,
        publicKey,
        connectWallet,
        disconnectWallet,
        displayAddress,
        checkBalance,
        wallet,signTransaction,sendTransaction,connection}}>
            {children}


        </WalletContext.Provider>
  )
}

export default WalletFuncProvider
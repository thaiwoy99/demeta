'use client'
import React,{useMemo} from "react"
import { ConnectionProvider,WalletProvider } from "@solana/wallet-adapter-react"
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";


    import {
  PhantomWalletAdapter,
  SalmonWalletAdapter,
  NightlyWalletAdapter,
} from "@solana/wallet-adapter-wallets";


export default function AppWalletProvider({children}:{children:React.ReactNode}){
  
    const Network = WalletAdapterNetwork.Devnet
    const endpoint = useMemo (()=>(clusterApiUrl(Network)),[Network])

const wallets = useMemo(
  () => [
    new PhantomWalletAdapter(),
    new SalmonWalletAdapter(),
    new NightlyWalletAdapter(),
  ],
  [Network]
);






    return(
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                    {children}
                </WalletModalProvider>

            </WalletProvider>

        </ConnectionProvider>
    )
}





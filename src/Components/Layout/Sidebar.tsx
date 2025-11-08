'use client';

import { useState,useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, MessageCircle, User, Headphones, 
    MoreVertical, PanelLeftClose, PanelLeft,Wallet } from 'lucide-react';
import Image from 'next/image';
import { useSidebar } from './SidebarLayout';
import { useWalletContext } from '@/context/WalletFuncProvider';


export default function Sidebar() {
    const { isCollapsed, setIsCollapsed } = useSidebar();
    const [walletdisplayAddress, setWalletDisplayAddress] = useState<string>('');
    const {connected,
        publicKey,
        connectWallet,
        disconnectWallet,
        displayAddress
       } = useWalletContext()

       const HandleClick = async ():Promise<void> =>{
        if (connected){
          disconnectWallet()
        }
        else{
          connectWallet()
        }

       }


       useEffect(() => {
        if (connected && publicKey) {
        
          displayAddress(publicKey);
          const displayAddr = displayAddress(publicKey);
          setWalletDisplayAddress(displayAddr);
        
        }
        
       }, [connected,publicKey]);

  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Compass, label: 'Explore', href: '/explore' },
    { icon: MessageCircle, label: 'Chat', href: '/chat', highlight: true },
    { icon: User, label: 'Profile', href: '/profile' },
    { icon: Headphones, label: 'Support', href: '/support' },
    { icon: MoreVertical, label: 'More', href: '/more' },
  ];

  return (
    <aside
      className={` font-montserrat
        bg-black border-r border-gray-800 flex flex-col fixed
        transition-all duration-300 ease-in-out z-50
        ${isCollapsed ? 'w-20 ' : 'w-50 '}
      `}
    >
      {/* Logo */}
      <div className="px-3 border-b py-5 border-gray-800">
        <div className="flex items-center justify-center ">

          
          <div className='size-[28px] '>
          
            <Image  
            src='/Images/Union.png' 
            alt='Demeta' 
            width={27} 
            height={28}
            className="cursor-pointer size"/>
            </div>

          <span
            className={`
              text-white font-semibold text-[25.26px] whitespace-nowrap
              transition-opacity duration-200 font-calsans
              ${isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
            `}
          >
            Demeta
          </span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 py-6 overflow-y-auto">
        <ul className="space-y-2 px-3">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={index}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-3 rounded-lg 
                    transition-all duration-200 group
                    ${isActive ? ' text-[#FFD700]' : 'text-white hover:bg-gray-800'}

                  `}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon className="size-6 flex-shrink-0" />
                  <span
                    className={`
                      text-base font-medium whitespace-nowrap
                      transition-opacity duration-200
                      ${isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                    `}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Connect Wallet Section */}
      <div className="p-4 border-t border-gray-800">
        <button
         onClick= {HandleClick}
          className="
            w-full bg-yellow-400 hover:bg-yellow-500 text-black 
            font-medium py-3 rounded-lg transition-all duration-200
            hover:scale-[1.02] active:scale-[0.98]
            flex items-center justify-center
          "
        >
                    {connected 
  ? <span>{ walletdisplayAddress}</span> 
  : isCollapsed 
    ? <Wallet /> 
    : <span>Connect Wallet</span>
}
        </button>
      </div>


      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 bg-gray-800 hover:bg-gray-700 text-white rounded-full p-1.5 border border-gray-700 transition-all duration-200 hover:scale-110 active:scale-90 z-10"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
      </button>
    </aside>
  );
}
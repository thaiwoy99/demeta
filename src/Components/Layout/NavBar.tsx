'use client'
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DemetaNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Navigation items with their paths
  const navItems = [
    { name: 'Explore', href: '/explore' },
    { name: 'Create', href: '/create' },
    { name: 'Buy', href: '/buy' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'About', href: '/about' },
  ];

  // Check if link is active
  const isActiveLink = (href:string) => {
    return pathname === href;
  };

  // Get link classes based on active state
  const getLinkClasses = (href:string, isMobile = false) => {
    const baseClasses = isMobile 
      ? "block px-3 py-2 text-base font-medium transition-colors duration-200"
      : "px-3 py-2 text-sm font-medium transition-colors duration-200";
    
    if (isActiveLink(href)) {
      return `${baseClasses} text-[#FFC800]`;
    }
    return `${baseClasses} text-gray-300 hover:text-white`;
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-transparent">
      {/* Glassmorphism container */}
      <div className=' h-16 px-6 rounded-full mt-4 mx-5
                 '>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center">
                <Link href="/">
                  <Image 
                    src='/Images/Union.png' 
                    alt='Demeta' 
                    width={27} 
                    height={28}
                    className="cursor-pointer"
                  />
                </Link>
                <p className='font-semibold text-2xl'>Demeta</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block bg-[#25242499] rounded-[86px] py-3 px-[28px]">
              <div className="flex items-baseline space-x-8">
                {navItems.map((item) => (
                  <Link 
                    key={item.name}
                    href={item.href} 
                    className={getLinkClasses(item.href)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Connect Wallet Button */}
            <div className="hidden md:block">
              <button
                className="px-6 py-2 rounded-full bg-[#FFC800] shadow-[0_0_16px_1px_#FFD700] text-black font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  borderImage: "linear-gradient(180deg, #FEFEFE, #EDEDED, #989898) 1",
                }}
              >
                Connect Wallet
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-700/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/40 backdrop-blur-md border-t border-gray-700/30">
              {navItems.map((item) => (
                <Link 
                  key={item.name}
                  href={item.href} 
                  className={getLinkClasses(item.href, true)}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 py-2">
                <button 
                  className="w-full px-4 py-2 rounded-full bg-[#FFC800] text-black font-semibold text-sm transition-all duration-200"
                >
                  Connect Wallet
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default DemetaNavbar;
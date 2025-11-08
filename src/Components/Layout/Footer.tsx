import Link from 'next/link'
import Image from 'next/image'
import { Copyright } from 'lucide-react'

type LinkItem = {
  id: number
  label: string
}

export default function Footer() {
  const Home: LinkItem[] = [
    { id: 1, label: "Features" },
    { id: 2, label: "How it Works" },
    { id: 3, label: "Tokenomics" },
    { id: 4, label: "Dashboard" }
  ]

  const Resources: LinkItem[] = [
    { id: 1, label: "Documentation" },
    { id: 2, label: "API Reference" },
    { id: 3, label: "Creator Guides" },
    { id: 4, label: "FAQs" }
  ]

  const Community: LinkItem[] = [
    { id: 1, label: "Telegram" },
    { id: 2, label: "Twitter" },
    { id: 3, label: "Discord" }
  ]

  return (
    <footer className='w-[65%] mx-auto  mt-[150px]'>
      <div className='font-montserrat font-semibold '>
        <div className=' flex justify-between mb-[80px]' >
          {/* Brand Section */}
          <div className='w-[30%]  '>
            <div  className='flex items-center mb-5'>
        <Image 
          src='/Images/Union.png' 
        alt='Demeta' 
        width={27} 
        height={28}
        className="cursor-pointer"
                                  />
              
              <span className='text-[25px]'>Demeta</span>
            </div>
            <p>
              The next generation meta-token launchpad platform.
            </p>
          </div>

          {/* Home Links */}
          <div>
            <h3 className='text-base mb-3 '>Home</h3>
            <ul className='space-y-5 font-medium'>
              {Home.map((link) => (
                <li key={link.id} className='text-[12px]'>
                  <Link href="">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className='text-base mb-3'>Resources</h3>
            <ul className='space-y-5 font-medium'>
              {Resources.map((link) => (
                <li key={link.id} className='text-[12px]'>
                  <Link href="">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className='text-base mb-3'>Community</h3>
            <ul className='space-y-5 font-medium'>
              {Community.map((link) => (
                <li key={link.id} className='text-[12px]'>
                  <Link href="">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

         <div className='font-semibold text-base flex justify-between items-center pt-10 pb-20 border-t border-t-[#FFFFFF33]'>
            <p className=' flex items-center'>
                <Copyright />
                <span>2025 Demeta. All rights reserved</span>
            </p>

            <div  >
                <ul className='flex space-x-8 items-center'>
                <li>
                  <Link href="">Terms & Conditions </Link>
                </li>

                <li >
                  <Link href="">Privacy Policy</Link>
                </li>

                </ul>
            </div>
         </div>

      </div>
    </footer>
  )
}
import React from 'react'
import Image from 'next/image'
import { Copy } from "lucide-react";

const TokenDetails = () => {
    
return (
    <div className='font-montserrat  flex leading-none space-x-4  items-center p-4 border border-[#5D4900] rounded-[26px] bg-[#FFFFFF14] w-[32%] '>

        <div className='size-[150px]  '>
            <Image src="/Images/Container.png" alt='' width={125} height={125} className='rounded-[10px] size-full ' />
        </div >
        <div className='w-[223px]  space-y-4'>
        
        <div> 
            <div className='flex items-center  justify-between'>
            <p className='text-2xl mb-1 font-semibold'>Enki</p>
            <span className='bg-[#F973161A] text-[#FDBA74] rounded-full  border border-[#FED7AA] py-[3px] px-2.5'>USD1</span>
            </div>
            <div className='flex space-x-3 text-[#D1D5DB] font-normal'>
        <p  className='text-sm' >CA: CHWP...bonk</p>
        <Copy className='size-4'/>
        </div>
        </div>
        <div className='flex  flex-col  space-y-1'>
        <p className='text-[#FFC800] text-[14px] font-semibold'>Market Cap: $7.9K</p>
        <p className=' text-[12px] text-[#FFFFFF4D] font-normal'>3d ago</p>
        </div>

        <div>
            
         <div className='flex justify-between text-[12px] mb-1'>
            <p className='font-semibold text-[#9CA3AF]'>progress</p>
            <p className=' font-bold text-[#FFC800] '>45%</p>
         </div>

         <div className='w-[100%] bg-[#FFFFFF] h-[6px] rounded-[47px] relative'>
            <div className='w-[45%] bg-[#FFC800] h-[6px] absolute top-0 left-0 rounded-[47px] '></div>
         </div>
         </div>
    </div>
    </div>
  )


  
}

export default TokenDetails
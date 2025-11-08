
import React from 'react'
import { Copy } from 'lucide-react'

const page = () => {
  return (
    
<main className='mt-10 px-10 flex space-x-9 items-start'>
    <section className='font-montserrat flex-2'>
        {/* user details section*/}
        <div className='flex justify-between items-center mb-5'>
            <div className=' flex space-x-4 items-center' >
                {/* profile image */}
                <div  className=' size-[100px] rounded-full border-2 border-[#676666]  bg-white'></div>

                <div className='space-y-2'>
                <p className='font-semibold text-xl text-white'>shitoshi_</p>
                <div className='text-[#848484] flex space-x-4 items-center'>

                    <div className=' bg-[#40404099] px-2.5 py-0.75 flex justify-between items-center space-x-2 rounded-md'>
                        <span className='text-xs font-semibold'>2m4r...meta</span>
                        <Copy className='size-4  ' />
                        </div>
                        <span className='text-[13px] font-normal '>View on solscan</span>
                </div>
                
                </div>

            </div>
            <button className=' text-[11px] font-semibold bg-[#40404099] px-4 py-3 rounded-[10px] hover:bg-[#404040cc] transition-all duration-200'>
                Login to follow

            </button>

        </div>



    {/* followers , coins, and following details*/}

        <div className='flex space-x-11 items-center mb-5'>
            <div  className='space-y-[5px]'>
                <p className='font-semibold text-xl text-white'>15523</p>
                
                <p className='text-[#848484] text-xs font-medium'>Followers</p>
            </div>
            <div className='space-y-[5px]'>
                <p className='font-semibold text-xl text-white'>256</p>
                <p className='text-[#848484] text-sm font-medium'>Following</p>
            </div>
            <div className='space-y-[5px]'>
                <p className='font-semibold text-xl text-white'>12</p>
                <p className='text-[#848484] text-sm font-medium'>Coins</p>
            </div>
         </div>
         <p  className='font-medium text-xs  mb-4'>shitoshi fartmoto the creator of fartcoin NFA</p>

         

         <div className='border-b border-[#FFFFFF38] pb-5 flex items-center space-x-14 mb-4'>
           <button className='font-medium text-xs'>Balances</button>
           <button className='font-medium text-xs'>Coins</button>
           <button className='font-medium text-xs'>Followers</button>
           <button className='font-medium text-xs'>Following</button>
         </div>


          {/* Balances section */}
          <div >

         <div className='flex text-[#FFFFFF7A]  mb-4 '>
            <p className='font-medium text-xs flex-3'>Coins</p>
            <p className='font-medium text-xs flex-1'>Mcap</p>
            <p className='font-medium text-xs flex-1'>Value</p>

          </div>

           {/* each balance */}

          <div className=' flex items-center'>
            <div className=' flex-3 flex space-x-3 items-center'>
                <div  className='size-12 bg-white rounded-full'></div>
                <p className='flex flex-col space-y-1'>
                    <span className='font-semibold text-xs text-white mb-1'> Solana balance</span>
                    <span className='text-[#FFFFFF7A] text-[10px] font-semibold'>166.9514 SOL</span>
                </p>

            </div>
            <p className='font-semibold text-[10px] flex-1'>$7.2K</p>
            <p className='flex-1 flex flex-col'>
                <span className='text-xs font-semibold text-white'>$33.8K</span>
                <span className='text-[10px] font-semibold text-[#FF4242] '>-51%</span>
            </p>
            
             


          </div>

          </div>




    </section>




    <section className='flex-1'>
        <div className='text-[11px] font-semibold flex justify-between items-center mb-4'>
            <p className=' '>created coins <span className='text-[#FFFFFF57]'> (432) </span></p>
            <p className='text-[#FFD700] '>see all</p>
        </div>

        <div className='flex justify-between items-center'>
            <div className='flex space-x-2 items-center'>
            
                            <div  className='size-12 bg-white rounded-full'></div>
                <p className='flex flex-col space-y-2'>
                    <span className='font-semibold text-xs text-white mb-2'> FARTHOLE</span>
                    <span className='text-[#FFFFFF7A] text-[10px] font-semibold'>FARTHOLE</span>
                </p>

            </div>
             <p className=' flex flex-col'>
                <span className='text-xs font-semibold text-white'>$33.8K</span>
                <span className='text-[10px] font-semibold text-[#FFFFFF7A] '>10h ago</span>
            </p>
           




        </div >


    </section>

</main>
)
}

export default page
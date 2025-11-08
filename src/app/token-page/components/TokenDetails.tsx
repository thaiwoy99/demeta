import React from 'react'
import { Copy,Star,Sprout ,ExternalLink ,AlignHorizontalDistributeCenter,ArrowDownWideNarrow} from 'lucide-react'
import Image from 'next/image'
import Comment from './Comment'
import { main } from 'framer-motion/client';


interface Stat {
  label: string;
  value: string;
  isIncreasing?: boolean;
}

const stats: Stat[] = [
  { label: 'Vol 24h', value: '$1.8M' },
  { label: 'Price', value: '$0.00019098' },
  { label: '5m', value: '+7.29%', isIncreasing: true },
  { label: '1h', value: '-7.59%', isIncreasing: false },
  { label: '6h', value: '-16.48%', isIncreasing: false }
];

const TokenDetails = () => {
  return (


    <main className='flex items-start  pr-3'>
    <section className=' w-[65%] mt-6'>

        
      {/*Token info */}      
  <div className='rounded-[8px] bg-[#171200] border border-[#0A0800] p-4 flex justify-between'>
    
    <div className=' flex space-x-4 '>

    <div className='size-[107.99px] rounded-[8px]   bg-[#131219] border-[#FCD34D] p-2.5'>
<Image src="/Images/Container.png" alt='' 
width={91} height={91} className='rounded-[10px] size-full ' />
    </div>

    <div>
      <h1 className='text-xl font-bold mb-3'>Enki</h1>
      <span className='text-base font-bold mb-2 text-[#9BA2AE]'>Enki</span>


      
      <div className=' flex items-center space-x-3 mb-2'>
        
        <div className=' flex items-center  space-x-2'  >
           < Image src="/Images/anime.png" alt='' 
           width={16} height={16} className=' ' />
            
    <span className='font-normal text-xs text-[#9BA2AE]'>7EbweD</span>
    </div>
        
    <div className='text-[#9BA2AE] text-xs font normal flex items-center space-x-2'> <Sprout className='size-[9px]' /> <span> 2d ago</span></div>
      </div>
      <div className='text-xs font-normal leading-4 py-2 px-3 rounded-[8px] text-[#9BA2AE] bg-[#2B313B] flex items-center justify-center space-x-2'><Copy className='size-[12px]'/><span>5eMf...pump</span></div>
    </div>
       
       </div>

      <div className='flex items-center  justify-center space-x-3'>

    <button className='bg-[#FFD700] py-3 px-10 text-black rounded-full' >Share</button>
    
    <div className='size-[40px] bg-[#2B313B] flex justify-center items-center rounded-[6px]'>
        <Star  className='size-4'/>
        </div>

        </div>
  </div>



  
   <div className="flex gap-4  ">
  {stats.map((stat: Stat, index: number) => (
    <div 
      key={index}
      className="bg-[#171200] w-[19%]  items-center justify-center border border-[#0A0800] rounded-[7.59px] p-[12.23px] flex flex-col"
    >
      <span className="text-[13.29px] font-normal text-[#9BA2AE]">
        {stat.label}
      </span>
      <span className={`text-[13.29px] font-semibold ${
        stat.isIncreasing !== undefined 
          ? (stat.isIncreasing ? 'text-[#4ADE80]' : 'text-[#F87171]')
          : 'text-white'
      }`}>
        {stat.value}
      </span>
    </div>
  ))}
</div>



<div  className='flex bg-[#171200]   items-center justify-between p-2  ` border border-[#0A0800]'>
    <div className='space-y-3'>
        <p className='text-[13.29px] font-normal text-[#9BA2AE]'>Market Cap</p>
        <p className='font-bold  text-[#F8F8F8] text-3xl'>$191.0K</p>
        <p className='text-[13.29px] font-normal '><span className='text-[#F87171]'>-$830.5K (-81.30%)</span>  <span className='text-[#9BA2AE]'> 24hr</span></p>
    </div>

    <div className=' flex items-center space-x-3'>

        <div className=' w-[254px] py-1 bg-[#4B5563]  rounded-full relative'>
            <div className=' absolute top-0 rounded-full left-0 py-1 w-[200px] bg-gradient-to-r from-[rgba(134,239,172,0)] to-[#86EFAC]'></div>

        </div>

        <p className='text-[13.29px] leading-4 space-x-2'>
            <span className=' text-[#9BA2AE] font-normal '>ATH</span>
            <span className='text-[#F8F8F8] font-bold'> $207.3K</span>

        </p>

    </div>
</div>


{/*market chart*/}
<div>

</div>



{/*description*/}
<div className=' bg-[#171200] border border-[#0A0800] rounded-lg p-4.5'  >
  <div className='flex  justify-between items-center mb-4'>
  <div className=' px-2.5 py-1 bg-[#15161B] border border-[#0A0800] rounded-lg flex justify-center items-center space-x-3'>
    <Image src ='/Images/XIcon.png' alt ="" width={16} height={20}/>
    <p className='text-xs font-semibold'>PolymarketTrade</p>
    </div>
    <div className='text-xs leading-4 text-[#9CA3AF] flex items-enter space-x-3'>
      <span className=' font-semibold'>View on Advanced</span>
      <AlignHorizontalDistributeCenter className='size-3' />
      <ExternalLink className='size-3' />
      <span>Trade on MEXC</span>
    </div>
    </div>
    <p className='text-sm font-normal text-[#9CA3AF]'>No description...</p>
  
  

</div>
<Comment/>
  




    </section>

    <section className=' w-[33%] mt-20 space-y-3'>

      {/*Profit indicator*/}

      <div className='bg-[#100D01] rounded-lg border border-[#2F3036] py-3 px-4 space-y-3'>
      <div className='leading-4 text-sm flex items-center space-x-1'>
        <span className='font-bold  text-[#F8F8F8] '>$0.00</ span>
        <span className='text-[#9BA2AE] font-normal  '>0</span>
        <span className='text-[#9BA2AE] font-normal  '>Kaki</span>
       </div>

      <div  className='flex justify-between items-center text-xs' >
        <div className='font-normal  flex space-x-2 items-center'> 
          <span className='text-xs leading-3 font-normal text-[#9BA2AE]'>Position</span>
          <p className='text-[#86EFAC] flex items-center'><ArrowDownWideNarrow className='size-3'/> <span className=' text-xs leading-4'>Trade</span></p>
        </div>
        <p className='text-[#9BA2AE] leading-3.5'>Profit/Loss</p>

      </div >

      <div className='w-full bg-[#4B5563] py-1 rounded-lg relative'>
        <div className='py-1  size-2 bg-[#EF4444] rounded-full absolute left-0 top-0'></div>
        <div className='py-1  size-2 bg-[#9CA3AF]  rounded-full absolute left-[50%] top-0'></div>
        <div className='py-1  size-2 bg-[#22C55E]  rounded-full absolute right-0 top-0'></div>

      </div>
      <p className='text-xs font-normal leading-4 text-[#9CA3AF]'>Profit indicator</p>

       </div>

       {/*SLippage */}
       <div className='bg-[#100D01] border rounded-lg p-4 flex flex-col gap-4 border-[#2F3036]'>

        <div className='bg-[#1F293780] rounded-md p-1 font-semibold text-sm leading-4 cursor-pointer flex space-x-4'>
          <button className='py-2 px-17 rounded-[20px] bg-[#6D5600] shadow-sm'>Buy</button>
          <button className='text-[#9CA3AF] cursor-pointer'>Sell</button>

        </div>

        <div className='text-[10px] leading-3 font-normaltext-[#FAFAFA] flex justify-between items-center '>
          <button className='border border-[#2F3036] bg-[#FFFFFF0D] cursor-pointer
          px-1.5 py-2.5 rounded-full shadow-md'>Switch to Poly</button>
          <button className='rounded-sm shadow-md cursor-pointer border border-[#2F3036] bg-[#FFFFFF0D] 
          px-1.5 py-2.5'>Set max slippage</button>
        </div>


        <div className='border border-[#2F3036] rounded-md bg-[#FFFFFF0D] 
        p-1 text-base font-normal flex justify-between items-center'>

          <p className='text-[#64748B] leading-none'>0.00</p>
          <div className='flex items-center'>
      <Image src="/Images/Sol.png" alt='' 
width={32} height={32} className='rounded-[10px] size-8 ' />

          <p className=''>SOL</p>
          </div>
     </div>


     <div className='bg-[#181921]  flex gap-1 rounded-lg text-[10px] leading-3 font-normal'>
      <button className=' border border-[#2F3036] px-2.5 py-1.5 rounded-full shadow-md cursor-pointer'>Reset</button>
      <button className=' border border-[#2F3036] px-2.5 py-1.5 rounded-full shadow-md cursor-pointer'>0.1 SOL</button>
      <button className=' border border-[#2F3036] px-2.5 py-1.5 rounded-full shadow-md cursor-pointer'>0.5 SOL</button>
      <button className=' border border-[#2F3036] px-2.5 py-1.5 rounded-full shadow-md cursor-pointer'>1 SOL</button>
      <button className=' border border-[#2F3036] px-2.5 py-1.5 rounded-full shadow-md cursor-pointer'> Max</button>

     </div>

     <button className='bg-[#FFD700] cursor-pointer px-4 py-2.5 w-full shadow-md text-black rounded-full text-sm leading-5 font-semibold'>Buy</button>


       </div>

       {/**Bonding Curve Progress */}

       <div className='bg-[#181921] shadow-md border border-[#2F3036] rounded-lg p-4.5 space-y-4.5'>
        <div className='text-sm font-semibold leading-5 flex justify-between items-center'>
          <p>Bonding Curve Progress</p>
          <p>100.0%</p>
        </div>

        <div  className='w-full rounded-full py-1 bg-gradient-to-r from-[#FBBF24] via-[#FCD34D] to-[#F59E0B]'></div>

        <p className='text-xs leading-4 font-normal text-[#9BA2AE]'>Coin has graduated!</p>
       </div>


    <div  className='font-montserrat bg-[#100D01]  border border-[#2F3036] p-4.25 rounded-lg'>
      <div className=' flex items-center space-x-5'>

      <div  className=' size-17 bg-[#141415] flex justify-center 
      items-center border-[1.16px] border-[#191919] rounded-full shadow-[0px_1.16px_2.33px_rgba(0,0,0,0.03)]
'>

         <Image src="/Images/Cryptocurrency.png" alt='' 
width={46} height={46} className='rounded-[10px] size-11.5 ' />
</div>

      <div className='leading-5 flex flex-col items-start gap-y-1'>
            <p className='text-base leading-5 '>Trump Dump</p>
            <span className='py-1.5 px-5  bg-[#2B2B2B] rounded-full font-light text-sm leading-3.5'>25%</span>
        <p className='text-[10px] font-normal '>Affects your meta Token by <span className='text-[#FFC800]'>25%</span></p>

      </div>

    </div>
    </div>

    {/**Top holders */}
    <div className='  bg-[#100D01]  border border-[#2F3036] p-4.25 rounded-lg '>
      <div className='flex justify-between items-center mb-4'>
        <p className='font-bold text-base leading-4 '>Top holders</p>
        <button className='bg-[#181921] border border-[#2F3036] 
        font-semibold text-xs leading-4 text-[#9BA2AE] py-1.75 px-3.25 rounded-md cursor-pointer'>Generate bubble map</button>
      </div>


      <div className=''>
        <div className='text-sm leading-5 font-normal flex justify-between items-cnter'>
          <p className=''>Liquidity pool 💧</p>
          <p>11.17%</p>
        </div>

      </div>


    </div>





    </section>
    </main>
  )
}

export default TokenDetails
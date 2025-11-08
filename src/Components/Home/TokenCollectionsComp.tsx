import React from 'react'
import { Trophy,Medal,Search,ArrowDownWideNarrow,
GraduationCap,DollarSign } from 'lucide-react'
import TokenDetails from './TokenDetails';


interface ButtonComp {
    id:number;
    label: string;
    isActive:boolean


}

const buttons:ButtonComp[] = [
  { id: 1, label: "Last Trade", isActive: true },
  { id: 2, label: "Watchlist", isActive: false },
  { id: 3, label: "Creation Time", isActive: false },
  { id: 4, label: "Heating Up", isActive: false }
];

const TokenCollectionsComp = () => {
  return (
    <section className='font-montserrat '>
        <div className='mb-[100px]'>
            <p className='text-center  text-3xl mb-[40px]'>Tokens And Creators</p>

            <div className='font-semibold flex items-center justify-between mb-5' >

                <div className='text-base  flex items-center gap-4 '>

                   {/*trophy */} 
                <div  className='bg-[#38383866] rounded-[14px] p-3 inline-flex items-center  gap-2.5' >
                    <div className='bg-[#FFC800] rounded-[9px] p-2  ' >
                <Trophy  className='text-black'/>
                </div>
                <p className=''>Top Tokens</p>
                </div>
              {/*Medal */} 
             <div className='bg-[#38383866] rounded-[14px]  items-center p-5 inline-flex  gap-2.5'> 
                < Medal/>
                <p>Top Creators</p>
                </div>
                </div>


                <div  className=' w-[300px] bg-[#38383866] rounded-2xl py-2.5 px-2  flex space-x-2.5' >
                <div  className=' rounded-[10px] p-2 border-[1.5px] border-[#FFFFFF12] inline-flex'>
               <Search />
               </div>
               <input
      type="search"
      placeholder="Search Tokens"
      className='placeholder:text-[12px] placeholder:font-semibold 
      placeholder:font-montserrat placeholder:text-white outline-none'
      
    />
               </div>
            </div>

            {/* filter buttons */}

            <div className='w-full border-1 font-montserrat font-semibold p-6 rounded-full border-[#5D4900] flex justify-between items-center'>
                <div className=' flex items-center space-x-2'>
                    <p className='text-[10px] '>Filter:</p>
                    {buttons.map((button) => (
  <button 
    key={button.id}
    className={`px-4 py-2  text-[10px]  space-x-3 rounded-full flex items-center ${
      button.isActive 
        ? 'bg-[#FFC800]  text-black hover:border hover:bg-[#00000066] hover:text-white hover:border-[#5D4900]' 
        : 'border border-[#5D4900] text-white hover:border-none hover:bg-[#FFC800] hover:text-black '
    }`}
  >
   
    <ArrowDownWideNarrow />
     {button.label}
  </button>
))}
                </div>

                <div className=' flex items-center space-x-3 text-[10px]'>
                    <button className='border rounded-full gap-2 border-[#5D4900] bg-[#00000066] text-white flex items-center py-2 px-3.5 '>
                        <GraduationCap />
                        <span>All Tokens</span>
                    </button>

                    
                    <button className='border gap-2 rounded-full border-[#5D4900] bg-[#00000066] text-white flex items-center py-2 px-3.5 '>
                        <DollarSign/>
                        <span>USD1 only</span>
                    </button>

                </div>

            </div>


        </div>


        
    <div className=' flex flex-wrap justify-between gap-y-4  items-center border rounded-xl p-3 border-[#5D4900] '>
            {Array.from({ length: 15 }).map((_, i) => (
        <TokenDetails key={i} />
      ))}
      
    </div>


        
        
        


    </section>
  )
}

export default TokenCollectionsComp
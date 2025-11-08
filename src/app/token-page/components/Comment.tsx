import { ArrowDownWideNarrow ,Heart,MoveUp } from 'lucide-react'

import Image from 'next/image'

interface button {
    label:string,
    IsActive:boolean
}
 
const Buttons: button[] =[
    {
    label: "comments",
    IsActive: true
    },
        {
    label: "Trade",
    IsActive: false
    }
]

const Comment = () => {
  return (
    <section className='bg-[#171200] border border-[#0A0800] pt-2.5 pb-4 px-4'>
        <div className='font-montserrat text-sm font-semibold leading-5 space-x-6 mb-3'>
            {Buttons.map(({label,IsActive},i)=>(
                <button key={i} className={`${IsActive?'text-white border-[#FFC800] pb-3 border-b-[1.78px]':'text-[#9DA3AE]'}`}>{label}</button>
            ))}

            
        </div>

        {/* Type Comment */}
        <div className='font-montserrat flex items center space-x-3 mb-4'>
            < Image src="/Images/anime.png" alt='' 
            width={16} height={16} className=' ' />
            <input type="text" placeholder=' Add a comment...'
             className='placeholder:text-sm placeholder:font-noraml
             placeholder:font-montserrat text-sm font-normal 
              w-[80%] bg-[#FFFFFF0A] border 
             border-[#0A0800] rounded-md outline:none px-4 py-3' />

             <div className='flex items-center space-x-2  py-3 bg-[#2F30364D] border-[#0A0800] rounded-md px-8'>
                <ArrowDownWideNarrow className='size-4 text-[#A1A1AA]  '/>
             <span className='font-semibold text-xs'>Newest</span>
             </div>

            
        </div>

        
            <div className='flex justify-between'>
                <div  className='flex  items-start' >
            < Image src="/Images/anime.png" alt='' 
            width={32} height={32} className=' ' />
            <div>
                <p className='text-xs leading-4 flex items-start space-x-2 space-y-2'>
                    <span className='font-semibold text-[]'>6aywcd</span>
                    <span className='font-normal text-[#94A3B8]'>46 mins</span>
                    </p>
                    <p className='text-sm leading-4 font-normal'>Question is it wise to keep buying</p>
                    <button className='text-xs font-semibold text-[#9BA2AE]'>Reply</button>

            </div>
                    
                </div>
                <div className='leading-4 text-[#E2E8F0] space-y-1'>
                    <Heart className=' size-4'/>
                    <p className='text-sm font-normal '>0</p>
                </div>

            </div>


            <div className='font-montserrat leading-4 font-semibold flex items-center justify-between '>
                <button className='text-sm px-3 py-2.5 flex items-center space-x-2 bg-[#2B313B] cursor-pointer  text-[#F8F8F8] rounded-xl'><MoveUp className='size-4 ' /> Scroll to top</button>
                <button className='text-sm  text-[#18181D] px-3 py-2.5 bg-[#FFD700] cursor-pointer rounded-xl '>Add a comment</button>

            </div>

        

    </section>

  )
}

export default Comment
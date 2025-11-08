'use client'
import Image from "next/image";
import TokenCollectionsComp from "@/Components/Home/TokenCollectionsComp";
import { useSidebar } from '@/Components/Layout/SidebarLayout'




const Home = () => {
    const { isCollapsed, setIsCollapsed } = useSidebar();

  return (
    <main className="px-12 mt-[100px] ">
      <section  className="  flex  justify-between   " >
        
        <div   className={`w-[80%]   space-y-8 ${isCollapsed? 'pl-10 ml-[10px]': 'pl-0 '}   `}>
        <h1 className={`text-white font-rubik-dirt   ${isCollapsed? 'text-[80px]': 'pl-0 text-[74px]'} leading-none  font-normal `} >
          <span className="text-[#FFC800] leading-none"> Create </span>, Trade, Own the Meta.</h1>
          <p className="font-montserrat text-2xl font-normal w-[70%] ">Build customizable token combinations, or invest in trending ones.</p>
                <div className=" flex space-x-4 font-montserrat">
        <button className="bg-[#FFC800] font-bold text-black text-[13px] rounded-[44px]  px-11 py-4 hover:bg-transparent hover:border hover:border-[#FFC800] hover:text-white "> CREATE META TOKEN</button>
       <button className=" font-bold text-[13px] rounded-[44px] px-11 py-4 border  border-[#FFC800] hover:bg-[#FFC800] hover:border-none hover:text-black">EXPLORE MARKETPLACE</button>

      </div>
          </div>

          <div className="w-[400px]  h-[390px] flex items-end ml-[-430px] mt-[80px] ">
            <Image src='/Images/image23.png' alt ='img' width= {400} height={370} className="size-full"/>
          </div>
          
      </section >

      <section><TokenCollectionsComp/></section>

    </main>
  )
}

export default Home
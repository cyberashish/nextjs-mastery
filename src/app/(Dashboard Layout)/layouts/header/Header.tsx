"use client";
import { Input } from "@/components/ui/input";
import { Icon } from "@iconify/react/dist/iconify.js";
import Notification from "./Notification";
import ThemeMode from "./ThemeMode";
import { useContext, useEffect, useState } from "react";
import { DashboardContext } from "@/app/store/DashboardContext";
import MobileSidebar from "../sidebar/MobileSidebar";
import Profile from "./Profile";
import { Duration } from "./Duration";
import Link from "next/link";


export default function Header(){
    const {setIsMiniSidebar , isMiniSidebar} = useContext(DashboardContext);
    const [isFixed , setIsFixed] = useState(false);
    function handleScroll(){
      if(window.scrollY > 10){
          setIsFixed(true);
      }else{
        setIsFixed(false);
      }
    }
    useEffect(() => {
      window.addEventListener("scroll",handleScroll);
      () => {
        window.removeEventListener("scroll", handleScroll)
      }
    },[])
    return (
        <>
         <header className={`py-4 px-5 flex items-center justify-between overflow-y-auto bg-background sticky top-0 z-[9] ${isFixed ? 'shadow-md dark:shadow-none' : ''}`}>
         <div className="flex items-start gap-4">      
            {/* Search */}
            <div className="relative lg:block hidden rounded-md">
           <Input type="email" placeholder="Search weekly snapshot ..." className="ps-9 border-0 bg-background min-w-72 focus:!border-primary" />
           <Icon icon="uil:search" width={18} height={18} className="absolute top-1/2 -translate-y-1/2 start-3 text-dark" />
           </div>
         </div>
         <img src={"/images/logo/dark_logo.svg"} alt="logo" className="h-7 shrink-0 !w-fit !max-w-fit lg:hidden block" /> 
          <div className="flex items-center gap-2.5">
            {/* BLogs */}
                  <Link href="/blogs" className="py-2 px-4 rounded-md bg-blue-500 hover:bg-blue-600 text-white text-sm" >Blogs</Link>
           {/* Duration */}
            <Duration/>
           {/* Notification */}
           <Notification/>
           {/* Theme Mode */}
           <ThemeMode/>
           {/* Profile */}
           <Profile/>
          </div>
         </header>
        </>
    )
}
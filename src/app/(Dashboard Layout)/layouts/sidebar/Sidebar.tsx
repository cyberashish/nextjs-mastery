"use client"
import { useContext } from "react";
import NavCollapse from "./NavCollapse";
import NavItem from "./NavItem";
import { sidebarItems, SideSubItemType } from "./sidebaritems";
import { DashboardContext } from "@/app/store/DashboardContext";
import { Icon } from "@iconify/react/dist/iconify.js";
import SidebarLayout from "./SidebarLayout";
import MobileSidebar from "./MobileSidebar";
import logo from "@/assets/images/logo/health_tech_logo.png";
import Image from "next/image";

export default function Sidebar(){
    const {isMiniSidebar , setIsSidebarHovered , isSidebarHovered , setIsMiniSidebar} = useContext(DashboardContext);
    
    return (
        <div 
         onMouseEnter={() => setIsSidebarHovered(true)}
         onMouseLeave={() => setIsSidebarHovered(false)}
         className={`fixed z-[1999] lg:translate-x-0 px-4 border-e border-border -translate-x-[256px] start-0 group top-0 transition-all h-screen bg-primary dark:bg-surface ${isMiniSidebar ? 'w-[72px] lg:translate-x-0 -translate-x-[72px] overflow-hidden hover:w-[256px] duration-250' : 'w-[256px]'}`} >
        <div className="py-4 px-0 flex items-center justify-between border-b border-white/20 border-darkborder">
           {
            isMiniSidebar && isSidebarHovered ?   <Image width={1000} height={1000} src={logo} alt="logo" className="h-10 shrink-0 !w-fit !max-w-fit" /> : isMiniSidebar ?  <Image width={1000} height={1000} src={logo} alt="logo" className="h-10 shrink-0 !w-fit !max-w-fit" /> : <Image width={1000} height={1000} src={logo} alt="logo" className="h-10 shrink-0 !w-fit !max-w-fit" />
           }
           {
            isMiniSidebar && isSidebarHovered || !isMiniSidebar ?
          
          <button onClick={() => setIsMiniSidebar(!isMiniSidebar)} className="p-1 rounded-md shadow bg-white/30 dark:bg-transparent border border-border hover:bg-primary hover:text-white transition-all">
            <Icon icon="mingcute:arrow-to-left-line" width={20} height={20} />
          </button> : null
           }
        <MobileSidebar/>   
        </div>
         <div className={`${isMiniSidebar ? 'px-0' : 'px-0'} transition-[padding] duration-200`}>
          <SidebarLayout/>
         </div>
        </div>
    )
}
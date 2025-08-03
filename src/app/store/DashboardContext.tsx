"use client";
import { createContext, useState } from "react";

interface DashboardContextProps{
    isMiniSidebar:boolean,
    setIsMiniSidebar: (value:boolean) => void,
    isSidebarHovered: boolean,
    setIsSidebarHovered: (value:boolean) => void
}

const DashboardContextInitial = {
    isMiniSidebar:false,
    setIsMiniSidebar: () => {},
    isSidebarHovered:false,
    setIsSidebarHovered: () => {}
}

const DashboardContext = createContext<DashboardContextProps>(DashboardContextInitial);

function DashboardContextProvider({children}:{children:React.ReactNode}){
    const [isMiniSidebar , setIsMiniSidebar] = useState(false);
    const [isSidebarHovered , setIsSidebarHovered] = useState(false);
    
    return (
        <>
         <DashboardContext.Provider value={{
          isMiniSidebar ,
          setIsMiniSidebar,
          isSidebarHovered,
          setIsSidebarHovered
         }} >
         {children}
         </DashboardContext.Provider>
        </>
    )
}

export {DashboardContext , DashboardContextProvider}
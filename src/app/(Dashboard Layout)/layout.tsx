"use client";
import { useContext } from "react";
import Header from "./layouts/header/Header";
import Sidebar from "./layouts/sidebar/Sidebar";
import { DashboardContext } from "../store/DashboardContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isMiniSidebar } = useContext(DashboardContext);
  return (
    <div>
      <Sidebar />
      <div className={` ${isMiniSidebar ? "lg:ms-18 ms-0" : "lg:ms-[256px] ms-0"} transition-all`}>
        <Header />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Users, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

export default function WorkerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [userName, setUserName] = useState("Worker");

  useEffect(() => {
    // Simple fetch to get session info for client component
    fetch("/api/auth/session")
      .then(res => res.json())
      .then(data => {
        if (data?.user?.name) setUserName(data.user.name);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen relative z-10 p-0 md:py-0 md:pr-4 md:pl-0 gap-0 md:gap-6 max-w-[100vw] overflow-x-hidden">
      
      <aside className="hidden md:flex w-24 neumorphic-panel flex-col items-center py-8 gap-10 shrink-0">
        
        {/* Brand Icon */}
        <div className="w-12 h-12 flex items-center justify-center">
          <Wrench className="text-[#111111] w-8 h-8" strokeWidth={2.5} />
        </div>

        {/* Navigation Icons */}
        <nav className="flex flex-col gap-4 w-full px-4 flex-1 items-center">
          <Link
            href="/workerDashboard"
            className={`w-14 h-14 flex items-center justify-center transition-all ${pathname === '/workerDashboard' ? 'neumorphic-active-btn' : 'icon-btn text-gray-400 hover:text-[#111111]'}`}
            title="Tasks"
          >
            <Wrench className="w-6 h-6" strokeWidth={2} />
          </Link>
          
          <Link
            href="/workerDashboard/colleagues"
            className={`w-14 h-14 flex items-center justify-center transition-all ${pathname === '/workerDashboard/colleagues' ? 'neumorphic-active-btn' : 'icon-btn text-gray-400 hover:text-[#111111]'}`}
            title="Team"
          >
            <Users className="w-6 h-6" strokeWidth={2} />
          </Link>
        </nav>

        {/* User Profile / Logout */}
        <div className="flex flex-col items-center gap-4">
           <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-white font-bold text-sm shadow-inner" title={userName}>
             {userName[0]?.toUpperCase()}
           </div>
           
           <Link href="/api/auth/signout" className="w-14 h-14 flex items-center justify-center icon-btn text-gray-400 hover:text-red-600 transition-all" title="Sign Out">
             <LogOut className="w-6 h-6" strokeWidth={2} />
           </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 flex flex-col h-[calc(100vh-4.5rem)] md:h-screen w-full px-2 md:px-0 md:py-4">
        
        {/* Mobile Header */}
        <div className="md:hidden flex justify-between items-center py-4 px-2">
          <div className="flex items-center gap-2">
            <Wrench className="text-[#111111] w-6 h-6" strokeWidth={2.5} />
            <span className="font-bold text-lg text-[#111111]">AquaSync Worker</span>
          </div>
          <Link href="/api/auth/signout" className="text-gray-500 hover:text-red-600">
            <LogOut className="w-5 h-5" />
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-[4.5rem] bg-[#ebf3fa] border-t border-white shadow-[0_-10px_20px_rgba(0,0,0,0.05)] flex items-center justify-around px-2 z-50">
        <Link
          href="/workerDashboard"
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${pathname === '/workerDashboard' ? 'bg-white shadow-[inset_2px_2px_5px_rgba(0,0,0,0.05),inset_-3px_-3px_7px_rgba(255,255,255,1)] text-[#111111]' : 'text-gray-400'}`}
        >
          <Wrench className="w-5 h-5" strokeWidth={2} />
        </Link>

        <Link
          href="/workerDashboard/colleagues"
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${pathname === '/workerDashboard/colleagues' ? 'bg-white shadow-[inset_2px_2px_5px_rgba(0,0,0,0.05),inset_-3px_-3px_7px_rgba(255,255,255,1)] text-[#111111]' : 'text-gray-400'}`}
        >
          <Users className="w-5 h-5" strokeWidth={2} />
        </Link>
      </nav>

    </div>
  );
}

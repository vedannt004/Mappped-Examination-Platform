"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Calendar, BarChart2, Settings, LogOut, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Home", icon: Home, href: "/dashboard" },
  { name: "Classrooms", icon: BookOpen, href: "/dashboard" }, // Using dashboard for now
  { name: "Schedule", icon: Calendar, href: "#" },
  { name: "Results", icon: BarChart2, href: "/analytics" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-xl text-white">
          <Brain size={24} />
        </div>
        <span className="text-xl font-bold text-gray-900 tracking-tight">Examination</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-blue-50 text-blue-600 shadow-sm shadow-blue-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-blue-600" : "text-gray-400")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-50 space-y-2">
        <Link
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all"
        >
          <Settings size={20} className="text-gray-400" />
          Settings
        </Link>
        <button
          onClick={() => {}} // Handle logout
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}

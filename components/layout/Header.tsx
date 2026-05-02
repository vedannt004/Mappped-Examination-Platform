"use client";

import { Bell, Search, User } from "lucide-react";
import { useSession } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="relative w-96 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input 
          placeholder="Search for courses, exams..." 
          className="pl-10 bg-gray-50 border-none focus-visible:ring-1 focus-visible:ring-blue-100 rounded-xl"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer hover:bg-gray-50 p-2 rounded-full transition-all">
          <Bell className="text-gray-500 h-5 w-5" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-blue-600 border-2 border-white">
            2
          </Badge>
        </div>

        <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900">{session?.user?.name || "User"}</p>
            <p className="text-xs text-gray-500">{session?.user?.email || "user@edu.com"}</p>
          </div>
          <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-1 ring-gray-100">
            <AvatarImage src="" />
            <AvatarFallback className="bg-blue-600 text-white font-bold">
              {session?.user?.name?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}

import { Search, Bell, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useState } from "react";
import { cn } from "../ui/utils";

export function Header() {
  const [environment, setEnvironment] = useState<"production" | "staging">("production");

  return (
    <header className="h-16 border-b border-[#30363d] bg-[#010409] px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7d8590]" />
          <input
            type="text"
            placeholder="Search incidents..."
            className="w-full bg-[#161b22] border border-[#30363d] rounded-lg pl-10 pr-4 py-2 text-sm text-[#e6edf3] placeholder:text-[#7d8590] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff] transition-colors">
            <div className={cn(
              "w-2 h-2 rounded-full",
              environment === "production" ? "bg-[#f85149]" : "bg-[#d29922]"
            )} />
            <span className="text-sm text-[#e6edf3] capitalize">{environment}</span>
            <ChevronDown className="w-4 h-4 text-[#7d8590]" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-[#161b22] border-[#30363d]">
            <DropdownMenuItem
              onClick={() => setEnvironment("production")}
              className="text-[#e6edf3] hover:bg-[#21262d] cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#f85149]" />
                Production
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setEnvironment("staging")}
              className="text-[#e6edf3] hover:bg-[#21262d] cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#d29922]" />
                Staging
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <button className="relative p-2 rounded-lg hover:bg-[#161b22] transition-colors">
          <Bell className="w-5 h-5 text-[#7d8590]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#f85149] rounded-full" />
        </button>

        <div className="w-px h-8 bg-[#30363d]" />

        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-[#1f6feb] text-white text-xs">JD</AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <div className="text-sm text-[#e6edf3]">John Doe</div>
            <div className="text-xs text-[#7d8590]">Engineering</div>
          </div>
        </div>
      </div>
    </header>
  );
}

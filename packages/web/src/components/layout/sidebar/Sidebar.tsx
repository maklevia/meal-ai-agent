import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { SidebarNav } from "src/components/layout/sidebar/SidebarNav";
import { SidebarUser } from "src/components/layout/sidebar/SidebarUser";
import { Button } from "src/components/ui/button";

type SidebarProps = { threads?: ReactNode };  // slot for the future ThreadList (chat RU)


export function Sidebar({threads}: SidebarProps) {
<aside className="flex h-dvh min-h-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground">

  <div className="px-5 pb-3.5 pt-[18px]">
    <img src="/assets/logo.png" alt="Meal AI Agent" className="block h-auto w-[138px]" />
  </div>

  <SidebarNav />

  <div className="px-3 pb-3.5 pt-[18px]">
    <Button variant="outline" className="w-full border-input" asChild>
      <Link to="/chat"><Plus className="size-[18px]" />New chat</Link>
    </Button>
  </div>

  <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">{threads}</div>
  
  <SidebarUser />
</aside>
}
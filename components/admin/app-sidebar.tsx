import * as React from "react";
import { LayoutDashboard, BookOpen, Receipt, Library } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavItem } from "./nav-item";

const nav = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Books", url: "/admin/books", icon: BookOpen },
  { title: "Requests", url: "/admin/requests", icon: Receipt },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="h-14 justify-center border-b">
        <div className="flex items-center gap-2 px-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Library className="size-3.5" />
          </div>
          <span className="truncate text-sm font-medium group-data-[collapsible=icon]:hidden">
            Library Admin
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Manage</SidebarGroupLabel>
          <SidebarMenu>
            {nav.map((item) => (
              <NavItem
                key={item.title}
                href={item.url}
                icon={<item.icon />}
                label={item.title}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>{/* user menu / logout later */}</SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

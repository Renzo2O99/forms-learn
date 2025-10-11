"use client";

import { Home, ShoppingCart, Waves } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/src/lib/utils";
import * as React from "react";

function SidebarHeaderTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn("text-xl font-bold", className)}
      {...props}
    />
  );
}

function MobileSidebar({ children }: { children: React.ReactNode }) {
  const { openMobile, setOpenMobile } = useSidebar();
  return (
    <Sheet open={openMobile} onOpenChange={setOpenMobile}>
      {children}
    </Sheet>
  );
}

function MobileSidebarContent({ children }: { children: React.ReactNode }) {
  return (
    <SheetContent
      data-sidebar="sidebar"
      data-slot="sidebar"
      data-mobile="true"
      className="bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden"
      side="left"
    >
      <SheetHeader className="sr-only">
        <SheetTitle>Sidebar</SheetTitle>
        <SheetDescription>Displays the mobile sidebar.</SheetDescription>
      </SheetHeader>
      <div className="flex h-full w-full flex-col">{children}</div>
    </SheetContent>
  );
}

const navLinks = [
  { href: "/dashboard", label: "Inicio", icon: <Home size={20} /> },
  {
    href: "/dashboard/checkout",
    label: "Checkout",
    icon: <ShoppingCart size={18} />,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  const renderNavLinks = () => (
    <SidebarMenu>
      {navLinks.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} passHref>
            <SidebarMenuButton isActive={pathname === link.href}>
              {link.icon}
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <Waves size={28} />
          <SidebarHeaderTitle>Formularios Avanzados</SidebarHeaderTitle>
        </SidebarHeader>
        <SidebarContent>{renderNavLinks()}</SidebarContent>
      </Sidebar>
      <MobileSidebar>
        <MobileSidebarContent>{renderNavLinks()}</MobileSidebarContent>
      </MobileSidebar>
    </>
  );
}

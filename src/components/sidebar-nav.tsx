'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LayoutDashboard, Upload, ShieldCheck, FileText, Settings } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, tooltip: 'Dashboard' },
  { href: '/upload', label: 'Upload Evidence', icon: Upload, tooltip: 'Upload Evidence' },
  { href: '/verify', label: 'Verify', icon: ShieldCheck, tooltip: 'Verify Evidence' },
  { href: '/reports', label: 'Reports', icon: FileText, tooltip: 'View Reports' },
  { href: '/settings', label: 'Settings', icon: Settings, tooltip: 'Settings' },
];

export default function SidebarNav() {
  const pathname = usePathname();
  
  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton 
            asChild 
            isActive={pathname.startsWith(item.href)}
            tooltip={item.tooltip}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

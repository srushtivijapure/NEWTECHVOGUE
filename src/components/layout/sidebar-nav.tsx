'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar'
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Lightbulb,
  Bell,
  User,
  Sparkles,
  DollarSign,
  FileText,
  ShieldCheck,
} from 'lucide-react'
import Logo from '@/components/logo'

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/startups', label: 'Startups', icon: Briefcase },
  // { href: '/matchmaking', label: 'AI Matchmaking', icon: Sparkles },
  { href: '/pitch-decks', label: 'Pitch Decks', icon: FileText },
  { href: '/verification', label: 'Verification', icon: ShieldCheck },
  { href: '/pricing', label: 'Pricing', icon: DollarSign },
  { href: '/profile', label: 'My Profile', icon: User },
  { href: '/notifications', label: 'Notifications', icon: Bell },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
       <div className="h-16 flex items-center px-4 border-b">
         <Logo />
       </div>
      <div className="flex-1 overflow-y-auto">
        <SidebarMenu className="p-2">
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href)
            return (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={{
                    children: link.label,
                    className: 'bg-sidebar text-sidebar-foreground border-sidebar-border',
                  }}
                >
                  <Link href={link.href}>
                    <link.icon />
                    <span>{link.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </div>
    </div>
  )
}

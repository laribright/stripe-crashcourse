"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  LogOut,
} from "lucide-react"
import { signOutAction } from "@/features/auth/auth-actions"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

type NavItem = {
  href: string
  label: string
  icon: typeof LayoutDashboard
}

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
]

function userInitials(
  name: string | null | undefined,
  email: string | null | undefined
) {
  const n = name?.trim()
  if (n) {
    const parts = n.split(/\s+/).filter(Boolean)
    if (parts.length >= 2) {
      return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase()
    }
    return n.slice(0, 2).toUpperCase()
  }
  const e = email?.trim()
  if (e) return e.slice(0, 2).toUpperCase()
  return "?"
}

export function AppSidebar({
  userName,
  userEmail,
}: {
  userName?: string | null
  userEmail?: string | null
}) {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <span className="font-semibold text-xs">L</span>
                </div>
                <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Lari</span>
                  <span className="truncate text-sidebar-foreground/70 text-xs">
                    Workspace
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href)
                const Icon = item.icon
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.label}
                    >
                      <Link href={item.href}>
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="min-w-0">
        <SidebarMenu className="min-w-0">
          <SidebarMenuItem className="group-data-[collapsible=icon]:hidden">
            <div className="min-w-0 px-2 py-1.5 text-sm">
              <p className="truncate font-medium text-sidebar-foreground">
                {userName ?? "User"}
              </p>
              <p className="truncate text-sidebar-foreground/70 text-xs">
                {userEmail ?? ""}
              </p>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem className="group-data-[collapsible=icon]:hidden w-full min-w-0">
            <form action={signOutAction} className="w-full min-w-0">
              <Button
                type="submit"
                variant="outline"
                size="sm"
                className="w-full min-w-0 border-sidebar-border bg-sidebar-accent/30 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                Sign out
              </Button>
            </form>
          </SidebarMenuItem>

          <SidebarMenuItem className="hidden min-w-0 group-data-[collapsible=icon]:flex">
            <SidebarMenuButton
              type="button"
              tooltip={
                userEmail
                  ? `${userName ?? "User"} — ${userEmail}`
                  : (userName ?? "Account")
              }
              className="cursor-default"
            >
              <span className="flex size-full min-w-0 items-center justify-center rounded-md bg-sidebar-primary font-semibold text-[10px] text-sidebar-primary-foreground">
                {userInitials(userName, userEmail)}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem className="hidden min-w-0 group-data-[collapsible=icon]:flex">
            <form action={signOutAction} className="w-full min-w-0">
              <SidebarMenuButton type="submit" tooltip="Sign out">
                <LogOut className="size-4" />
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

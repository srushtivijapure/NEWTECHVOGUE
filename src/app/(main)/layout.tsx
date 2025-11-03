import { SidebarProvider, Sidebar, SidebarInset, SidebarContent } from "@/components/ui/sidebar"
import Header from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}

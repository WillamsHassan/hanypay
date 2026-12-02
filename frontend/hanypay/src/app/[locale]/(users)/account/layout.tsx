import { SidebarProvider } from "@/components/ui/sidebar"
import { AccountSidebar } from "@/components/account-sidebar"
import AccountHeader from "@/components/AccountHeader"

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AccountSidebar />
      <main className="w-full p-5">
        <AccountHeader />
        <div className="pt-5">
          {children}
        </div>
      </main>
    </SidebarProvider>
  )
}

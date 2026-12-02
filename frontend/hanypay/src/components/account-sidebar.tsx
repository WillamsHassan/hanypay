import { ArrowUpRight, CreditCard, List, LogOut, User, Wallet } from "lucide-react"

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
} from "@/components/ui/sidebar"
import Link from "next/link"
import Image from "next/image"

// Menu items.
const items = [
    {
        title: "Account",
        url: "/account/user",
        icon: Wallet,
    },
    {
        title: "Recharge",
        url: "/account/user/recharge",
        icon: CreditCard,
    },
    {
        title: "Widthdrawal",
        url: "/account/user/withdrawal",
        icon: CreditCard,
    },
    {
        title: "Transfer",
        url: "/account/user/transfer",
        icon: ArrowUpRight,
    },
    {
        title: "Transactions",
        url: "/account/user/transactions",
        icon: List,
    },
]

export function AccountSidebar() {
    return (
        <Sidebar className="tracking-wide">
            <SidebarHeader className="py-5">
                <Link href="/account/user" className="flex items-center gap-x-2">
                    <div className="w-15">
                        <Image src="/logo.png" width={150} height={150} alt="hanypay central africa" />
                    </div>
                    <div className="uppercase font-black italic text-lg">
                        hanypay Central Africa
                    </div>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="text-sm">Wallet</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="space-y-3">
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link href={item.url} className="p-5 text-gray-600 flex items-center gap-x-3">
                                            <item.icon className="text-primary" />
                                            <span className="text-lg">{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="py-5">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/account/user/profile" className="p-5">
                                <User className="text-primary"/>
                                <span className="text-lg">Profile</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/account/user/logout">
                                <LogOut className="text-primary" />
                                <span className="text-lg">Logout</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>

            </SidebarFooter>
        </Sidebar>
    )
}

import { SidebarTrigger } from "./ui/sidebar";
import { Menu } from "lucide-react";

const AccountHeader = () => {
    return (
        <div className="flex items-center flex-row-reverse lg:flex-row justify-between w-full">
            <SidebarTrigger className="size-12 border">
                <Menu className="w-7 h-7"/>
            </SidebarTrigger>
            <h1 className="font-semibold text-lg italic tracking-wide">
                Welcome, John Doe
            </h1>
        </div>
    )
}

export default AccountHeader;
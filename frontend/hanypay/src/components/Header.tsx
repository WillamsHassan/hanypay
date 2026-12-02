'use client'
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils";
import { useTranslations, useLocale } from 'next-intl';

import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react";
import MaxWidthWrapper from "./MaxWidthWrapper";
import LanguageSwitcher from "./LanguageSwitcher";
import { usePathname } from "next/navigation";


export const MENU = [
    { "name": "home", "link": "/" },
    { "name": "hanymarket", "link": "/hanymarket" },
    { "name": "hanychange", "link": "/hanychange" },
    { "name": "about", "link": "/about" },
    { "name": "contact", "link": "/contact" },
]


const MobileNavBar = () => {
    const t = useTranslations('header');
    return (
        <Sheet>
            <SheetTrigger className="lg:hidden">
                <Menu className="w-7 h-7" />
            </SheetTrigger>
            <SheetContent side="bottom" className="flex items-center justify-center h-1/2">
                {
                    MENU.map((menuElement) => (
                        <SheetTitle key={menuElement.name} className="hover:underline hover:text-primary transition-all capitalize duration-150">
                            <Link href={menuElement.link}>{t(`menu.${menuElement.name}`)}</Link>
                        </SheetTitle>
                    ))
                }
                <SheetTitle>
                    <LanguageSwitcher />
                </SheetTitle>
                <SheetTitle><Link href="/account/user" className={cn(buttonVariants(), "px-10")}>{t('dashboard')}</Link></SheetTitle>
            </SheetContent>
        </Sheet>
    )
}


export default function Header({ children }: {
    children?: React.ReactNode
}) {
    const t = useTranslations('header');
    const pathname = usePathname();
    const locale = useLocale();
    console.log("PATHNAME", pathname);
    return (
        <div className="w-full py-4 fixed left-0 top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/60 transition-all flex items-center">
            <MaxWidthWrapper className="">
                <header>
                    <div>
                        {children}
                    </div>
                    <div className="flex items-center justify-between">
                        <Link href={`/${locale}`} className="flex items-center gap-x-2">
                            <div className="w-10">
                                <Image src="/logo.png" width={100} height={100} alt="hanypay central africa" />
                            </div>
                            <div className="uppercase font-bold italic text-lg">
                                {t('brand')}
                            </div>
                        </Link>
                        <div className="font-semibold capitalize hidden lg:block">
                            <ul className="flex items-center gap-x-10 ">
                                {
                                    MENU.map((element) => (
                                        <li key={element.name} ><Link href={`/${locale}${element.link}`} className={cn(pathname === `/${locale}${element.link}` && "underline text-primary", "hover:underline hover:text-primary transition-all duration-150")}>{t(`menu.${element.name}`)}</Link></li>
                                    ))
                                }
                            </ul>
                        </div>
                        <div className="hidden lg:flex items-center gap-7">
                            <div className="flex items-center justify-center gap-4 h-5 w-20">
                                <LanguageSwitcher />
                            </div>
                            <Link href="/account/user" className={cn(buttonVariants(), "px-10")}>{t('dashboard')}</Link>
                        </div>
                        <MobileNavBar />
                    </div>
                </header>
            </MaxWidthWrapper>
        </div>
    )
}
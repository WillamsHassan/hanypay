'use client'
import MaxWidthWrapper from "./MaxWidthWrapper";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from 'next-intl';

import { MENU } from "./Header";

export default function Footer() {
    const t = useTranslations('footer');
    const menuT = useTranslations('header.menu');

    return (
        <div>
            <MaxWidthWrapper className="space-y-7">
                <div className="h-0.5 w-full bg-gray-400" />
                <div className="flex flex-col lg:flex-row lg:justify-around  gap-10">
                    <div className="max-w-md ">
                        <Link href="/" className="flex items-center gap-x-2">
                            <div className="w-10">
                                <Image src="/logo.png" width={100} height={100} alt="hanypay central africa" />
                            </div>
                            <div className="uppercase font-bold italic text-lg">
                                {t('brand')}
                            </div>
                        </Link>
                        <p className="text-gray-600">
                            {t('description')}
                        </p>
                    </div>
                    <div className="">
                        <ul className="space-y-4">
                            {
                                MENU.map((element) => (
                                    <li key={element.name}><Link href={element.link} className="hover:underline hover:text-primary transition-all duration-150">{menuT(element.name)}</Link></li>
                                ))
                            }
                        </ul>
                    </div>
                    <div className="">
                        <ul className="space-y-4">
                            <li><Link href="/policies/#legal" className="hover:underline hover:text-primary transition-all duration-150">{t('legal.title')}</Link></li>
                            <li><Link href="/policies/#terms" className="hover:underline hover:text-primary transition-all duration-150">{t('legal.terms')}</Link></li>
                            <li><Link href="/policies/#privacy" className="hover:underline hover:text-primary transition-all duration-150">{t('legal.privacy')}</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-5">
                        <p>{t('followUs')}</p>
                        <div className="flex items-center gap-x-5">
                            <Image src="/social/facebook.png" width={30} height={30} alt="hanypay central africa" />
                            <Image src="/social/x.jpg" width={30} height={30} alt="hanypay central africa" />
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center py-7">
                    <p className="text-sm text-gray-500">
                        {t('copyright', { year: new Date().getFullYear() })}
                    </p>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}
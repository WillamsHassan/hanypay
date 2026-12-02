import ChangeCard from "@/components/ChangeCard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export default function Hanychange() {
    const t = useTranslations('hanychange');

    return (
        <div className="space-y-15">
            <Header />
            <section className="">
                <MaxWidthWrapper className="pt-25 tracking-wide flex gap-10">
                    <div className="w-1/2 h-screen flex-1/2 hidden lg:block">
                        <Image src="/hanychange/change2.jpg" width={500} height={500} alt={t('title')} className="w-full h-full object-cover rounded-2xl shadow-2xl" />
                    </div>
                    <div className="flex-1/2 space-y-10 px-5">
                        <div className="space-y-10">
                            <h1 className="text-5xl font-black text-center uppercase">
                                {t('title')}
                            </h1>
                            <h4 className="text-2xl font-semibold text-center text-gray-600">
                                {t('subtitle')}
                            </h4>
                        </div>
                        <div className="flex items-center justify-center">
                            <ChangeCard className="" />
                        </div>
                    </div>
                </MaxWidthWrapper>
            </section>
            <Footer />
        </div>
    )
}
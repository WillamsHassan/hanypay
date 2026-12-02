import {useTranslations} from 'next-intl';

import Header from "@/components/Header";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";
import { ArrowRightLeft, Gem, Globe, GlobeLock, LockKeyhole, ShieldCheck, UserRoundCheck, Zap } from "lucide-react";
import Footer from "@/components/Footer";


const PARTNERS = [
  "ADCB",
  "VANUATU TRADE COMMISSION",
  "KNOWLEGE WORKS"
]

export default function Home() {
  const t = useTranslations('homePage');
  return (
    <div className="space-y-20 tracking-wide">
      <Header />
      {/* Hero section */}
      <section className="flex lg:flex-row flex-col items-center justify-center h-10/12 bg-gradient-to-tr from-red-600 to-red-600 w-full text-white pt-15 lg:pt-0 pb-10 lg:pb-0 relative">
        <div className="absolute w-full h-full top-0 left-0">
          <Image src="/hanychange/motif.png" width={500} height={500} alt="Africa Motif" className="w-full h-full object-cover opacity-5" />
        </div>
        <div className="w-4/5 relative z-10 flex lg:flex-row flex-col items-center justify-center h-screen space-y-10">
          <div className="space-y-10">
            <h1 className="flex flex-col gap-y-5 mt-30">
              <span className="lg:text-7xl text-4xl text-center lg:text-left font-black uppercase">{t('title')}</span>
            </h1>
            <p className="lg:text-justify text-center text-2xl font-bold text-slate-100 lg:max-w-3xl">
              {t('description')}
            </p>
            <div>
              <div className="flex flex-col items-center gap-y-2 gap-x-5 lg:flex-row">
                <Link href="/auth/login" className={cn(buttonVariants({variant: "outline"}), "w-[200px] py-7 text-lg text-black")}>{t('signIn')}</Link>
                <Link href="/auth/register" className={cn(buttonVariants({ variant: "outline" }), "w-[200px] py-7 capitalize text-lg bg-black border-none hover:bg-black/85 hover:text-white")}>{t('createAccount')}</Link>
              </div>
            </div>
          </div>
          <div className="lg:h-2/3 lg:w-xl mb-10 lg:mb-0 flex items-center justify-center">
            <Image src="/hero.jpg" height={500} width={500} alt={t('title')} className="rounded-3xl shadow-2xl object-cover h-full" />
          </div>
        </div>
        <div className="pointer-events-none absolute hidden lg:block inset-x-0 bottom-0 w-full h-1/5 bg-gradient-to-t from-background"></div>
      </section>
      {/* Trust us */}
      <MaxWidthWrapper>
        <section className="space-y-7">
          <h2 className="text-center text-primary font-bold text-2xl">
            {t('trustUs')}
          </h2>
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <Marquee className="[--duration:20s]">
              {
                PARTNERS.map((partner) => (
                  <h3 className="font-bold text-xl text-gray-600 ml-20" key={partner}>{partner}</h3>
                ))
              }
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
          </div>
        </section>
      </MaxWidthWrapper>
      {/* what is hanypay */}
      <MaxWidthWrapper>
        <section className="flex items-center flex-col gap-y-7">
          <h2 className="text-center text-primary font-bold text-2xl">
            {t('whatIsHanypay')}
          </h2>
          <p className="text-center text-2xl text-gray-600 max-w-xl lg:max-w-4xl">
            {t('whatIsHanypayDesc')}
          </p>
        </section>
      </MaxWidthWrapper>
      {/* Why use HanyPay ? */}
      <MaxWidthWrapper>
        <section className="space-y-10">
          <h2 className="text-center text-primary font-bold text-2xl">
            {t('whyUseHanypay')}
          </h2>
          <div className="flex items-center justify-center flex-col">
            <div className="flex flex-col lg:flex-row gap-20 items-center mb-25  w-full">
              <div className="max-w-md h-[400px]">
                <Image src="/home_images/home1.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
              </div>
              <div className="space-y-5 lg:space-y-7">
                <h3 className="font-bold text-2xl text-primary">
                  {t('buyAklumi.title')}
                </h3>
                <p className="text-gray-600">
                  {t('buyAklumi.description')}
                </p>
                <ul className="space-y-5">
                  <li className="flex items-center gap-x-2">
                    <Zap className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('buyAklumi.features.instant.title')}</h5>
                      <p className="text-xs text-gray-600">{t('buyAklumi.features.instant.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-x-2">
                    <LockKeyhole className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('buyAklumi.features.security.title')}</h5>
                      <p className="text-xs text-gray-600">{t('buyAklumi.features.security.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-x-2">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('buyAklumi.features.easy.title')}</h5>
                      <p className="text-xs text-gray-600">{t('buyAklumi.features.easy.desc')}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row-reverse gap-20 items-center mb-25 w-full ">
              <div className="max-w-md h-[400px]">
                <Image src="/home_images/home2.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
              </div>
              <div className="space-y-5 lg:space-y-7">
                <h3 className="font-bold text-2xl text-primary">
                  {t('hanymarket.title')}
                </h3>
                <p className="text-gray-600">
                  {t('hanymarket.description')}
                </p>
                <ul className="space-y-5">
                  <li className="flex items-center gap-x-2">
                    <Gem className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('hanymarket.features.prices.title')}</h5>
                      <p className="text-xs text-gray-600">{t('hanymarket.features.prices.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-x-2">
                    <UserRoundCheck className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('hanymarket.features.sellers.title')}</h5>
                      <p className="text-xs text-gray-600">{t('hanymarket.features.sellers.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-x-2">
                    <GlobeLock className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('hanymarket.features.payment.title')}</h5>
                      <p className="text-xs text-gray-600">{t('hanymarket.features.payment.desc')}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-20 items-center w-full">
              <div className="max-w-md h-[400px]">
                <Image src="/home_images/home3.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
              </div>
              <div className="space-y-5 lg:space-y-7">
                <h3 className="font-bold text-2xl text-primary">
                  {t('buySell.title')}
                </h3>
                <p className="text-gray-600">
                  {t('buySell.description')}
                </p>
                <ul className="space-y-5">
                  <li className="flex items-center gap-x-2">
                    <ArrowRightLeft className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('buySell.features.fast.title')}</h5>
                      <p className="text-xs text-gray-600">{t('buySell.features.fast.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-x-2">
                    <LockKeyhole className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('buySell.features.secure.title')}</h5>
                      <p className="text-xs text-gray-600">{t('buySell.features.secure.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-x-2">
                    <Globe className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-semibold text-xl">{t('buySell.features.flexible.title')}</h5>
                      <p className="text-xs text-gray-600">{t('buySell.features.flexible.desc')}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </MaxWidthWrapper>
      {/* Footer */}
      <Footer />
    </div>
  );
}

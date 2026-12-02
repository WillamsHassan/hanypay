import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export default function About() {
    const t = useTranslations('about');

    return (
        <div>
            <Header />
            <MaxWidthWrapper className="pt-30">
                <section className="space-y-7">
                    <h1 className="text-center font-black text-5xl">
                        {t('title')}
                    </h1>
                    <div className="flex items-center justify-center flex-col">
                        <div className="flex flex-col lg:flex-row gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/1.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <p className="text-gray-600 leading-relaxed">
                                    {t('description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row-reverse gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/2.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('mission.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('mission.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/3.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('vision.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('vision.description')}
                                </p>
                            </div>
                        </div>
                        <h2 className="text-center font-black text-5xl mb-5">
                            {t('competitiveEdge.title')}
                        </h2>
                        <p className="text-center text-2xl text-gray-600 max-w-xl lg:max-w-4xl mb-10 leading-relaxed">
                            {t('competitiveEdge.description')}
                        </p>
                        <div className="flex flex-col lg:flex-row-reverse gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/4.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('competitiveEdge.features.inclusiveness.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('competitiveEdge.features.inclusiveness.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/5.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('competitiveEdge.features.technology.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('competitiveEdge.features.technology.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row-reverse gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/6.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('competitiveEdge.features.global.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('competitiveEdge.features.global.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/7.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('competitiveEdge.features.innovation.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('competitiveEdge.features.innovation.description')}
                                </p>
                            </div>
                        </div>
                        <h2 className="text-center font-black text-5xl mb-10">
                            {t('objectives.title')}
                        </h2>
                        <div className="flex flex-col lg:flex-row-reverse gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/4.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('objectives.features.transfer.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('objectives.features.transfer.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/8.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('objectives.features.inclusiveness.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('objectives.features.inclusiveness.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row-reverse gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/9.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('objectives.features.technology.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('objectives.features.technology.description')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-y-10 gap-x-20 items-center mb-25">
                            <div className="max-w-md h-[400px]">
                                <Image src="/about/10.jpg" width={300} height={300} alt="hanypay central africa" className="object-cover w-full h-full rounded-2xl" />
                            </div>
                            <div className="space-y-5 lg:space-y-7 text-2xl text-justify max-w-lg">
                                <h3 className="font-black text-2xl">
                                    {t('objectives.features.innovation.title')}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {t('objectives.features.innovation.description')}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </MaxWidthWrapper>
            <Footer />
        </div>
    )
}
"use client"

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from 'next-intl';

type TranslationFunction = (key: string) => string;

const formSchema = (t: TranslationFunction) => z.object({
    name: z.string().min(1, { message: t('form.name.error') }),
    email: z.string().min(1, { message: t('form.email.error.required') }).email({ message: t('form.email.error.invalid') }),
    message: z.string().min(1, { message: t('form.message.error') }),
})

export default function Contact() {
    const t = useTranslations('contact');

    const form = useForm<z.infer<ReturnType<typeof formSchema>>>({
        resolver: zodResolver(formSchema(t)),
    })

    function onSubmit(values: z.infer<ReturnType<typeof formSchema>>) {
        console.log(values)
    }

    return (
        <div className="space-y-15">
            <Header />
            <MaxWidthWrapper className="pt-30">
                <section className="flex flex-col-reverse lg:flex-row justify-center gap-y-10">
                    <div className="lg:relative">
                        <Image src="/contact.jpg" width={500} height={500} alt="Buy AK LUMI" className="hidden lg:block h-full object-cover rounded-l-2xl shadow-2xl" />
                        <div className="lg:absolute lg:bottom-0 lg:p-5">
                            <Card className="">
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-x-2">
                                        <MapPin className="w-5 h-5 text-primary" />
                                        <div>
                                            <h2 className="font-semibold">{t('info.address.title')}</h2>
                                            <p className="text-gray-600">
                                                {t('info.address.value')}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-x-2">
                                            <Mail className="w-5 h-5 text-primary" />
                                            <div>
                                                <h2 className="font-semibold">{t('info.email.title')}</h2>
                                                <a href={`mailto:${t('info.email.value')}`} className="text-gray-600 hover:text-primary">{t('info.email.value')}</a>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-x-2">
                                            <Phone className="w-5 h-5 text-primary" />
                                            <div>
                                                <h2 className="font-semibold">{t('info.phone.title')}</h2>
                                                <p className="text-gray-600">
                                                    {t('info.phone.value')}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                    <Card className="lg:w-md lg:rounded-r-2xl lg:rounded-l-none">
                        <CardHeader>
                            <CardTitle className="text-center text-3xl font-black uppercase">
                                {t('title')}
                            </CardTitle>
                            <CardDescription className="text-center">
                                {t('description')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="text" placeholder={t('form.name.placeholder')} {...field} className="py-7 font-semibold" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="email" placeholder={t('form.email.placeholder')} {...field} className="py-7 font-semibold" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="message"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Textarea placeholder={t('form.message.placeholder')} {...field} className="py-7 h-40 font-semibold" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="flex flex-col items-center justify-center space-y-8">
                                        <Button type="submit" className="w-full uppercase text-lg py-7">{t('form.submit')}</Button>
                                    </div>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </section>
            </MaxWidthWrapper>
            <Footer />
        </div>
    )
}
"use client"
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from 'next-intl';

type TranslationFunction = (key: string) => string;

const formSchema = (t: TranslationFunction) => z.object({
    email: z.string().min(1, { message: t('form.email.error.required') }).email({ message: t('form.email.error.invalid') }),
    password: z.string().min(1, { message: t('form.password.error') }),
})

export default function Login() {
    const t = useTranslations('auth.login');

    const form = useForm<z.infer<ReturnType<typeof formSchema>>>({
        resolver: zodResolver(formSchema(t)),
    })

    function onSubmit(values: z.infer<ReturnType<typeof formSchema>>) {
        console.log(values)
    }

    return (
        <div>
            <MaxWidthWrapper>
                <section className="flex justify-center">
                    <div className="hidden lg:block">
                        <Image src="/auth/1.jpg" width={500} height={500} alt="Buy AK LUMI" className="h-full object-cover rounded-l-2xl shadow-2xl" />
                    </div>
                    <Card className="w-md lg:rounded-r-2xl lg:rounded-l-none">
                        <CardHeader>
                            <CardTitle className="text-center text-3xl font-black uppercase">
                                {t('welcome')}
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
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="password" placeholder={t('form.password.placeholder')} {...field} className="py-7 font-semibold" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <p className="text-gray-500 text-right">
                                        <Link href="/auth/forgot-password" className="text-primary hover:underline">{t('form.forgotPassword')}</Link>
                                    </p>
                                    <div className="flex flex-col items-center justify-center space-y-8">
                                        <Button type="submit" className="w-full uppercase text-lg py-7">{t('form.submit')}</Button>
                                        <p className="text-gray-500">
                                            {t('form.noAccount')} <Link href="/auth/register" className="text-primary hover:underline">{t('form.signUp')}</Link>
                                        </p>
                                    </div>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </section>
            </MaxWidthWrapper>
        </div>
    )
}
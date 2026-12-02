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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import Link from "next/link";
import Image from "next/image";
import PhoneInput from "@/components/PhoneInput";
import { useTranslations } from 'next-intl';

type TranslationFunction = (key: string) => string;

const formSchema = (t: TranslationFunction) => z.object({
    country: z.string().min(1, { message: t('form.country.error') }),
    firstName: z.string().min(1, { message: t('form.firstName.error') }),
    lastName: z.string().min(1, { message: t('form.lastName.error') }),
    email: z.string().min(1, { message: t('form.email.error.required') }).email({ message: t('form.email.error.invalid') }),
    phone: z.string().refine((val) => !isNaN(Number(val))),
    password: z.string().min(8, {
        message: t('form.password.error'),
    }),
    confirmPassword: z.string().min(8, {
        message: t('form.confirmPassword.error.required'),
    }),
}).refine((data) => data.password === data.confirmPassword, {
    message: t('form.confirmPassword.error.match'),
    path: ["confirmPassword"],
});

const COUNTRY = [
    {"name": "cameroon"},
    {"name": "centralAfricanRepublic"},
    {"name": "congo"},
    {"name": "equatorialGuinea"},
    {"name": "gabon"},
    {"name": "chad"},
]

export default function Register() {
    const t = useTranslations('auth.register');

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
                        <Image src="/auth/2.jpg" width={700} height={500} alt="Buy AK LUMI" className="h-full object-cover rounded-l-2xl shadow-2xl" />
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
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                                    <FormField
                                        control={form.control}
                                        name="country"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <SelectTrigger className="bg-white w-full py-6 capitalize">
                                                            <SelectValue placeholder={t('form.country.placeholder')} />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {
                                                                COUNTRY.map((country) => {
                                                                    return (
                                                                        <SelectItem key={country.name} value={country.name} className="capitalize">
                                                                            {t(`form.countries.${country.name}`)}
                                                                        </SelectItem>
                                                                    )
                                                                })
                                                            }
                                                        </SelectContent>
                                                    </Select>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="firstName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="text" placeholder={t('form.firstName.placeholder')} {...field} className="py-6"/>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="lastName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="text" placeholder={t('form.lastName.placeholder')} {...field} className="py-6" />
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
                                                    <Input type="email" placeholder={t('form.email.placeholder')} {...field} className="py-6" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <PhoneInput onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder={t('form.phone.placeholder')} {...field} className="py-6 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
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
                                                    <Input type="password" placeholder={t('form.password.placeholder')} {...field} className="py-6" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="confirmPassword"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="password" placeholder={t('form.confirmPassword.placeholder')} {...field} className="py-6" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="flex flex-col items-center justify-center space-y-8">
                                        <Button type="submit" className="w-full uppercase text-lg py-7">{t('form.submit')}</Button>
                                        <p className="text-gray-500">
                                            {t('form.hasAccount')} <Link href="/auth/login" className="text-primary hover:underline">{t('form.signIn')}</Link>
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
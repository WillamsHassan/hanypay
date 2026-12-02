"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useTranslations } from 'next-intl';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

const PAYMENT_METHOD = [
    { "name": "orange", "value": "orange", "image": "/payment/orange.png" },
    { "name": "mtn", "value": "mtn", "image": "/payment/mtn.jpg" },
]

const conversionRate = 15478.96;

type Props = {
    className?: string;
};

export default function ChangeCard({ className }: Props) {
    const t = useTranslations('changeCard');

    const formSchema = z.object({
        sendAmount: z.string().min(1, { message: t('form.sendAmount.error') }).refine((val) => !isNaN(Number(val))),
        receiveAmount: z.string().refine((val) => !isNaN(Number(val))),
        account: z.string().min(15, { message: t('form.account.error') }).refine((val) => !isNaN(Number(val))),
        email: z.string().min(1, { message: t('form.email.error.required') }).email({ message: t('form.email.error.invalid') }),
        phone: z.string().refine((val) => !isNaN(Number(val))),
    })

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            sendAmount: "",
            receiveAmount: "",
            phone: ""
        }
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
    };

    const sendAmount = form.watch("sendAmount");
    const receiveAmount = form.watch("receiveAmount");

    const lastChanged = useRef<"sendAmount" | "receiveAmount" | null>(null);

    useEffect(() => {
        if (lastChanged.current === "sendAmount") {
            const sendAmountNumber = Number(sendAmount);
            if (!isNaN(sendAmountNumber)) {
                const amount = (sendAmountNumber / conversionRate).toFixed(2);
                form.setValue("receiveAmount", amount, { shouldValidate: false });
            }
        }
    }, [sendAmount])

    useEffect(() => {
        if (lastChanged.current === "receiveAmount") {
            const receiveAmountNumber = Number(receiveAmount);
            if (!isNaN(receiveAmountNumber)) {
                const amount = (receiveAmountNumber * conversionRate).toFixed(2);
                form.setValue("sendAmount", amount, { shouldValidate: false });
            }
        }
    }, [receiveAmount])

    return (
        <Card className={cn("lg:max-w-lg", className)}>
            <CardHeader className="text-center space-y-5">
                <CardTitle className="font-black text-2xl">{t('title')}</CardTitle>
                <CardDescription className="text-lg space-y-5">
                    <p>{t('description')}</p>
                    <p className="text-center text-lg text-gray-600">
                        {t('dailyRate', { rate: `1 AKL = 26.41 USD = 15 478.96 XAF` })}
                    </p>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="sendAmount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-600">{t('form.sendAmount.label')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-x-2 h-14">
                                            <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder={t('form.sendAmount.placeholder')} {...field} className="h-full font-semibold appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" onChange={(e) => { lastChanged.current = "sendAmount"; field.onChange(e) }} />
                                            <p className="w-40 h-full font-bold border rounded-md flex items-center justify-center">{t('form.sendAmount.currency')}</p>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="receiveAmount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-600">{t('form.receiveAmount.label')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-x-2 h-14">
                                            <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder={t('form.receiveAmount.placeholder')} {...field} className="h-full font-semibold appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" onChange={(e) => { lastChanged.current = "receiveAmount"; field.onChange(e) }} />
                                            <p className="w-40 h-full font-bold border rounded-md flex items-center justify-center">{t('form.receiveAmount.currency')}</p>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="account"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-600">{t('form.account.label')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-x-2 h-14">
                                            <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder={t('form.account.placeholder')} {...field} className="h-full appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                                        </div>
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
                                    <FormLabel className="text-gray-600">{t('form.email.label')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-x-2 h-14">
                                            <Input type="email" placeholder={t('form.email.placeholder')} {...field} className="h-full" />
                                        </div>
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
                                    <FormLabel className="text-gray-600">{t('form.phone.label')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-x-2 h-14">
                                            <Select>
                                                <SelectTrigger className="w-[120px] py-8 font-bold rounded-md">
                                                    <SelectValue className="w-full" placeholder={t('form.paymentMethod.placeholder')} />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {
                                                        PAYMENT_METHOD.map((payment) => (
                                                            <SelectItem key={payment.name} value={payment.value}>
                                                                <Image src={payment.image} width={50} height={50} alt={t(`form.paymentMethod.${payment.name}`)} className="object-cover w-full" />
                                                                <p className="capitalize font-bold text-gray-600">{t(`form.paymentMethod.${payment.name}`)}</p>
                                                            </SelectItem>
                                                        ))
                                                    }
                                                </SelectContent>
                                            </Select>
                                            <Input type="tel" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder={t('form.phone.placeholder')} {...field} className="h-full appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="w-full py-7">{t('form.submit')}</Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}
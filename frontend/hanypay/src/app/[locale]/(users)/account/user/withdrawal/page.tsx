"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Withdraw, withdrawColumns } from "@/components/table/columns"
import { DataTable } from "@/components/table/data-table"
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const formSchema = z.object({
    wallet: z.string().min(1, { message: "wallet is required" }),
    amount: z.string().min(1, { message: "Minimum value: 17000 XAF" }).refine((val) => !isNaN(Number(val))),
    receiveAmount: z.string().refine((val) => !isNaN(Number(val))),
    receivePhone: z.string().refine((val) => !isNaN(Number(val))),
    confirmationCode: z.string().min(1, { message: "confirmation code is required" }),
})

const WALLET = [
    { "name": "AKL", "rate": 15478.96 },
    { "name": "XAF", "rate": 1 },
    { "name": "USD", "rate": 578.18 },
]

const PAYMENT_METHOD = [
    { "name": "Orange money", "value": "orange", "image": "/payment/orange.png" },
    { "name": "MTN mobile money", "value": "mtn", "image": "/payment/mtn.jpg" },
]


async function getData(): Promise<Withdraw[]> {
    // Fetch data from your API here.
    return [
        {
            id: "728ed52f",
            wallet: "1245 5485 5123 4587",
            amount: 12.00,
            amountReceive: 290000,
            receivePhone: "+237 123 456 789",
            status: "failed",
        },
        {
            id: "728ed52f",
            wallet: "1245 5485 5123 4587",
            amount: 5.00,
            amountReceive: 72500,
            receivePhone: "+237 123 456 789",
            status: "success",
        },
        {
            id: "728ed52f",
            wallet: "1245 5485 5123 4587",
            amount: 350.00,
            amountReceive: 1825500,
            receivePhone: "+237 123 456 789",
            status: "success",
        },
    ]
}

const GetDataTable = () => {
    const [data, setData] = useState<Withdraw[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const result = await getData();
            setData(result);
        };
        fetchData();
    }, []);

    return (
        <DataTable columns={withdrawColumns} data={data} />
    )
}


const Withdrawal = () => {
    const [conversionRate, setConversionRate] = useState(15478.96);
    const [currentSelectedCurrency, setCurrentSelectedCurrency] = useState("AKL");

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            wallet: "AKL",
            amount: "",
            receiveAmount: "",
            receivePhone: "",
            confirmationCode: ""
        }
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
    }

    const amount = form.watch("amount");
    const receiveAmount = form.watch("receiveAmount");

    const lastChanged = useRef<"amount" | "receiveAmount" | null>(null);

    useEffect(() => {
        if (lastChanged.current === "amount") {
            const sendAmountNumber = Number(amount);
            if (!isNaN(sendAmountNumber)) {
                const amount = (sendAmountNumber / conversionRate).toFixed(2);
                form.setValue("receiveAmount", amount, { shouldValidate: false });
            }
        }
    }, [amount])

    useEffect(() => {
        if (lastChanged.current === "receiveAmount") {
            const receiveAmountNumber = Number(receiveAmount);
            if (!isNaN(receiveAmountNumber)) {
                const amount = (receiveAmountNumber * conversionRate).toFixed(2);
                form.setValue("amount", amount, { shouldValidate: false });
            }
        }
    }, [receiveAmount])

    return (
        <div className="tracking-wide space-y-7">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">
                    Withdrawals
                </h2>
                <p className="text-gray-600">
                    Withdraw your AK LUMI and receive XAF instantly via Orange Money or MTN MoMo, wherever you are.
                </p>
            </div>
            <div className="flex items-center justify-end">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant={"outline"} className="flex items-center text-white space-x-2 py-7 bg-gray-800">
                            <Plus className="bg-white text-primary rounded-sm size-8" />
                            <p className="font-semibold">Withdraw Funds</p>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle className="text-center">How much do you want to withdraw?</DialogTitle>
                            <DialogDescription className="text-center">
                                Enter the amount in LUMI to see how much XAF you will receive.
                            </DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                                <FormField
                                    control={form.control}
                                    name="wallet"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className=" text-gray-600">Choose your wallet</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={(value) => {
                                                    field.onChange(value)
                                                    setCurrentSelectedCurrency(value)
                                                    const selectedDevise = WALLET.find(wallet => wallet.name === value)
                                                    if (selectedDevise) {
                                                        setConversionRate(selectedDevise.rate)
                                                        form.setValue("amount", "", { shouldValidate: false })
                                                        form.setValue("receiveAmount", "", { shouldValidate: false })
                                                    }
                                                }}
                                                    value={field.value}
                                                    disabled
                                                >
                                                    <SelectTrigger className="bg-white w-full h-full py-6 capitalize font-semibold">
                                                        <SelectValue placeholder="Select your Currency" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {
                                                            WALLET.map((wallet, index) => {
                                                                return (
                                                                    <SelectItem key={`${wallet.name}-${index}`} value={wallet.name} className="capitalize font-semibold">{wallet.name}</SelectItem>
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
                                    name="receiveAmount"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className=" text-gray-600">Amount</FormLabel>
                                            <FormControl>
                                                <div className="flex items-center gap-x-2 h-14">
                                                    <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder="0.00" {...field} className="h-full font-semibold appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" onChange={(e) => { lastChanged.current = "receiveAmount"; field.onChange(e) }} />
                                                    <p className="w-40 h-full font-bold border rounded-md flex items-center justify-center">{currentSelectedCurrency}</p>
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="amount"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className=" text-gray-600">Recieve amount</FormLabel>
                                            <FormControl>
                                                <div className="flex items-center gap-x-2 h-14">
                                                    <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder="0.00" {...field} className="h-full font-semibold appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" onChange={(e) => { lastChanged.current = "amount"; field.onChange(e) }} />
                                                    <p className="w-40 h-full font-bold border rounded-md flex items-center justify-center">XAF</p>
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="receivePhone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-600">Phone number</FormLabel>
                                            <FormControl>
                                                <div className="flex items-center gap-x-2 h-14">
                                                    <Select>
                                                        <SelectTrigger className="w-[120px] py-8 font-bold rounded-md">
                                                            <SelectValue className="w-full" placeholder="OPT" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {
                                                                PAYMENT_METHOD.map((payment) => (
                                                                    <SelectItem key={payment.name} value={payment.value}>
                                                                        <Image src={payment.image} width={50} height={50} alt={`Payment method: ${payment.name}`} className="object-cover w-full" />
                                                                        <p className="capitalize font-bold text-gray-600">{payment.value}</p>
                                                                    </SelectItem>
                                                                ))
                                                            }
                                                        </SelectContent>
                                                    </Select>
                                                    <Input type="tel" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder="Your Phone number" {...field} className="h-full appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="confirmationCode"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className=" text-gray-600">Confirmation Code</FormLabel>
                                            <FormControl>
                                                <div className="flex items-center gap-x-2 h-14">
                                                    <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder="Enter your confirmation code" {...field} className="h-full appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" onChange={(e) => { lastChanged.current = "amount"; field.onChange(e) }} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                            <FormDescription>No code yet? <button className="text-primary hover:underline cursor-pointer font-semibold">Click here</button> to receive it by email.</FormDescription>
                                        </FormItem>
                                    )}
                                />

                                <Button type="submit" className="w-full py-7 uppercase">Withdraw</Button>
                            </form>
                        </Form>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="container mx-auto">
                <GetDataTable />
            </div>
        </div>
    )
}

export default Withdrawal;
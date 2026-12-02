"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Transaction, transactionColumns } from "@/components/table/columns"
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
    devise: z.string().min(1, { message: "devise is required" }),
    sendAmount: z.string().min(1, { message: "Minimum value: 17000 XAF" }).refine((val) => !isNaN(Number(val))),
    receiveAmount: z.string().refine((val) => !isNaN(Number(val))),
    phone: z.string().refine((val) => !isNaN(Number(val))),
})

const DEVISE = [
    { "name": "AKL", "rate": 15478.96 },
    { "name": "XAF", "rate": 1 },
    { "name": "USD", "rate": 578.18 },
]

const PAYMENT_METHOD = [
    { "name": "Orange money", "value": "orange", "image": "/payment/orange.png" },
    { "name": "MTN mobile money", "value": "mtn", "image": "/payment/mtn.jpg" },
]


async function getData(): Promise<Transaction[]> {
    // Fetch data from your API here.
    return [
        {
            id: "728ed52f",
            amountSend: 260000,
            amountReceive: 12.00,
            wallet: "1245 5485 5123 4587",
            paymentPhone: "+237 123 456 789",
            status: "failed",
        },
        {
            id: "728ed52f",
            amountSend: 600000,
            amountReceive: 24.00,
            wallet: "1245 5485 5123 4587",
            paymentPhone: "+237 123 456 789",
            status: "success",
        },
        {
            id: "728ed52f",
            amountSend: 20000,
            amountReceive: 10,
            wallet: "1245 5485 5123 4587",
            paymentPhone: "+237 123 456 789",
            status: "pending",
        },
    ]
}

const GetDataTable = () => {
    const [data, setData] = useState<Transaction[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const result = await getData();
            setData(result);
        };
        fetchData();
    }, []);

    return (
        <DataTable columns={transactionColumns} data={data} />
    )
}


const Recharge = () => {
    const [conversionRate, setConversionRate] = useState(15478.96);
    const [currentSelectedCurrency, setCurrentSelectedCurrency] = useState("AKL");

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            devise: "AKL",
            sendAmount: "",
            receiveAmount: "",
            phone: ""
        }
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
    }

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
        <div className="tracking-wide space-y-7">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">
                    Your recharge
                </h2>
                <p className="text-gray-600">
                    Use your XAF via Orange Money or MTN MoMo to get AK LUMI instantly, wherever you are.
                </p>
            </div>
            <div className="flex items-center justify-end">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant={"outline"} className="flex items-center text-white space-x-2 py-7 bg-gray-800">
                            <Plus className="bg-white text-primary rounded-sm size-8" />
                            <p className="font-semibold">Recharge funds</p>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle className="text-center">How much do you want to recharge?</DialogTitle>
                            <DialogDescription className="text-center">
                                Enter the amount in XAF to see how much LUMI you will receive.
                            </DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                                <FormField
                                    control={form.control}
                                    name="devise"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className=" text-gray-600">Choose your wallet</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={(value) => {
                                                    field.onChange(value)
                                                    setCurrentSelectedCurrency(value)
                                                    const selectedDevise = DEVISE.find(devise => devise.name === value)
                                                    if (selectedDevise) {
                                                        setConversionRate(selectedDevise.rate)
                                                        form.setValue("sendAmount", "", { shouldValidate: false })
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
                                                            DEVISE.map((devise, index) => {
                                                                return (
                                                                    <SelectItem key={`${devise.name}-${index}`} value={devise.name} className="capitalize font-semibold">{devise.name}</SelectItem>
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
                                    name="sendAmount"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className=" text-gray-600">Amount to send</FormLabel>
                                            <FormControl>
                                                <div className="flex items-center gap-x-2 h-14">
                                                    <Input type="number" onWheel={(e) => (e.target as HTMLInputElement).blur()} placeholder="0.00" {...field} className="h-full font-semibold appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" onChange={(e) => { lastChanged.current = "sendAmount"; field.onChange(e) }} />
                                                    <p className="w-40 h-full font-bold border rounded-md flex items-center justify-center">XAF</p>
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
                                            <FormLabel className=" text-gray-600">Amount to receive</FormLabel>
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
                                    name="phone"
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

                                <Button type="submit" className="w-full py-7 uppercase">Recharge</Button>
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

export default Recharge;
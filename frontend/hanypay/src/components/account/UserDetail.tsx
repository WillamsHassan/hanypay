"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"


import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button";

const formSchema = z.object({
    firstName: z.string().min(1, { message: "firstName is required" }),
    lastName: z.string().min(1, { message: "lastName is required" }),
    email: z.string().min(1, { message: "email is required" }).email({ message: "email is invalid" }),
    phone: z.string().min(1, { message: "phone is required" }),
    country: z.string().min(1, { message: "country is required" }),
    address: z.string().min(1, { message: "address is required" }),
    city: z.string().min(1, { message: "city is required" })
})


const UserDetail = () => {

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            country: "",
            address: "",
            city: ""
        }
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
    }

    return (
        <div className="tracking-wide space-y-7">
            <div>
                <h2 className="text-2xl font-bold">
                    Edit your profile
                </h2>
                <p className="text-gray-600">
                    Make changes to your account here. Click save when you&aposre done.
                </p>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">First Name</FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder="First Name" {...field} className="py-5" />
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
                                <FormLabel className="">Last Name</FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder="Last Name" {...field} className="py-5" />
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
                                <FormLabel className="">Email</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder="hanypaycameroun@gmail.com" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        disabled
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">Phone</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="612 345 328" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        disabled
                    />
                    <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">Country</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="Cameroon" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        disabled
                    />
                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">Address</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="Address" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">City</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="City" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button type="submit" className="w-full py-5 uppercase">Save change</Button>
                </form>
            </Form>
        </div>
    )
}

export default UserDetail;

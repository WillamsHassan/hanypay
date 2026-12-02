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
    currentPassword: z.string().min(1, { message: "currentPassword is required" }),
    newPassword: z.string().min(1, { message: "newPassword is required" }),
    confirmNewPassword: z.string().min(1, { message: "confirmPassword is required" }),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "confirmPassword is not match",
    path: ["confirmNewPassword"],
});


const ChangePassword = () => {

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmNewPassword: "",
        }
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
    }

    return (
        <div className="tracking-wide space-y-7">
            <div>
                <h2 className="text-2xl font-bold">
                    Edit your password
                </h2>
                <p className="text-gray-600">
                    Change your password here. After saving, you&aposll be logged out.
                </p>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="currentPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">Current Password</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="Current password" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="newPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">New Password</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="New password" {...field} className="py-5" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="confirmNewPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="">Confirm New Password</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="New password" {...field} className="py-5" />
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

export default ChangePassword;

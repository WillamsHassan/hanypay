'use client';

import * as React from "react";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils"
import intlTelInput from "intl-tel-input";
import 'intl-tel-input/build/css/intlTelInput.css';

const PhoneInput = ({ className, ...props }: React.ComponentProps<"input">) => {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (inputRef.current) {
            intlTelInput(inputRef.current, {
                initialCountry: 'auto',
                geoIpLookup: async (callback) => {
                    try {
                        const res = await fetch('https://ipapi.co/json');
                        const data = await res.json();
                        callback(data.country_code);
                    } catch {
                        callback('us');
                    }
                },
                //@ts-expect-error: utilsScript is not recognised by typeScript
                utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@17/build/js/utils.js',
            });
        }
    }, []);
    return (
        <input
            type='tel'
            data-slot="input"
            ref={inputRef}
            className={cn(
                "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                className
            )}
            {...props}
        />
    )
}
export default PhoneInput
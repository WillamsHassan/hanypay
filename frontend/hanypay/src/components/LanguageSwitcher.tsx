'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import Image from 'next/image';

export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();

    const switchLocale = (newLocale: string) => {
        const segments = pathname.split('/');
        segments[1] = newLocale;

        const newPath = segments.join('/');
        router.replace(newPath);
    };

    return (
        <div className="flex items-center justify-center gap-4 h-5 w-20">
            <button
                onClick={() => switchLocale('en')}
                disabled={locale === 'en'}
                className=" w-full h-full cursor-pointer"
            >
                <Image src="/flags/english.png" width={30} height={30} alt="Français" className="w-full h-full object-cover" />
            </button>
            <button
                onClick={() => switchLocale('fr')}
                disabled={locale === 'fr'}
                className=" w-full h-full cursor-pointer"
            >
                <Image src="/flags/france.png" width={30} height={30} alt="Français" className="w-full h-full object-cover" />
            </button>

        </div>
    );
}

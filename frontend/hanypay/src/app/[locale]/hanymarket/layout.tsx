import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { ChevronDown, Heart, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";


const Categories = [
    { "name": "all categories", "value": "all" },
    { "name": "promotion", "value": "promotion" },
    { "name": "electronics", "value": "electronics" },
    { "name": "fashion", "value": "fashion" },
    { "name": "home & kitchen", "value": "kitchen" },
    { "name": "beauty", "value": "beauty" },
    { "name": "groceries & food", "value": "food" },
    { "name": "automotive", "value": "automotive" },
]

export default function HanymarketLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="pt-30 space-y-15">
            <Header>
                <div className="flex items-center justify-center pb-4 gap-2">
                    <Input type="search" className="w-lg" placeholder="Search" />
                    <Button className="">
                        <Search className=" text-white" />
                    </Button>
                </div>
            </Header>
            <MaxWidthWrapper>
                <div className="flex items-center justify-between pt-4">
                    <nav className="items-center gap-x-7 hidden lg:flex">
                        {
                            Categories.map((categorie) => (
                                <Link href={categorie.value} key={categorie.name} className="capitalize font-semibold">
                                    <div>{categorie.name}</div>
                                </Link>
                            ))
                        }
                    </nav>
                    <nav className="w-40 lg:hidden bg-white">
                        <DropdownMenu>
                            <DropdownMenuTrigger className="flex items-center gap-x-2 py-5 px-3 text-sm font-semibold uppercase text-gray-600 rounded-md">
                                <span>All categories</span>
                                <ChevronDown className="w-5 h-5" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-white p-4 rounded-md">
                                <DropdownMenuLabel>Categories</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {
                                    Categories.map((categorie) => (
                                        <DropdownMenuItem key={categorie.name} className="py-2 px-4 hover:bg-gray-100">
                                            <Link href={categorie.value} className="capitalize font-semibold">
                                                <div>{categorie.name}</div>
                                            </Link>
                                        </DropdownMenuItem>
                                    ))
                                }
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </nav>
                    <div className="flex items-center gap-x-3">
                        <Button variant={"outline"}><ShoppingCart /></Button>
                        <Button variant={"outline"}><Heart /></Button>

                    </div>
                </div>
            </MaxWidthWrapper>
            {children}
            <Footer />
        </div>
    );
}

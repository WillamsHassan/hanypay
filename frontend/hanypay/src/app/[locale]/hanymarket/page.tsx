"use client"
import { Category, Product } from "@/app/type/hanymarket";
import { ProductCard } from "@/components/hanymarket";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";


const Categories: Category[] = [
    { "name": "electronics", "productCount": 15000, "img": "/hanymarket/categories/c1.jpg" },
    { "name": "fashion", "productCount": 200, "img": "/hanymarket/categories/c2.jpg" },
    { "name": "home & kitchen", "productCount": 1500, "img": "/hanymarket/categories/c3.jpg" },
    { "name": "beauty", "productCount": 1450, "img": "/hanymarket/categories/c4.jpg" },
    { "name": "groceries & food", "productCount": 2900, "img": "/hanymarket/categories/c5.jpg" },
    { "name": "automotive", "productCount": 850, "img": "/hanymarket/categories/c6.jpg" },
]



const products: Product[] = [
    { "id": "1", "title": "Motorbike", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 154, "category": { "name": "automotive" }, "rateCount": 20, "images": {"img": "/hanymarket/products/p1.jpg"} },
    { "id": "2", "title": "Women's wig", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 15.1, "category": {"name": "beauty"}, "rateCount": 14, "images": {"img": "/hanymarket/products/p2.jpg"} },
    { "id": "3", "title": "Iphone 16, 16p, 16pm...", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 199.0, "category": {"name": "electronics"}, "rateCount": 60, "images": {"img": "/hanymarket/products/p3.jpg"} },
    { "id": "4", "title": "Audi Q7", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 1200, "category": {"name": "automotive"}, "rateCount": 455, "images": {"img": "/hanymarket/products/p4.jpg"} },
    { "id": "5", "title": "Complete kitchen equipment", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 862, "category": {"name": "home & kitchen"}, "rateCount": 314, "images": {"img": "/hanymarket/products/p5.jpg"} },
    { "id": "6", "title": "Strawberries", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 9.99, "category": {"name": "groceries & food"}, "rateCount": 3600, "images": {"img": "/hanymarket/products/p6.jpg"} },
    { "id": "7", "title": "motorbike", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 94, "category": {"name": "automotive"}, "rateCount": 132, "images": {"img": "/hanymarket/products/p7.jpg"} },
    { "id": "8", "title": "women's perfume set", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 5.55, "category": {"name": "beauty"}, "rateCount": 95, "images": {"img": "/hanymarket/products/p8.jpg"} },
]

export default function Hanymarket() {

    return (
        <div>
            <MaxWidthWrapper className='space-y-12'>
                <section className='rounded-lg flex flex-col lg:flex-row lg:gap-10 gap-5'>
                    <div className='bg-gray-400 flex-1/2 rounded-lg'>
                        <Image width={600} height={600} src="/hanymarket/1.jpg" alt="Hanymarket banner 1" className="w-full h-full rounded-lg object-cover" />
                    </div>
                    <div className='flex-1/2 flex flex-col lg:gap-10 gap-5'>
                        <div className='bg-gray-400 flex-1/2 rounded-lg'>
                            <Image width={300} height={300} src="/hanymarket/2.jpg" alt="Hanymarket banner 2" className="rounded-lg object-cover w-full h-full" />
                        </div>
                        <div className='flex-1/2 flex lg:gap-10 gap-5'>
                            <div className='bg-gray-400 flex-1/2 rounded-lg'>
                                <Image width={300} height={300} src="/hanymarket/3.jpg" alt="Hanymarket banner 3" className="rounded-lg object-cover w-full h-full" />
                            </div>
                            <div className='bg-gray-400 flex-1/2 rounded-lg'>
                                <Image width={300} height={300} src="/hanymarket/4.jpg" alt="Hanymarket banner 4" className=" rounded-lg object-cover w-full h-full" />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="tracking-wide space-y-4">
                    <h2 className="text-2xl font-semibold">
                        Popular categories
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ">
                        {
                            Categories.map((categorie) => (
                                <Link href={categorie.name} key={categorie.name} className={cn(buttonVariants({
                                    variant: "outline"
                                }), "block border-none h-full")}>
                                    <div className="bg-gray-400 h-[150px] rounded-md">
                                        <Image 
                                            width={300} 
                                            height={300} 
                                            src={categorie.img || '/placeholder.jpg'} 
                                            alt={`${categorie.name} category image`} 
                                            className="rounded-lg object-cover w-full h-full" 
                                        />
                                    </div>
                                    <div>
                                        <h3 className="capitalize text-center text-lg">{categorie.name}</h3>
                                        <p className="text-gray-400 text-center">{categorie.productCount} products</p>
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                </section>
                <section className="tracking-wide space-y-4">
                    <h2 className="text-2xl font-semibold">
                        The best products
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {
                            products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        }
                    </div>
                </section>
            </MaxWidthWrapper>
        </div>
    );
}
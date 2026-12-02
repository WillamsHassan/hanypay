import { Heart, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import Link from "next/link"
import { Product } from "@/app/type/hanymarket"
import Image from "next/image"


export const ProductCard = (
    { product }: {
        product: Product
    }
) => {
    return (
        <Card className="tracking-wide">
            <CardContent className="space-y-5">
                <Link href="/hanymarket/product">
                    <div className="bg-gray-400 h-[200px] w-full rounded-xl relative">
                        <Image 
                            width={600} 
                            height={600} 
                            src={product.images.img} 
                            alt={`${product.title} product image`} 
                            className="w-full h-full rounded-lg object-cover" 
                        />
                        <Link 
                            href={`/hanymarket/category/${product.category.name}`} 
                            className="absolute top-2 right-2 p-1 rounded-md bg-primary text-white"
                        >
                            {product.category.name}
                        </Link>
                    </div>
                </Link>
                <CardTitle className="text-center mt-3">{product.title}</CardTitle>
                <CardDescription className="text-justify">{product.description}</CardDescription>
                <div className="flex items-center justify-between">
                    <div className="font-bold text-lg md:text-2xl">AKL {product.price}</div>
                    <div className="flex items-center">
                        {[...Array(5)].map((_, index) => (
                            <Star
                                key={index}
                                className="h-3 w-3 md:h-4 md:w-4 fill-primary text-primary"
                            />
                        ))}
                        <span className="text-sm text-gray-400">({product.rateCount})</span>
                    </div>
                </div>
                <div className="flex items-center gap-x-4">
                    <Button className="flex-2/3">Add To Cart</Button>
                    <Button variant="outline" className="h-1/3" ><Heart className="fill-primary text-primary" /></Button>
                </div>
            </CardContent>
        </Card>
    )
}
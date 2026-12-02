import { Product as P } from "@/app/type/hanymarket";
import { ProductCard } from "@/components/hanymarket";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const products: P[] = [
    { "id": "1", "title": "Motorbike", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 154, "category": {"name": "automotive"}, "rateCount": 20, "images": {"img": "/hanymarket/products/p1.jpg"} },
    { "id": "2", "title": "Women's wig", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 15.1, "category": {"name": "beauty"}, "rateCount": 14, "images": {"img": "/hanymarket/products/p2.jpg"} },
    { "id": "3", "title": "Iphone 16, 16p, 16pm...", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 199.0, "category": {"name": "electronics"}, "rateCount": 60, "images": {"img": "/hanymarket/products/p3.jpg"} },
    { "id": "4", "title": "Audi Q7", "description": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis pariatur...", "price": 1200, "category": {"name": "automotive"}, "rateCount": 455, "images": {"img": "/hanymarket/products/p4.jpg"} },
]

const Product = () => {
    return (
        <div>
            <MaxWidthWrapper className="space-y-12 tracking-wide">
                <div className="space-y-4 lg:flex lg:gap-x-10 w-full">
                    <section className="space-y-4 lg:w-1/2">
                        <div className="bg-gray-400 h-80 rounded-2xl">
                            1
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <div className="bg-gray-400 w-full h-36 rounded-2xl">1</div>
                            <div className="bg-gray-400 w-full h-36 rounded-2xl">2</div>
                            <div className="bg-gray-400 w-full h-36 rounded-2xl">3</div>
                            <div className="bg-gray-400 w-full h-36 rounded-2xl">4</div>
                        </div>
                    </section>
                    <section className="space-y-10 lg:w-1/2">
                        <h1 className="font-black text-2xl lg:text-4xl">Iphone 16 pro max 500go</h1>
                        <p className="font-semibold text-3xl lg:font-black lg:text-5xl text-primary">AKL 26.34</p>
                        <p className="text-gray-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod est quidem quasi modi, magni repellendus, quo quos tempore qui eaque amet voluptas odit ipsam...</p>
                        <div className="flex items-center gap-x-4">
                            <Button className="flex-2/3 py-6">Add To Cart</Button>
                            <Button variant="outline" className="py-6 w-16" ><Heart className="fill-primary text-primary" /></Button>
                        </div>
                    </section>
                </div>
                <section className="space-y-4">
                    <Tabs defaultValue="description" className="w-full space-y-4">
                        <div className="flex justify-center">
                            <TabsList className="bg-slate-100 py-5">
                                <TabsTrigger value="description" className="lg:min-w-[200px] py-5">Description</TabsTrigger>
                                <TabsTrigger value="review" className="lg:min-w-[200px] py-5">Review</TabsTrigger>
                            </TabsList>
                        </div>
                        <TabsContent value="description" className=" py-10 px-5 rounded-2xl bg-white shadow-md text-justify">
                            <div>
                                Description
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum eos exercitationem, assumenda qui optio, voluptatem harum laboriosam sint rerum, beatae reprehenderit dolore facere aliquid id cupiditate libero ullam quia sequi.</p>
                            </div>
                        </TabsContent>
                        <TabsContent value="review">
                            Review
                        </TabsContent>
                    </Tabs>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">
                        Similar product
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {
                            products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        }
                    </div>
                </section>
            </MaxWidthWrapper>
        </div>
    )
}

export default Product;
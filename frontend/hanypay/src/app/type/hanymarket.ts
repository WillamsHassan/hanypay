
export interface Category {
    id?: string;
    slug?: string;
    name: string;
    description?: string;
    img?: string;
    productCount?: number;
}


export interface SubCategory {
    id?: string;
    slug?: string;
    name: string;
    description?: string;
    img?: string;
    productCount: number;
}


export interface ProductPhoto {
    img: string;
}


export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    category: Category;
    subCategory?: SubCategory;
    rateCount: number;
    images: ProductPhoto;
}
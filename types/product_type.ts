export type IProduct = {
    id: number;
    title: string;
    slug: string;
    ratting: number;
    price: number;
    discount_price: number;
    short_description: string;
    main_image: string;
    product_type: "regular" | "trendy_kids";
    image_gallaries?: string[];
};
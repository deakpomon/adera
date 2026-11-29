export type CartItem = {
    cartItemId: string;
    productId: string;
    name: string;
    slug: string;
    price: string;
    quantity: number;
    unit: "in" | "cm";
    measurements: Record<string, string>;
    specialRequests: string;
};
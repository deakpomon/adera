"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";

import type { CartItem } from "@/types/cart";

type CartContextType = {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    updateCartItem: (updatedItem: CartItem) => void;
    removeFromCart: (cartItemId: string) => void;
    cartCount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const savedCart = localStorage.getItem("adera-cart");

            if (savedCart) {
                setCart(JSON.parse(savedCart));
            }
        } catch (error) {
            console.error("Could not load cart:", error);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    useEffect(() => {
        if (!isLoaded) return;

        localStorage.setItem("adera-cart", JSON.stringify(cart));
    }, [cart, isLoaded]);

    function addToCart(item: CartItem) {
        setCart((currentCart) => [...currentCart, item]);
    }

    function removeFromCart(cartItemId: string) {
        setCart((currentCart) =>
            currentCart.filter((item) => item.cartItemId !== cartItemId)
        );
    }

    function updateCartItem(updatedItem: CartItem) {
        setCart((currentCart) =>
            currentCart.map((item) =>
                item.cartItemId === updatedItem.cartItemId
                    ? updatedItem
                    : item
            )
        );
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateCartItem,
                removeFromCart,
                cartCount
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be inside CartProvider");
    }

    return context;
}


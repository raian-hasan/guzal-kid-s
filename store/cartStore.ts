
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ICartProduct = {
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

type ICartItem = {
    product: ICartProduct;
    quantity: number;
};

type ICartStore = {
    items: ICartItem[];
    favorites: ICartProduct[];

    addToCart: (product: ICartProduct, quantity?: number) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;

    // Favorite Actions
    toggleFavorite: (product: ICartProduct) => void;
    removeFromFavorite: (id: number) => void;
    isFavorite: (id: number) => boolean;

    getTotalQuantity: () => number;
    getTotalPrice: () => number;
};

export const useCartStore = create<ICartStore>()(
    persist(
        (set, get) => ({
            items: [],
            favorites: [],

            // Add To Cart
            addToCart: (product, quantity = 1) => {
                set((state) => {
                    const existingProduct = state.items.find(
                        (item) => item.product.id === product.id
                    );

                    if (existingProduct) {
                        return {
                            items: state.items.map((item) =>
                                item.product.id === product.id
                                    ? {
                                        ...item,
                                        quantity: item.quantity + quantity,
                                    }
                                    : item
                            ),
                        };
                    }

                    return {
                        items: [
                            ...state.items,
                            {
                                product,
                                quantity,
                            },
                        ],
                    };
                });
            },

            // Remove Product
            removeFromCart: (id) => {
                set((state) => ({
                    items: state.items.filter(
                        (item) => item.product.id !== id
                    ),
                }));
            },

            // Update Quantity
            updateQuantity: (id, quantity) => {
                if (quantity < 1) return;

                set((state) => ({
                    items: state.items.map((item) =>
                        item.product.id === id
                            ? { ...item, quantity }
                            : item
                    ),
                }));
            },

            // Clear Cart After Successful Order
            clearCart: () => {
                set({ items: [] });
            },

            // Toggle Favorite
            toggleFavorite: (product) => {
                set((state) => {
                    const isAlreadyFavorite = state.favorites.some(
                        (item) => item.id === product.id
                    );

                    if (isAlreadyFavorite) {
                        return {
                            favorites: state.favorites.filter(
                                (item) => item.id !== product.id
                            ),
                        };
                    }

                    return {
                        favorites: [...state.favorites, product],
                    };
                });
            },

            // Remove From Favorite
            removeFromFavorite: (id) => {
                set((state) => ({
                    favorites: state.favorites.filter(
                        (item) => item.id !== id
                    ),
                }));
            },

            // Check Favorite
            isFavorite: (id) => {
                return get().favorites.some((item) => item.id === id);
            },

            // Total Quantity
            getTotalQuantity: () => {
                return get().items.reduce(
                    (total, item) => total + item.quantity,
                    0
                );
            },

            // Total Price
            getTotalPrice: () => {
                return get().items.reduce(
                    (total, item) =>
                        total +
                        (item.product.discount_price || item.product.price) *
                        item.quantity,
                    0
                );
            },
        }),

        {
            name: "guzal-kids-cart",
            storage: createJSONStorage(() => localStorage),
        }
    )
);

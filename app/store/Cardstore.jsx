
'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const useCartStore = create(
    persist(
        (set, get) => ({
            items: [],

            addToCart: (product, size = null, color = null) => {
                const key = `${product.slug}-${size || 'default'}-${color?.id || color?.name || 'default'}`

                set(state => {
                    const existing = state.items.find(item => item.key === key)

                    if (existing) {
                        return {
                            items: state.items.map(item =>
                                item.key === key
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            )
                        }
                    }

                    return {
                        items: [
                            ...state.items,
                            {
                                key,
                                product,
                                size,
                                color,
                                quantity: 1
                            }
                        ]
                    }
                })
            },

            removeFromCart: key => {
                set(state => ({
                    items: state.items.filter(item => item.key !== key)
                }))
            },

            increaseQuantity: key => {
                set(state => ({
                    items: state.items.map(item =>
                        item.key === key
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                }))
            },

            decreaseQuantity: key => {
                set(state => ({
                    items: state.items
                        .map(item =>
                            item.key === key
                                ? { ...item, quantity: item.quantity - 1 }
                                : item
                        )
                        .filter(item => item.quantity > 0)
                }))
            },

            clearCart: () => set({ items: [] }),

            getTotalItems: () =>
                get().items.reduce((total, item) => total + item.quantity, 0),

            getTotalPrice: () =>
                get().items.reduce(
                    (total, item) => total + Number(item.product.price || 0) * item.quantity,
                    0
                )
        }),
        {
            name: 'nike-cart',
            storage: createJSONStorage(() => localStorage),
            skipHydration: true
        }
    )
)

export default useCartStore


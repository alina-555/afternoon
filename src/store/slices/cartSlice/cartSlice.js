import { createSlice } from "@reduxjs/toolkit"
import { addToCart, getCart, putCart, removeCart } from "./cartApi"

const initialCart = {
    items: [],
    error: null,
    loading: false,
    totalQuantity: 0,
    totalPrice: 0,
    isOpen: false
}

const cartSlice = createSlice({
    name: 'cart',
    initialState: initialCart,
    reducers: {
        clearCart: (state) => {
            state.items = []
            state.totalQuantity = 0
            state.totalPrice = 0
        },
        openCart: (state) => {
            state.isOpen = true
        },
        closeCart: (state) => {
            state.isOpen = false
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCart.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getCart.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
                state.totalQuantity = action.payload.reduce((acc, i) => acc + i.count, 0)
                state.totalPrice = action.payload.reduce((acc, i) => acc + (i.price * i.count), 0)
            })
            .addCase(getCart.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addToCart.fulfilled, (state, action) => {
                const newItem = action.payload
                const existingItem = state.items.find((i) => i.id === newItem.id)
                if (existingItem) {
                    existingItem.count += newItem.count
                } else {
                    state.items.push(newItem)
                }
                state.totalQuantity = state.items.reduce((acc, i) => acc + i.count, 0)
                state.totalPrice = state.items.reduce((acc, i) => acc + i.price * i.count, 0)
                state.isOpen = true
            })

            .addCase(removeCart.fulfilled, (state, action) => {
                state.items = state.items.filter((i) => i.id !== action.payload)
                state.totalQuantity = state.items.reduce((acc, i) => acc + i.count, 0)
                state.totalPrice = state.items.reduce((acc, i) => acc + i.price * i.count, 0)
            })

            .addCase(putCart.pending, (state) => {
                state.loading = true
            })
            .addCase(putCart.fulfilled, (state, action) => {
                state.loading = false
                state.items = state.items.map(el => el.id === action.payload.id ? action.payload : el)
            })
            .addCase(putCart.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    }
})

export const { clearCart, openCart, closeCart } = cartSlice.actions
export const cartSelector = (state) => state.cart;
export default cartSlice.reducer

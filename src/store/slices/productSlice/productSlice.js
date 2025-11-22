import { createSlice } from "@reduxjs/toolkit"
import { addProduct, getProductById, getProducts } from "./productApi"


const initialProducts = {
    data: [],
    loading: false,
    error: null,
    oneProduct: null,
    originalData: [],
}

const productSlice = createSlice({
    name: 'products',
    initialState: initialProducts,
    reducers: {
        sortProductsAZ: (state) => {
            state.data = [...state.data].sort((a, b) =>
                (a?.name || "").localeCompare(b?.name || "")
            )
        },
        sortProductsZA: (state) => {
            state.data = [...state.data].sort((a, b) =>
                (b?.name || "").localeCompare(a?.name || "")
            )
        },
        sortPriceLowHigh: (state) => {
            state.data = [...state.data].sort((a, b) =>
                (a?.price || 0) - (b?.price || 0)
            )
        },
        sortPriceHighLow: (state) => {
            state.data = [...state.data].sort((a, b) =>
                (b?.price || 0) - (a?.price || 0)
            )
        },
        sortReset: (state) => {
            state.data = [...state.originalData]
        },
        filterByColor: (state, { payload }) => {
            state.data = state.originalData.filter((el) => {
                const colorKey = `color_${payload.lang}`
                const colorArr = el[colorKey]
        
                return colorArr?.some(c => c.hex === payload.hex)
            })
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getProducts.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
                state.originalData = action.payload
            })
            .addCase(getProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(getProductById.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getProductById.fulfilled, (state, action) => {
                state.loading = false
                state.oneProduct = action.payload
            })
            .addCase(getProductById.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addProduct.pending, (state)=>{
                state.loading = true
                state.error = null
            })

            .addCase(addProduct.fulfilled, (state, action) => {
                state.loading = false 
                state.data = [...state.data, action.payload]

            })

            .addCase(addProduct.rejected, (state,action) => {
                state.loading= false
                state.error = action.payload
            })
    }
})

export const productsSelector = (state) => state.products
export const productsLoading = (state) => state.products.loading
export const productError = (state) => state.products.error
export const oneProductSelector = (state) => state.products.oneProduct

export const {sortProductsAZ, sortProductsZA, sortPriceHighLow, sortPriceLowHigh, sortReset, filterByColor} = productSlice.actions

export default productSlice.reducer
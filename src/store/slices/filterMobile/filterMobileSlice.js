import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    isOpen: false
}

const filterMobileSlice = createSlice({
    name: "filterMobile",
    initialState,
    reducers: {
        openFilterMobile: (state) => {
            state.isOpen = true
        },
        closeFilterMobile: (state) => {
            state.isOpen = false
        }
    }
})

export const {openFilterMobile, closeFilterMobile} = filterMobileSlice.actions
export const isOpenFilterMobileSelector = (state) => state.filterMobile.isOpen
export default filterMobileSlice.reducer
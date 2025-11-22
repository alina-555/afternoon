import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    isOpen: false
}

const burgerMenuSlice = createSlice({
    name: 'burgerMenu',
    initialState,
    reducers: {
        openBurgerMenu: (state)=>{
            state.isOpen = true
        },
        closeBurgerMenu: (state)=>{
            state.isOpen = false
        }
    },
    
})


export const {openBurgerMenu, closeBurgerMenu} = burgerMenuSlice.actions
export const isOpenBurgerMenuSelector = (state) => state.burgerMenu.isOpen
export default burgerMenuSlice.reducer

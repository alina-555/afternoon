import { configureStore } from "@reduxjs/toolkit";
import burgerMenuReducer from './slices/burgerMenuSlice/burgerMenuSlice'
import afternoonModalReducer from './slices/afternoonModalSlice/afternoonModalSlice'
import productReducer  from "./slices/productSlice/productSlice";
import cartReducer from './slices/cartSlice/cartSlice'
import filterMobileReducer from './slices/filterMobile/filterMobileSlice'
import storiesReducer from "./slices/storiesSlice/storiesSlice"
import loginReducer from "./slices/loginSlice/loginSlice"

export const store = configureStore({
    reducer: {
        burgerMenu: burgerMenuReducer,
        afternoonModal: afternoonModalReducer,
        products: productReducer,
        cart: cartReducer,
        filterMobile: filterMobileReducer,
        stories: storiesReducer,
        login: loginReducer
    }
})
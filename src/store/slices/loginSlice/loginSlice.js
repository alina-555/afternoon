import { createSlice } from "@reduxjs/toolkit"
import { getAdmin } from "./loginApi"


const initialLogin = {
    admin: null,
    loading: false,
    error: null,
    isAuth: false
}

const loginSlice = createSlice({
    name: 'login',
    initialState: initialLogin,
    reducers: {
        setIsAuth: (state,action) => {
            state.isAuth = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAdmin.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getAdmin.fulfilled, (state, action) => {
                state.loading = false
                state.admin = action.payload
            })
            .addCase(getAdmin.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

    }
})

export const adminSelector = (state) => state.login.admin
export const isAuthSelector = (state) => state.login.isAuth
export const {setIsAuth} = loginSlice.actions

export default loginSlice.reducer
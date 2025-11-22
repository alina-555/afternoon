import { createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../../api/instance";

export const getProducts = createAsyncThunk(
    'products/getProducts',
    async (_, {rejectWithValue}) => {
        try {
            const response = await instance.get('/products')
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const getProductById = createAsyncThunk(
    'products/getProductById',
    async (id, {rejectWithValue}) =>{
        try {
            const response = await instance.get(`/products/${id}`)
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const addProduct = createAsyncThunk(
    'product/addProduct',
    async(body, {rejectWithValue}) => {
        try {
            const response = await instance.post("/products",body)
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)
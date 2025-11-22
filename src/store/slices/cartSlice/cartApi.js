import { createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../../api/instance";

export const getCart = createAsyncThunk(
    'cart/getCart',
    async (_,{rejectWithValue}) => {
        try {
            const response = await instance.get('/cart')
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const addToCart = createAsyncThunk(
    'cart/addToCart',
    async (item, {rejectWithValue}) => {
        try {
            const response = await instance.post('/cart',item)
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const putCart = createAsyncThunk(
    'cart/putCart',
    async (item, {rejectWithValue})=>{
        try{
            const response = await instance.put(`/cart/${item.id}`,item)
            return response.data
        }catch(error){
            return rejectWithValue(error.message)
        }
    }
)

export const removeCart = createAsyncThunk(
    'cart/removeCart',
    async (id, {rejectWithValue})=>{
        try {
            await instance.delete(`/cart/${id}`)
            return id
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

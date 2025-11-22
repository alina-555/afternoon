import { createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../../api/instance";

export const getAdmin = createAsyncThunk(
    'admin/getAdmin',
    async (_, {rejectWithValue}) => {
        try {
            const response = await instance.get('/admin')
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)
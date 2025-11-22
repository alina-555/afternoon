import { createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../../api/instance";

export const getStories = createAsyncThunk(
    'stories/getStories',
    async (_,{rejectWithValue})=>{
        try {
            const response = await instance.get('/stories')
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const getStoriesById = createAsyncThunk(
    'stories/getStoriesById',
    async(id, {rejectWithValue}) =>{
        try {
            const response = await instance.get(`/stories/${id}`)
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const viewStory = createAsyncThunk(
    'view/viewStory',
    async(body,{rejectWithValue})=>{
        try {
            const response = await instance.put(`/stories/${body.id}`, body)
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const addStory = createAsyncThunk(
    'story/addStory',
    async(body, {rejectWithValue}) => {
        try {
            const response = await instance.post("/stories",body)
            return response.data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)
import { createSlice } from "@reduxjs/toolkit"
import { addStory, getStories, getStoriesById, viewStory } from "./storiesApi"

const initialStories = {
    stories: [],
    loading: false,
    error: null,
    oneStory: null,
}

const storiesSlice = createSlice({
    name: 'stories',
    initialState: initialStories,
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getStories.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getStories.fulfilled, (state, action) => {
                state.loading = false
                state.stories = action.payload

            })
            .addCase(getStories.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(getStoriesById.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getStoriesById.fulfilled, (state, action) => {
                state.loading = false
                state.oneStory = action.payload

            })
            .addCase(getStoriesById.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(viewStory.pending, (state) => {
                state.loading = true
            })
            .addCase(viewStory.fulfilled, (state, action) => {
                state.loading = false
                state.stories = state.stories.map(el => el.id === action.payload.id ? action.payload : el)
            })
            .addCase(viewStory.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addStory.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(addStory.fulfilled, (state, action) => {
                state.loading = false
                state.stories = [...state.stories, action.payload]

            })

            .addCase(addStory.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    }
})

export const storiesSelector = (state) => state.stories
export const storiesLoading = (state) => state.stories.loading
export const storiesError = (state) => state.stories.error
export const oneStorySelector = (state) => state.stories.oneStory

export default storiesSlice.reducer
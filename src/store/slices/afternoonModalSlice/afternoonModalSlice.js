import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    isOpen: false,
    activeItem: null
}

const afternoonModalSlice = createSlice({
    name: 'afternoonModal',
    initialState,
    reducers: {
        openAfternoonModal: (state)=>{
            state.isOpen = true
        },
        closeAfternoonModal: (state)=>{
            state.isOpen = false
        },
        changeItem: (state,action) =>{
            state.activeItem = action.payload
        }
    },
    
})
export const {openAfternoonModal, closeAfternoonModal, changeItem} = afternoonModalSlice.actions
export const isOpenAfternoonModalSelector = (state) => state.afternoonModal.isOpen
export const afternoonModalItemSelector = (state) => state.afternoonModal.activeItem
export default afternoonModalSlice.reducer
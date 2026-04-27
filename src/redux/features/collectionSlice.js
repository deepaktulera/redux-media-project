import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from 'react-toastify';

const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || []
}

const collectionSlice = createSlice({
    name: 'collection',
    initialState,
    reducers: {
        addCollection: (state, actions) => {
            const alreadyExists = state.items.find(item => item.id == actions.payload.id)
            if (!alreadyExists) {
                state.items.push(actions.payload)
                localStorage.setItem('collection', JSON.stringify(state.items))
            }
        },
        removeCollection: (state, action) => {
            state.items = state.items.filter(item => item.id != action.payload)
            localStorage.setItem('collection', JSON.stringify(state.items))
        },
        clearCollection: (state, actions) => {
            localStorage.removeItem('collection')
        },
        addToast: () => {
            toast.success('🦄 Wow Added!', {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: false,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Zoom,
            });
        },
        removeToast: () => {
            toast.error('🦄 Wow Removed!', {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Zoom,
            });
        }
    }
})


export const { addCollection, removeCollection, clearCollection, addToast, removeToast } = collectionSlice.actions

export default collectionSlice.reducer
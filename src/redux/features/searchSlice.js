import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "serch",
    initialState: {
        query: '',
        activeTab: 'photos',
        results: [],
        next: 1,
        loading: false,
        error: null
    },
    reducers: {
        setQuery: (state, actions) => {
            state.query = actions.payload
            state.next = 1
        },
        setActiveTab: (state, actions) => {
            state.activeTab = actions.payload
        },
        setResults: (state, actions) => {
            state.loading = false
            state.results = actions.payload
        },
        setLoading: (state, action) => {
            state.loading = true
            state.error = null
        },
        nextPage: (state) => {
            state.next += 1
        },
        prevPage: (state) => {
            if (state.next > 1) state.next -= 1
        },
        setError: (state, actions) => {
            state.error = actions.payload
            state.loading = false
        },
        clearResult(state) {
            state.results = []
        }
    }
})

export const { setQuery, setActiveTab, setResults, setLoading, setError, clearResult, nextPage, prevPage } = searchSlice.actions
export default searchSlice.reducer
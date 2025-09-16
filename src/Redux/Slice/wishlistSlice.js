import { createSlice } from "@reduxjs/toolkit";


export const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: [],
    reducers: {
        // action
        // add to wishlist
        addWishlistItem: (state, action) => {
            if (state.find((item) => item.id == action.payload.id)) {
                alert("Product is already in wishlist...")
            } else {
                state.push(action.payload)
            }

        },
        removeWishlistItem: (state, action) => {
            return state.filter((item) => item.id !== action.payload)
        }

    }
})
export const { addWishlistItem, removeWishlistItem } = wishlistSlice.actions
export default wishlistSlice.reducer
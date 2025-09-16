import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        // add cart
        addCartItem: (state, action) => {
            if (state.find((item) => item.id == action.payload.id)) {
                alert("Product is already in cart...")
            } else {
                state.push(action.payload)
            }
        },
        // remove cart
        removeCartItem: (state, action) => {
            return state.filter((item) => item.id !== action.payload)
        },
        // empty cart
        emptyCart: (state) => {
            return state = []
        }
    }
})

export const { addCartItem, removeCartItem, emptyCart } = cartSlice.actions;
export default cartSlice.reducer
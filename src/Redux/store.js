import { configureStore } from "@reduxjs/toolkit";
import wishlistSlice from "./Slice/wishlistSlice";
import cartSlice from "./Slice/cartSlice";


const store=configureStore({
    reducer:{
        wishlist:wishlistSlice,
        CartItem:cartSlice
    }
})

export default store
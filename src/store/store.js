import { configureStore } from "@reduxjs/toolkit";
import orderSlice from '../store/slices/orderSlice'


export const store = configureStore({
    reducer: {
        orders: orderSlice
    }
})

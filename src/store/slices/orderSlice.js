import { createSlice } from "@reduxjs/toolkit";


const orderSlice = createSlice({
    name: 'orders',
    initialState: {
        orders_list: [
            {
                id: "1",
                date: "Oct 22, 2025",
                grams: 2.4,
                amount: 145000,
                status: "Completed",
            },
            {
                id: "2",
                date: "Sep 25, 2025",
                grams: 1.8,
                amount: 109000,
                status: "Completed",
            },
            {
                id: "3",
                date: "Sep 10, 2025",
                grams: 3.2,
                amount: 195000,
                status: "Completed",
            },
            {
                id: "4",
                date: "Aug 28, 2025",
                grams: 1.5,
                amount: 92000,
                status: "Pending",
            },
        ]
    },
    reducers: {
        addOrder: (state, action) => {
            state.orders = action.payload
        },
        updateOrder: (state, action) => {
            state.orders = action.payload
        },
        deleteOrder: (state, action) => {
            state.orders = action.payload
        }
    }
})

export const { addOrder, updateOrder, deleteOrder } = orderSlice.actions
export default orderSlice.reducer
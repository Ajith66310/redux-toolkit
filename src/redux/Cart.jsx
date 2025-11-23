//provider
// store
// reducers
// action 

import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

const INITIAL_STATE = {
  cartList: [],
  cartCount: 0,
  userDetails:[],
}

export const fetchUser = createAsyncThunk("cart/fetchUser",async(id)=>{
  const response = await axios.get(`https://jsonplaceholder.typicode.com/todos/${id}`)  
  console.log(response.data);
  return response.data
})

const cartSlice = createSlice({
  name: "cart",
  initialState: INITIAL_STATE,

  reducers: {
    addjson:(state,action)=>{
      state.jsonData.push(action.payload)
    },
    addToCart: (state, action) => {
      const itemExist = state.cartList.find(item => item?.p.id === action?.payload.p.id)
      if (itemExist) {
        state.cartList.forEach(item => {
          item?.p.id === action?.payload.p.id && item.count++
          return
        })
      } 

        state.cartList.push({
          ...action.payload,
          count: 1,
        })

    },

    increment: (state, action) => {
      const productId = action.payload;
      state.cartList.forEach(item => {
        item?.p.id === productId &&  item.count++;
      });
    },

    decrement: (state, action) => {
      const productId = action.payload;
      state.cartList.forEach(item => {
        item?.p.id === productId && item.count--
      });

    },
    
  },
  extraReducers: (builder) => {
  builder
    .addCase(fetchUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false;
      state.userDetails.push(action.payload);
    })
    .addCase(fetchUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
}

})

export const {addjson, increment, decrement, addToCart } = cartSlice.actions;

export default cartSlice.reducer;
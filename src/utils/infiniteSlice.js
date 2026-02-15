import { createSlice } from '@reduxjs/toolkit';
import React from 'react'

const infiniteScrolling = createSlice({
  name:"infiniteScrolling",
  initialState:{
    data:[]
  },
  reducers:{
    addData:(state,action)=>{
      if(action.payload != null){
         state.data.push(...action.payload);
      }
     }
   }
});

export default infiniteScrolling.reducer;
export const {addData} = infiniteScrolling.actions;
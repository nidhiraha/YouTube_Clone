import { createSlice } from '@reduxjs/toolkit';
import React from 'react'

const LiveChatSlice = createSlice({
 name:'liveChat',
 initialState :{
    messages:[]
 },
 reducers:{
  addMessages : (state,action)=>{
      if(state.messages.length>10)
        state.messages.splice(10,1)
      state.messages.push(action.payload);
  }
 }
})

export const {addMessages} = LiveChatSlice.actions;
export default LiveChatSlice.reducer;


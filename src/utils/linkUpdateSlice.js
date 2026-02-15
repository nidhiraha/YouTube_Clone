import { createSlice } from '@reduxjs/toolkit'
import { YOUTUBE_VIDEOS_URL } from './constant';
import React from 'react'

const linkUpdateSlice = createSlice({
  name:'linkUpdate',
  initialState: {
    link : YOUTUBE_VIDEOS_URL
  },
  reducers:{
    updateLink:(state,action)=>{
    state.link = action.payload;
  }
  }
})
export default linkUpdateSlice.reducer;
export const {updateLink} = linkUpdateSlice.actions;
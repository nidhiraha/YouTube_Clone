import { createSlice } from "@reduxjs/toolkit";

const sliderSlice = createSlice({
  name:"slider",
  initialState:{
    show:true,
  },
  reducers:{
    toggleSlider:(state)=>{
      state.show = !state.show;
    },
    hideMenu:(state)=>{
      state.show = false;
    }
  }
});

export const {toggleSlider,hideMenu} = sliderSlice.actions;
export default sliderSlice.reducer;

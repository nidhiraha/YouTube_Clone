import { configureStore } from '@reduxjs/toolkit'
import React from 'react'
import sliderSlice from './sliderSlice';
import searchSlice from './searchSlice';
import linkUpdateSlice from './linkUpdateSlice';
import LiveChatSlice from './LiveChatSlice';
import InfiniteSlice from './infiniteSlice'

const appStore = configureStore({
  reducer:{
    slider:sliderSlice,
    search:searchSlice,
    linkUpdate:linkUpdateSlice,
    liveChat:LiveChatSlice,
    infiniteScrolling:InfiniteSlice
  }
});

export default appStore;
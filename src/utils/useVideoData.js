import React, { useState } from 'react'
import { useEffect } from 'react';
import { YOUTUBE_VIDEOS_URL } from './constant';

const useVideoData = (api) => {
  useEffect(()=>{
    fetchData();
  },[api]);
 
  const [data,setData] = useState(null);
  const fetchData = async() => {
    const fetchData = await fetch(api);
    const jsonData = await fetchData.json();
    setData(jsonData);
  }
 return data;
}

export default useVideoData
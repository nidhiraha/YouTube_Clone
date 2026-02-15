import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { hideMenu } from '../utils/sliderSlice';
import { useParams, useSearchParams } from 'react-router-dom';
import LiveChat from './LiveChat';


const WatchPage = () => {
  const [serachParams] = useSearchParams();

  console.log("Params:::::",serachParams.get("v"));
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(hideMenu());
  },[]);
  return (
    <div className='p-3 flex w-full gap-5'>
      <div className="w-9/12">
      <iframe
        className="w-full h-[500px]"
        src={"https://www.youtube.com/embed/" + serachParams.get("v")}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      />
    </div>
      <div className='w-3/12 overflow-hidden'>
        <LiveChat/>
      </div>
    </div>
  )
}

export default WatchPage
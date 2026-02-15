import React,{useRef} from 'react';
import VideoCardContainer from './VideoCardContainer';
import useVideoData from '../utils/useVideoData';
import { Link } from 'react-router-dom';
import { YOUTUBE_VIDEOS_URL } from '../utils/constant';
import { useSelector } from 'react-redux';


const VideoContainer = () => {
  

  console.log("called::::::::::::::::::::;");
  const link = useSelector((store)=>store.linkUpdate.link);
  const data = useVideoData(link);
  console.log("::::::::::::::::data",data)
  return (
    <div className='flex flex-wrap'>
      {data?.items?.map((val,idx)=>{
         const videoId =
          typeof val.id === 'object' ? val.id.videoId : val.id;
         return <Link to={"/watch?v="+ videoId} key = {videoId}><VideoCardContainer  info={val}/></Link>
      })}
     
    </div>
  )
}

export default VideoContainer;

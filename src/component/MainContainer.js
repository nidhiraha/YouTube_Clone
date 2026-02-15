import React from 'react'
import ButtonList from './ButtonList';
import VideoContainer from './VideoContainer';
import { YOUTUBE_VIDEOS_URL } from '../utils/constant';

const MainContainer = () => {
  return (
    <div className="col-span-10">
      <ButtonList/>
      <VideoContainer/>
    </div>
  )
}

export default MainContainer;
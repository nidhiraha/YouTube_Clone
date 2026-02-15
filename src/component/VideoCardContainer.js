import React from "react";

const VideoCardContainer = ({ info }) => {
  const { snippet } = info;
  const { thumbnails, title, channelTitle } = snippet;
  return (
    <div className="p-2 m-2 rounded-lg shadow-sm bg-gray-100 w-72">
      <img alt="video" src={thumbnails.medium.url} />
      <ul>
        <li>{title}</li>
        <li>{channelTitle}</li>
        {/* <li>{statistics.viewCount} views</li> */}
      </ul>
    </div>
  );
};

export default VideoCardContainer;

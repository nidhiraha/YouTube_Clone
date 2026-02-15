import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { toggleSlider } from '../utils/sliderSlice';
import { useState } from 'react';
import { YOUTUBE_API_SEARCH, YOUTUBE_SUGGESTION_SERACH_API,GOOGLE_API_KEYS } from '../utils/constant';
import { cacheResults } from '../utils/searchSlice';
import { updateLink } from '../utils/linkUpdateSlice';
import useVideoData from '../utils/useVideoData';
import VideoContainer from './VideoContainer';
import { Link } from 'react-router-dom';



const Head = () => {
  const [searchQuery,setSearchQuery] = useState('');
  const [suggestion,setSuggestion] = useState([]);
  const [showSuggestions,setShowSuggestions] = useState(false);
  const [search,setSearch] = useState('');
  const toggle = useSelector((store)=>store.slider.show);
  const cacheResultSearch = useSelector((store)=>store.search);
  const dispatch = useDispatch();
  useEffect(()=>{
      if(cacheResultSearch[searchQuery]){
             setShowSuggestions(cacheResultSearch[searchQuery])
      }else {
          const timer = setTimeout(()=>getSearchSuggestions(),200);
      
     
      return()=>{
        clearTimeout(timer);
      }
    }
  },[searchQuery]);

  const getSearchSuggestions = async() =>{
    const data = await fetch(YOUTUBE_API_SEARCH + searchQuery);
    const json = await data.json();
    setSuggestion(json[1]);
    dispatch(cacheResults({
      [searchQuery] : json[1],
    }))
  }
  return (
    <div className="shadow-lg grid grid-cols-[2fr_9fr_1fr] p-3">
      <div className="flex item-center">
       <img alt="hamburger-icon" src ="https://www.svgrepo.com/show/491244/hamburger.svg" className="w-8" onClick={()=>{dispatch(toggleSlider())}}/> 

       <img alt="youtube" src="https://th.bing.com/th/id/OIP.tpkhzUCStmH0m4wB2uc1TwHaHa?w=166&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" className="w-9"/>
      </div>
      <div>
      <div>
        <input type="text" className="border border-grey w-1/2 rounded-l-full"
        value={searchQuery}
        name="search"
        onChange={(e)=>{setSearchQuery(e.target.value)}} 
        onFocus={()=>setShowSuggestions(true)}
        onBlur={()=>setShowSuggestions(false)}
         /> 
        <button className="bg-gray-200 rounded-r-full">🔎</button>
      </div>
      {showSuggestions && <div>
        <ul className='absolute bg-white w-[40rem] shadow-lg rounded-lg border border-gray-200 p-2 m-2'>
          {suggestion.map((s)=>{
            return(
               <li className="p-2 m-2" key={s} onClick={()=>{
                setSearch(s);
                setShowSuggestions(false);
                setSearchQuery(s);
                dispatch(updateLink(YOUTUBE_SUGGESTION_SERACH_API+`${search}&type=video&key=`+ GOOGLE_API_KEYS))
                
               }}>🔎{s}</li>
            )
          })
         }
        </ul>
      </div>}
      </div>
      <div className="">
    
        <img alt="user" src="https://th.bing.com/th/id/OIP.Crq9sn3Qu3HyHwPJi2zW8QHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" className="w-9"/>
      

      </div>
    </div>
  )
}

export default Head;

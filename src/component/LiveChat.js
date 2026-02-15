import React, { useEffect,useState } from 'react'
import LiveMessages from './LiveMessages';
import { useDispatch, useSelector } from 'react-redux';
import { addMessages } from '../utils/LiveChatSlice';
import { generateRandomMessages, generateRandomName } from '../utils/helper';


const LiveChat = () => {
  const dispatch = useDispatch();
  const [liveChat,setLiveChat] = useState('');
  useEffect(()=>{
    const i = setInterval(()=>{
       dispatch(addMessages(
        {
          name:generateRandomName(),
          message:generateRandomMessages(20)
        }
       ))
    },5000);

    return()=>{
      clearInterval(i);
    }
  },[]);

 const data = useSelector((store)=>store.liveChat.messages);
  return (
    <>
    <div className='border rounded-md bg-slate-100 w-full h-[500px] overflow-y-scroll flex flex-col-reverse'>
      {
        data.map((d,i)=>{
           return(
        <LiveMessages key={i} name={d.name} message={d.message}/>
           );
      })
      }
      
    </div>
    <div>
      <form onSubmit={
      (e)=>{
        e.preventDefault();
         dispatch(addMessages({
              name:"Nidhi Rahangdale",
              message:liveChat
            }))
      }
      }>
        <input className="border border-black" type="text" onChange={(e)=>{
           setLiveChat(e.target.value);
        }}/>
        <button className='bg-lime-200 ml-4'>Send</button>
      </form>
    </div>
    </>
  )
}

export default LiveChat;

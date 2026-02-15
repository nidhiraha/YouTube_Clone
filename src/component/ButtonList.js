import React from 'react'
import Button from './Button';
import { Link } from 'react-router-dom';

const ButtonList = () => {
  const list = ["All","Live","Gaming","Songs","Cooking","InfiniteScrolling"]
  return (
    <div className='flex'>
      {
        list.map((name,idx)=>{

        return (<Link to="infiniteScrolling"><Button key={idx} name={name}/></Link>)
        })
      }
     
    </div>
  )
}

export default ButtonList;
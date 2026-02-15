import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Sidebar = () => {
   const toggleSlider = useSelector((store)=>store.slider.show);
   if(!toggleSlider) return null;
  return (
    <div className="col-span-2 shadow-lg h-screen"> 
    <h1 className="font-bold">Supscription</h1>
    <ul>
      <li><Link to="/">Home</Link></li>
      <li>Gaming</li>
      <li>Videoes</li>
      <li>Images</li>
    </ul>
    </div>
  )
}

export default Sidebar;
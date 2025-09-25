import React from 'react'
import Loader_Image from '../../Images/loader.svg';
import './Loader.css';

const Loader = () => {
  return (
    <div className='loader flex flex-c'>
      <img src={Loader_Image} alt="Loader Image" />
    </div>
  )
}

export default Loader;
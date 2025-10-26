import React from 'react'
import { FaCheckCircle, FaInstagram, FaRegObjectGroup } from 'react-icons/fa'
// import { BrowserRouter, Routes } from 'react-router-dom';

function Fir() {
  return (
    <div className=''>
    <div className=' h-[22cm]  bg-black flex flex-col  items-center'>
        <div className=' text-center flex flex-col   '>
             <span className=' text-pink-500 mr-16 relative top-5 font-semibold text-[29px]'>2024</span>
             <span className=' text-white font-bold text-[29px]'>COUNTRY</span> 
             <span className=' text-white relative bottom-5 font-bold text-[29px]'>NOW</span>
             <i className=' text-pink-400  text-[29px] relative bottom-12 ml-16'>Awards <FaInstagram className=' relative ml-36 bottom-[30px] text-pink-500'/></i>
        </div>
        <div className=' mb-4 relative bottom-10'>
            <img src="pic/pii.png" alt="" />
            <i className=' text-[25px] ml-28 text-pink-500'>Female Artist</i> <br /> <br />
            <span className=' text-white text-[17px]'>Click To Vote Your Favourite</span>
             </div>
             <a href=""><span className=' bg-blue-500 text-white font-semibold text-[25px] px-28 rounded-md relative top-8'>VOTE</span> <FaCheckCircle className=' text-white ml-44 relative top-1 text-[21px]'/></a>
        </div>
        <div>
          {/* <BrowserRouter/> */}
          
        </div>
        </div>
    
  )
}

export default Fir
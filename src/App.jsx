import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Fir from './Component/Fir'
import { FaBeer, FaCheck, FaCheckCircle, FaCheckDouble, FaCheckSquare, FaChevronCircleRight, FaCloudversify, FaFlagCheckered, FaImages, FaMarkdown, FaRegCalendarCheck, FaRegCaretSquareRight, FaRegCheckCircle, FaRegCheckSquare, FaUserCheck } from "react-icons/fa";
import Sec from './Component/Sec'
import Log from './Component/Log'


import Gip from './Component/Gip'
import Com from './Component/Com'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   
    <div>
      <div>
        {/* <Com/> */}
      </div>


    </div>
      <div className=''>
       <Fir/> 

     </div>
     <div>
      <Sec/>
     </div>
     <div>
   
      <Log/>
   
  
 
    
     </div>
     <div>
    
     </div>
     <div>
  
     </div>
     <div>
      {/* <Gip/> */}
     </div>
    
  
      
    </>
  )
}

export default App


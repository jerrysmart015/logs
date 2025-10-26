import React from 'react'


function Log() {
  return (
    <div className=' bg-black flex flex-col justify-center  items-center h-96  '>
       <h1 className=' text-white h-16 text-[30px] italic  '>Instagram</h1>
       <form className='  flex flex-col w-96 gap-3 items-center' action="">
        <input className='      w-[9cm] px-2 h-11 rounded-md bg-zinc-900 placeholder:text-zinc-400 text-zinc-100' type="text"  placeholder ='Phone number, username or email address' /> 
        <input className='      w-[9cm] px-2 h-11 rounded-md bg-zinc-900 placeholder:text-zinc-400 text-zinc-100' type="password" placeholder=' Password' /> 
        <span className=' h-10 text-blue-500 ml-48'>Forgotten password?</span> 
        <button className=' bg-blue-400  text-slate-200 h-9 w-[9cm] rounded-md' type="submit">Log In</button>
       </form>
    </div>
  )
}

export default Log







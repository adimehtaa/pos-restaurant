import React from 'react'
import { FaHome } from "react-icons/fa";
import { MdOutlineReorder, MdTableBar } from "react-icons/md";
import { CiCircleMore } from "react-icons/ci";
import { BiSolidDish } from "react-icons/bi";





const BottomNav = () => {
  return (
    <div className='fixed bottom-0 left-0 right-0 flex bg-[#262626] p-2 h-12 justify-around'>
      <button className='flex justify-center items-center text-[var(--text-primary)] bg-[#343434] w-[12.5rem] rounded-[20px]'> <FaHome className='inline  mr-2 ' size={20} /> <p> Home </p> </button>
      <button className='flex justify-center items-center text-[#ababab] w-[12.5rem]'> <MdOutlineReorder className='inline  mr-2 ' size={20} /> <p> Orders </p> </button>
      <button className='flex justify-center items-center text-[#ababab] w-[12.5rem]'> <MdTableBar className='inline  mr-2 ' size={20} /> <p> Tables</p> </button>
      <button className='flex justify-center items-center text-[#ababab] w-[12.5rem]'> <CiCircleMore className='inline  mr-2 ' size={20} /> <p> More</p> </button>
      <button className= 'absolute bottom-5 bg-[#F8B100] text-[var(--text-primary)] rounded-full p-3 items-center'> <BiSolidDish size={30} /> </button>
    </div>
  )
}

export default BottomNav;
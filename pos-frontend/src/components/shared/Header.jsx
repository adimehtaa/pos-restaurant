import React from 'react';
import logo from '../../assets/logo.png';
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header className='flex justify-between items-center py-4 px-8 bg-[#1a1a1a]'>

      {/* Logo */}
      <div className='flex items-center gap-2.5'>
        <img src={logo} alt="restro logo" className='h-10 w-10' />
        <h1 className='text-lg font-semibold text-[var(--text-primary)]'>Restro</h1>
      </div>

      {/* Search */}
      <div className='flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-5 py-2 w-[400px]'>
        <FaSearch className='text-[var(--text-primary)]' />
        <input
          type="text"
          placeholder='Search'
          className='bg-[#1f1f1f] outline-none text-[var(--text-primary)] w-full'
        />
      </div>

      {/* Logged user details */}
      <div className='flex items-center gap-4'>
        <div className='bg-[#1f1f1f] rounded-[15px] p-3 cursor-pointer'>
          <FaBell className='text-[var(--text-primary)] text-2xl' />
        </div>
        <div className='flex items-center gap-3 cursor-pointer'>
          <FaUserCircle className='text-[var(--text-primary)] text-2xl' />
          <div className='flex flex-col items-start'>
            <h1 className='text-md text-[var(--text-primary)] font-semibold'>Aditya Mehta</h1>
            <p className='text-xs text-[#ababab] font-medium'>Admin</p>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;

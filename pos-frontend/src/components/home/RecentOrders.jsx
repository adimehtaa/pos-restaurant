import React from 'react'
import { FaSearch } from 'react-icons/fa'
import OrderList from './OrderList'

const RecentOrders = () => {
  return (
    <div className='px-8 mt-4 '>
      <div className='bg-[var(--surface-card)] w-full min-h-[15rem] rounded-lg'>
        <div className='flex justify-between items-center px-6 py-4'>
          <h1 className='text-[var(--text-primary)] text-lg font-semibold tracking-wide'>Recent Orders</h1>
          <a href="" className='text-[#025cca] text-sm font-semibold'>View all</a>
        </div>

        <div className='flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-4 py-2 mx-6'>
          <FaSearch className='text-[var(--text-primary)]' />
          <input
            type="text"
            placeholder='Search recent orders'
            className='bg-[#1f1f1f] outline-none text-[var(--text-primary)] w-full'
          />
        </div>

        {/* Order list */}
        <div className='mt-3 px-6 overflow-y-scroll h-[13.5rem]'>
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
          <OrderList />
        </div>

      </div>
    </div>
  )
}

export default RecentOrders
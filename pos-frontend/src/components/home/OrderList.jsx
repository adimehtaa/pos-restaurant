import React from 'react'
import { FaCheckDouble, FaCircle } from 'react-icons/fa'

const OrderList = () => {
  return (
    <div className="flex items-center gap-4 mb-2">
      {/* Avatar */}
      <button className="bg-[#f6b100] p-2 text-sm font-bold rounded-lg shrink-0">
        AM
      </button>

      {/* Content */}
      <div className="flex flex-1 items-center justify-between gap-4">
        {/* Name + items */}
        <div className="flex flex-col leading-tight">
          <h1 className="text-[var(--text-primary)] font-semibold text-md tracking-wide">
            Aditya Mehta
          </h1>
          <p className="text-[#ababab] text-sm mt-0.5">8 Items</p>
        </div>

        {/* Table Number */}
        <div className="flex items-center">
          <h1 className="text-[#f6b100] font-semibold border border-[#f6b100] p-1 rounded-lg text-md">
            Table no : 08
          </h1>
        </div>

        {/* Status */}
        <div className="flex flex-col items-end gap-1 leading-tight">
          <p className="bg-green-100 text-green-600 px-3 py-0.5 rounded-lg text-sm font-medium">
            <FaCheckDouble className="inline mr-2 align-middle" />
            Ready
          </p>
          <p className="text-[#ababab] text-sm">
            <FaCircle className="inline mr-2 text-green-600" /> Ready to serve
          </p>
        </div>
      </div>
    </div>
  )
}

export default OrderList
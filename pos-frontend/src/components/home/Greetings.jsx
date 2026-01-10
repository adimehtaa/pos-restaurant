import React, { useEffect, useState } from 'react'

const Greetings = () => {

  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [])

  const formatDate = (date) => {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ];

    return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, "2")}, ${String(date.getFullYear())} `;
  }

  const formatTime = (date) => {
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
  }

  return (
    <div className='flex justify-between items-center px-8 mt-5 bg-[#]'>
      <div>
        <h1 className='text-[var(--text-primary)] text-2xl mb-2 font-semibold tracking-wide'> Good Morning , Aditya </h1>
        <p className='text-[#ababab] text-sm'> Give your best services for customers 😀</p>
      </div>
      <div>
        <h1 className='text-[var(--text-primary)] text-3xl font-bold tracking-wide w-[130px]'>{formatTime(dateTime)}</h1>
        <p className='text-sm text-[#ababab]'>{formatDate(dateTime)}</p>
      </div>
    </div>
  )
}

export default Greetings
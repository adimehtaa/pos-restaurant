import React from 'react'
import BottomNav from '../components/shared/BottomNav';
import Greetings from '../components/home/Greetings';
import MiniCard from '../components/home/MiniCard';
import { BsCashCoin } from "react-icons/bs";
import { GrInProgress } from "react-icons/gr";
import RecentOrders from '../components/home/RecentOrders';


const Home = () => {
  return (
    <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden flex gap-2">

      {/* Left div */}
      <div className='flex-3'>
        <Greetings />
        <div className='flex items-center gap-4 w-full px-8 mt-4'>
          <MiniCard title="Total Earnings" icons= { <BsCashCoin />} number={555} footerNum = {1.6} />
          <MiniCard title="In Progress" icons= { <GrInProgress />} number={16} footerNum = {3.6} />
        </div>
        <RecentOrders />
      </div>

      {/* Right div */}
      <div className='flex-2 bg-amber-950'></div>

      <BottomNav />
    </section>
  )
}

export default Home
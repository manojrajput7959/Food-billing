import React from 'react'
import TodaySale from '../Component/TodaySale'
import TodayOrder from '../Component/TodayOrder'
import Recent from '../Component/Recent'

const Dashboard = () => {
  return (
    <>
    <div className="lg:flex "><TodaySale/><TodayOrder/></div>
      <Recent/>
    </>
  )
}

export default Dashboard

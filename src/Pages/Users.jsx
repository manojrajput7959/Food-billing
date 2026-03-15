import React from 'react'
import UserAdd from '../Component/UserAdd'
import UserDisplay from '../Component/UserDisplay'

const Users = () => {
  return (
    <>
      <div className="flex lg:flex-row flex-col">
        <UserAdd className="lg:h-[70%]"/>
      <UserDisplay className="lg:h-[30%]"/>
      </div>
    </>
  )
}

export default Users

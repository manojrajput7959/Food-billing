import React from 'react'
import ItemAdd from '../Component/ItemAdd'
import ItemDisplay from '../Component/ItemDisplay'

const Items = () => {
  return (
    <>
     <div className="flex lg:flex-row flex-col">
      <ItemAdd className="lg:w-[70%]"/> 
     <ItemDisplay className="lg:w-[60%]"/>
     </div>
    </>
  )
}

export default Items

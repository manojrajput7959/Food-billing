import React from 'react'
import CategoryAdd from '../Component/CategoryAdd'
import CategoryDisplay from '../Component/CategoryDisplay'

const Category = () => {
  return (
    <>
    <div className="flex lg:flex-row flex-col">
      <CategoryAdd className="lg:w-[70%]"/>
      <CategoryDisplay className="lg:w-[30%]"/>
    </div>
      
    </>
  )
}

export default Category

import React from 'react'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export const Loading = () => {
  return (
    <div className="d-flex justify-content-center  align-items-center"
    style={{
      flex: 1,
      overflowY: "auto",
      padding: "1rem",
      backgroundColor:"transparent",
      scrollbarWidth:"none"
    }}><h1 className='text-gray-600 text-xl font-bold' style={{fontSize:"50px"}}>Loading ....</h1></div>
  )
}

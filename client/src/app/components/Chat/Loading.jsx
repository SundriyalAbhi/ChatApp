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
      backgroundColor:"transparent"
    }}><h1>Loading ....</h1></div>
  )
}

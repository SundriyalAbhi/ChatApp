import React, { useContext, useEffect } from 'react'
import { UserSidebar } from '../UserSidebar/UserSidebar'
import { Chat } from '../Chat/Chat'

export const HomeMain = () => {
  return (
   <>
   <div className='d-flex'>
   <UserSidebar/>
   <Chat/>
   </div>
   </>
  )
}

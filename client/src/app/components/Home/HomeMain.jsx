import React, { useContext, useEffect } from 'react'
import { UserSidebar } from '../UserSidebar/UserSidebar'
import { Chat } from '../Chat/Chat'
import { AuthContext } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'

export const HomeMain = () => {
  const {AuthData} = useContext(AuthContext)
  const router = useRouter()
  useEffect(()=>{

    if(!AuthData.token){
      router.push("/pages/Auth")
    }

  },[AuthData])
  return (
   <>
   <div className='d-flex'>
   <UserSidebar/>
   <Chat/>
   </div>
   </>
  )
}

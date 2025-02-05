import React, { useContext, useEffect, useState } from 'react'
import { UserSidebar } from '../UserSidebar/UserSidebar'
import { Chat } from '../Chat/Chat'
import { AuthContext } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import { io } from 'socket.io-client'
import { MessageContext } from '@/app/context/MessageContext'
import { useSocket } from '@/Utils/Socket'

export const HomeMain = () => {
  const {AuthData} = useContext(AuthContext)
  const {SendMessage,MessageData,reciverData} = useContext(MessageContext)
  const [Showchats,setShowchats] = useState(true)
  const router = useRouter()  
  useSocket()
  useEffect(()=>{
    if(!AuthData.token){
      router.push("/pages/Auth")
    }

  },[AuthData])

  
  return (
   <>
   <div className='d-flex'>
   <UserSidebar setShowchats={setShowchats}/>
   {Showchats?<div
   className="d-flex flex-column"
   style={{ width: "80%", height: "100vh", backgroundColor: "black" }}
 ></div>:<Chat/>}
   </div>
   </>
  )
}

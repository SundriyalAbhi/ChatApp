import React, { useContext, useEffect, useState } from 'react'
import {socket} from '@/Utils/Socket'
import { MessageContext } from '@/app/context/MessageContext'
import { AuthContext } from '@/app/context/AuthContext'

export const Chat = () => {
    const [connected,Setconnected] = useState(false)
    const [Data,SetData] = useState({})
    const {SendMessage,MessageData,reciverData} = useContext(MessageContext)
    const {AuthData} = useContext(AuthContext)


    async function SendMessageHandler() {
        try {
            // console.log(Data);
            const data = await SendMessage(AuthData,Data)
            console.log(data);
            
        } catch (error) {
            console.log(error);
        }
    }
    
console.log(MessageData);


    useEffect(()=>{
        if(socket.connected){
            Setconnected(true)
        }
    },[])

    useEffect(()=>{
        SetData(prev=>({...prev,reciverId:reciverData._id}))
    },[reciverData])
    console.log(reciverData);
    // console.log(AuthData);
    
  return (
    <div
  className="d-flex flex-column"
  style={{ width: "80%", height: "100vh", backgroundColor: "black" }}
>
  <section
    className="header d-flex align-items-center"
    style={{
      width: "100%",
      height: "75px",
      backgroundColor: "#121212",
      padding: "0 1rem",
    }}
  >
    <div
      className="d-flex align-items-center"
      style={{
        borderRadius: "10px",
        cursor: "pointer",
        width: "370px",
      }}
    >
      <img
        src={reciverData?.profilepic || "https://via.placeholder.com/30"}
        alt="Profile"
        className="rounded-circle"
        width="40"
        height="40"
        style={{ marginRight: "1rem" }}
      />
      <h4 style={{ color: "white" }}>{reciverData?.username}</h4>
    </div>
  </section>

  <div
  className=""
  style={{
    flex: 1,
    overflowY: "auto",
    padding: "1rem",
  }}
>
  {MessageData?.messages?.map((ele, i) => (
    <div
      key={i}
      className={`d-flex ${
        ele.senderId === reciverData._id ? "justify-content-start" : "justify-content-end"}`}
        style={{padding:"0px 50px 10px 50px"}}
    >
      <h1 className={`${
        ele.senderId === reciverData._id ? "bg-secondary" : "bg-primary"}`} style={{ color: "white",fontSize:"20px", padding:"5px 5px 5px", borderRadius:"10px", maxWidth:"300px" }}>{ele.text}</h1>
    </div>
  ))}
</div>


  <section
    className="card-footer d-flex align-items-center justify-content-evenly"
    style={{
      width: "100%",
      height: "50px",
      backgroundColor: "#1F1F1F",
    }}
  >
    <textarea  placeholder='Type a message' style={{
      width: "80%",
      height: "40px",
      backgroundColor: "#1F1F1F",
      paddingLeft:"20px",
       paddingTop:"8px",
      color:"white",
      scrollbarWidth:"none",
      border:"none",
      outline:"none"
    }} onChange={(e)=>{
        SetData(prev=>({...prev,text:e.target.value}))
    }}></textarea>
   <div className='d-flex justify-content-center align-items-center' style={{width:"80px",height:"40px",borderRadius:"40px", backgroundColor:"blue"}} onClick={()=>{
    SendMessageHandler()
   }}>
   <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="white" class="bi bi-send" viewBox="0 0 16 16">
  <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
</svg>
   </div>
  </section>
</div>

  )
}

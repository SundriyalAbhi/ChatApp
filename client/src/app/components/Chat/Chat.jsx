import React, { useContext, useEffect, useRef, useState } from 'react'
import {socket, useSocket} from '@/Utils/Socket'
import { MessageContext } from '@/app/context/MessageContext'
import { AuthContext } from '@/app/context/AuthContext'
import { Loading } from './Loading'
import { Bounce, toast } from 'react-toastify'

export const Chat = () => {
    const [connected,Setconnected] = useState(false)
    const [Data,SetData] = useState({})
    const {SendMessage,MessageData,reciverData,msgdispatch} = useContext(MessageContext)
    const[loading,Setloading] = useState(true)
    const {AuthData} = useContext(AuthContext)
    const { socket, onlineUsers } = useSocket();
    const [chosenEmoji, setChosenEmoji] = useState(false);
    const isUserOnline = onlineUsers.includes(reciverData?._id)
    const reciverIdRef = useRef(reciverData._id);
    
    
    
    

    async function SendMessageHandler() {
        try {
            const data = await SendMessage(AuthData,Data)
            msgdispatch({
              type: "Get_Socket_Message",
              payload:data.NewMessage,
            });

            Data.text=''

        } catch (error) {
            console.log(error);
        }
    }

    const lastMsgRef = useRef();
    useEffect(() => {
      setTimeout(() => {
        if (lastMsgRef.current) {
          lastMsgRef.current.scrollIntoView({
            behavior: "smooth",
          });
        }
      }, 200);
    }, [MessageData]);

    // const onEmojiClick = (event, emojiObject) => {
    //   // console.log(emojiObject.srcElement.src);
      
    //   SetData(prev=>({...prev,text:Data.text+emojiObject}))
    //   console.log(Data);
      
    // };
    


    useEffect(() => {
      reciverIdRef.current = reciverData._id;
    }, [reciverData._id]);
    
    useEffect(() => {
      if (socket) {
        socket.on("newMessage", (data) => {
          toast.info(`You have New Message From ${data.Name}`, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
            transition: Bounce,
            zIndex: 9999,
          });
    
          const notification = new Audio("/notification.mp3");
          notification.play();
    
          if (data.Msg.senderId === reciverIdRef.current) {
            msgdispatch({
              type: "Get_Socket_Message",
              payload: data.Msg,
            });
          }
        });
    
        return () => {
          socket.off("newMessage");
        };
      }
    }, [socket, msgdispatch]);


    useEffect(()=>{
        SetData(prev=>({...prev,reciverId:reciverData._id}))
    },[reciverData])

    useEffect(()=>{
        if(MessageData.messages){
          Setloading(false)
        }else{
          Setloading(true)
        }
    },[MessageData])
    
  return (
   <>
    <div
    className="d-flex flex-column"
    style={{
      width: "80%",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.28)",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
 >
   <section
     className="header d-flex align-items-center"
     style={{
       width: "100%",
       height: "75px",
       backgroundColor: "rgba(0, 0, 0, 0.59)",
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
         src={reciverData?.ProfilePicture
           || "https://via.placeholder.com/30"}
         alt="Profile"
         className="rounded-circle"
         width="40"
         height="40"
         style={{ marginRight: "1rem" }}
       />
      <div>
      <h4 className='d-flex flex-column justify-content-center align-items-center' style={{ color: "white" }}>{reciverData?.username}
      <span style={{ color: "white",fontSize:"12px" }}>{isUserOnline==true?"Online":"Offline"}</span>
      </h4>
      </div>
     </div>
   </section>

   {<div
   className=""
   style={{
     flex: 1,
     overflowY: "auto",
     padding: "1rem",
     backgroundColor:"rgba(0, 0, 0, 0.28)",
     scrollbarWidth:"none"

   }}
 >
   
   {loading?<Loading/>:(MessageData.messages!==undefined && MessageData.messages.length>0?MessageData?.messages?.map((ele, i) => {
  const currentDate = new Date(ele.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  const previousDate =
    i > 0
      ? new Date(MessageData.messages[i - 1].createdAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "numeric",
          day: "numeric",
        })
      : null;

  const isNewDay = currentDate !== previousDate;
  return (
    <div key={i} ref={lastMsgRef}>
      {isNewDay && (
        <div className='d-flex justify-content-center align-items-center' style={{ color: "white", margin: "10px 0"}}>
          <p style={{twidth:"80px",backgroundColor:"rgba(0, 0, 0, 0.28)",borderRadius:"4px",padding: "10px 10px 8px" }}>
          {currentDate === new Date().toLocaleDateString("en-US")
            ? "Today"
            : currentDate === new Date(Date.now() - 86400000).toLocaleDateString("en-US")
            ? "Yesterday"
            : currentDate}
          </p>
        </div>
      )}
      <div
        className={`d-flex ${
          ele.senderId === reciverData._id ? "justify-content-start" : "justify-content-end"
        }`}
        style={{ padding: "0px 50px 10px 50px" }}
      >
        <img
          src={`${
            (ele.senderId === reciverData._id
              ? reciverData.ProfilePicture
              : AuthData.ProfilePicture) || "https://via.placeholder.com/30"
          }`}
          alt="Profile"
          className="rounded-circle"
          width="40"
          height="40"
          style={{ marginRight: "1rem" }}
        />
      <div
  className={`${
    ele.senderId === reciverData._id ? "bg-secondary" : "bg-primary"
  } d-flex flex-column align-items-start`}
  style={{
    color: "white",
    padding: "10px 10px 0px",
    borderRadius: "12px",
    maxWidth: "350px",
    fontFamily: "'Roboto', sans-serif",
    wordBreak: "break-word",
    marginBottom: "10px",
    alignSelf: ele.senderId === reciverData._id ? "flex-end" : "flex-start",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
  }}
>
  <p style={{ fontSize: "18px", margin: 0, lineHeight: "1.5" }}>
    {ele.text}
  </p>
  <span
    className="ms-5 text-muted"
    style={{
      fontSize: "10px",
      alignSelf: "flex-end",
      marginBottom: "5px",
    }}
  >
    {new Date(ele.createdAt).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })}
  </span>
</div>

      </div>
    </div>
  );
}):<div className="d-flex justify-content-center  align-items-center"
    style={{
      flex: 1,
      overflowY: "auto",
      padding: "1rem",
      backgroundColor:"transparent"
    }}><h1>{`Start Chating With ${reciverData?.username}`}</h1></div>
   )}
 </div>}
 
 
   <section
     className="card-footer d-flex align-items-center justify-content-evenly"
     style={{
       width: "100%",
       height: "50px",
       backgroundColor: "#1F1F1F",
     }}
   >
    {chosenEmoji && (
  <div style={{ position: "absolute", bottom: "70px", zIndex: "1000" }}>
    {/* <Picker onEmojiClick={onEmojiClick} /> */}
    <button
      style={{
        marginTop: "10px",
        padding: "5px 10px",
        backgroundColor: "red",
        color: "white",
        border: "none",
        cursor: "pointer",
        borderRadius: "5px",
      }}
      onClick={() => {
        setChosenEmoji(false)}}
    >
      Close
    </button>
  </div>
)}

     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" className="bi bi-emoji-smile" viewBox="0 0 16 16" style={{cursor:"pointer"}} onClick={()=>{
      setChosenEmoji(true)
     }}>
  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
  <path d="M4.285 9.567a.5.5 0 0 1 .683.183A3.5 3.5 0 0 0 8 11.5a3.5 3.5 0 0 0 3.032-1.75.5.5 0 1 1 .866.5A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1-3.898-2.25.5.5 0 0 1 .183-.683M7 6.5C7 7.328 6.552 8 6 8s-1-.672-1-1.5S5.448 5 6 5s1 .672 1 1.5m4 0c0 .828-.448 1.5-1 1.5s-1-.672-1-1.5S9.448 5 10 5s1 .672 1 1.5"/>
</svg>
     <textarea value={Data.text}  placeholder='Type a message' style={{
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
    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="white" className="bi bi-send" viewBox="0 0 16 16">
   <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
 </svg>
    </div>
   </section>
 </div>
 
   </>
 
  )
}

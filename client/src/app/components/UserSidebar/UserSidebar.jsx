import { AuthContext } from "@/app/context/AuthContext";
import { MessageContext } from "@/app/context/MessageContext";
import { SidebarContext } from "@/app/context/SidebarContext";
import { useSocket } from "@/Utils/Socket";
import { useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";

export const UserSidebar = ({setShowchats}) => {
  const { getUserForSidebar, AuthData } = useContext(AuthContext);
  const { Sidebardispatch, UserSidebarData } = useContext(SidebarContext);
  const { reciverdispatch, msgdispatch, GetMessage } =
    useContext(MessageContext);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const { socket, onlineUsers } = useSocket();
  const [hover,Sethover] = useState()
  const router = useRouter()

  async function UserForSidebar() {
    try {
      const data = await getUserForSidebar(AuthData);
      if (data) {
        Sidebardispatch({
          type: "Siderbar_Data",
          payload: data,
        });
      }
      setIsDataLoaded(true);
    } catch (error) {
      console.log(error);
    }
  }

  async function GETMESSAGES(authdata, val) {
    try {

      msgdispatch({
        type: "Get_Message",
        payload: "",
      });
      let data = await GetMessage(authdata, val);
      if (data) {
        msgdispatch({
          type: "Get_Message",
          payload: data,
        });
      }
    } catch (error) {
      console.log(error);
    }
  }

  function ReciverDataHandler(authdata, val,id) {
    try {
      Sethover(id)
      reciverdispatch({
        type: "Provider_Data",
        payload: val,
      });

      setShowchats(false)

       GETMESSAGES(authdata, val);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    UserForSidebar();
  }, []);



  return (
    <div
      className="d-flex flex-column border border-dark"
      style={{
        width: "25%",
        height: "100vh",
        overflowY: "scroll",
        backgroundColor: "#0f111a",
        color: "white",
        scrollbarWidth: "none",
      }}
    >
      <div className="d-flex justify-content-between" style={{ padding: "1rem",backgroundColor:"#090e19" }}>
        <h2 style={{ color: "#FFFFFF" }}>Chats</h2>
        <img
              src={AuthData.ProfilePicture
                || "https://via.placeholder.com/30"}
              alt="Profile"
              className="rounded-circle"
              width="40"
              height="40"
              style={{ marginRight: "1rem",cursor:"pointer" }}
              onClick={()=>{
                router.push("/pages/Profile")
              }}
            />
      </div>

      <div>
      {!isDataLoaded?<div className="d-flex justify-content-center  align-items-center"
    style={{
      flex: 1,
      overflowY: "auto",
      padding: "1rem",
      backgroundColor:"transparent"
    }}><h1 style={{color:"white"}}>Loading ....</h1></div>:UserSidebarData.filteredUser?.map((user, id) => (
    <div
      key={id}
      className="d-flex align-items-center p-3 mt-2"
      style={{
        backgroundColor:hover==id?"#0f172a":"#0b101d",
        // borderRadius: "10px",
        boxShadow:hover==id?"0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)":"none",
        border:hover==id?"3px solid black":"none",
        cursor: "pointer",
        marginBottom: "10px",
        width: "363px",
      }}
      onClick={() => ReciverDataHandler(AuthData, user,id)}
    >
      <div className="position-relative">
        <img
          src={user.ProfilePicture || "https://via.placeholder.com/30"}
          alt="Profile"
          className="rounded-circle"
          width="40"
          height="40"
          style={{ marginRight: "1rem" }}
        />
        {onlineUsers.includes(user?._id) && (
          <span
            className="position-absolute bg-success rounded-circle border border-white"
            style={{
              width: "12px",
              height: "12px",
              bottom: "0",
              right: "15px",
            }}
          ></span>
        )}
      </div>

      <h4 style={{ color: "white" }}>{user.username}</h4>
    </div>
  ))}
</div>
    </div>
  );
};

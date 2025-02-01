import { AuthContext } from '@/app/context/AuthContext'
import { MessageContext } from '@/app/context/MessageContext';
import { SidebarContext } from '@/app/context/SidebarContext'
import React, { useContext, useEffect, useState } from 'react'

export const UserSidebar = () => {
  const { getUserForSidebar, AuthData } = useContext(AuthContext);
  const { Sidebardispatch, UserSidebarData } = useContext(SidebarContext);
  const {reciverdispatch,msgdispatch,GetMessage} = useContext(MessageContext)
  const [isDataLoaded, setIsDataLoaded] = useState(false);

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

  async function GETMESSAGES(authdata,val) {
    try {

        let data =await GetMessage(authdata,val)

        if(data){
            msgdispatch({
                type:"Get_Message",
                payload:data
            })

        }
        
    } catch (error) {
        console.log(error);
    }
  }

  function ReciverDataHandler(authdata,val){
    try {
        reciverdispatch({
            type:"Provider_Data",
            payload:val
        })

        GETMESSAGES(authdata,val)

    } catch (error) {
        console.log(error);
    }
  }

  useEffect(() => {
    UserForSidebar();
  }, []);

  if (!isDataLoaded) {
    return <p>Loading...</p>; 
  }

  console.log(UserSidebarData);
  

  return (
    <div
      className="d-flex flex-column border border-dark"
      style={{
        width: "25%",
        height: "100vh",
        overflowY: "scroll",
        backgroundColor: "#121212",
        color: "white",
        scrollbarWidth: "none",
      }}
    >
      <div style={{ padding: "1rem" }}>
        <h2 style={{ color: "#FFFFFF" }}>Chats</h2>
      </div>

      <div>
        {UserSidebarData.filteredUser?.map((user, id) => (
          <div
            key={id}
            className="d-flex align-items-center p-3"
            style={{
              backgroundColor: "#1F1F1F",
              borderRadius: "10px",
              cursor: "pointer",
              marginBottom: "10px",
              width:"370px"
            }}
            onClick={() => ReciverDataHandler(AuthData, user)}
          >
            <img
              src={user.profilepic || "https://via.placeholder.com/30"}
              alt="Profile"
              className="rounded-circle"
              width="40"
              height="40"
              style={{ marginRight: "1rem" }}
            />
            <h4 style={{ color: "white" }}>{user.username}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

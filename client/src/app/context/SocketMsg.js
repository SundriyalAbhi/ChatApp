import { useContext, useEffect } from "react";
import { useSocket } from "./socket";
import { MessageContext } from "./MessageContext";

const SoketMsg = () => {
const { msgdispatch, MessageData } = useContext(MessageContext)
  const { socket, onlineUsers } = useSocket();

  // useEffect(() => {
  //   if (!socket) return;

  //   const handleNewMessage = (newMessage) => {
  //     console.log("jjjjjj");
      
  //     msgdispatch({
  //       type: "Get_Message",
  //       payload: { ...MessageData, newMessage },
  //     });
  //   };

  //   socket.on("newMessage", handleNewMessage);

  //   // Cleanup on unmount
  //   return () => {
  //     socket.off("newMessage", handleNewMessage);
  //   };
  // }, [socket, msgdispatch, MessageData]);

  return (
    <div>
      <h2>Messages Component</h2>
    </div>
  );
};

export default SoketMsg;

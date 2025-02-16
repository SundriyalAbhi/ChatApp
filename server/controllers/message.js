const Message = require("../models/message");
const User = require("../models/user");
const { getReceiverSocketId, io } = require("../SOCKETIO/socketio");




exports.getMessages = async(req,res)=>{
    try {

        const {id:userToChatId} = req.params
        const myId = req.userId

        const messages = await Message.find({
            $or:[
                {senderId:myId,reciverId:userToChatId},
                {senderId:userToChatId,reciverId:myId},
            ],
        })
        
        res.send({messages,msg:"your messages"})
    } catch (error) {
        console.log(error);
        res.status(500).send({error:"Internal server error"})
    }
}

exports.sendMessage = async(req,res)=>{
    try {
        const {text,image,MsgStatus} = req.body
        const {id:reciverId} = req.params
        const senderId = req.userId
        const reciverName = await User.findOne({_id:reciverId})
        const NewMessage = new Message({
            text,
            image,
            reciverId,
            senderId,
            MsgStatus
        })

        await NewMessage.save()
        const reciverSocketId = getReceiverSocketId(reciverId)
        if(reciverSocketId){
            io.to(reciverSocketId).emit("newMessage",{Msg:NewMessage,Name:reciverName.username})
        }

        res.status(201).send({NewMessage,msg:"Message Send"})
    } catch (error) {
        console.log(error);
        res.status(500).send({error:"Internal server error"})
    }
}

exports.MessageStatus = async (req, res) => {
    try {
        const { sendby, status,reciveby } = req.body;

        console.log("Request Body:", req.body);
        
        const messages = await Message.find({ senderId: sendby });
        // console.log("Matching Messages:", messages);

        // if (messages.length === 0) {
        //     return res.status(404).send({ error: "No messages found for this ID with status 'Sent'" });
        // }

       if(status=="Received"){
        await Message.updateMany(
            { reciverId: sendby, MsgStatus: "Sent" },
            { $set: { MsgStatus: "Received" } }
        );
       }

        // Update from "Received" to "seen"
       if(status=="seen"){
        await Message.updateMany(
            { senderId: sendby,reciverId:reciveby, MsgStatus: "Received" },
            { $set: { MsgStatus: "seen" } }
        );
       }
       const updatestatus =  await Message.find({ senderId: sendby });
        res.send({ updatestatus, msg: "Status Updated" });
    } catch (error) {
        console.error("Error updating status:", error);
        res.status(500).send({ error: "Failed to update message status" });
    }
};

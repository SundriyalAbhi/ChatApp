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
        const {text,image} = req.body
        const {id:reciverId} = req.params
        const senderId = req.userId
        const reciverName = await User.findOne({_id:reciverId})
        const NewMessage = new Message({
            text,
            image,
            reciverId,
            senderId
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
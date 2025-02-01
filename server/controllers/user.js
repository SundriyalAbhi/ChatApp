const User = require("../models/user");

exports.getUserForSidebar = async(req,res)=>{
    try {
        const loggedInUserId = req.userId
        const filteredUser = await User.find({_id:{$ne:loggedInUserId}})
        console.log(loggedInUserId);
        
        res.status(200).send({filteredUser,msg:"UserForSidebar"})
    } catch (error) {
        console.log(error);
        res.status(500).send({error:"Internal server error"})
    }
}

exports.getSuggestions = async(req,res)=>{
    try {
        const {userId} = req;
        const user = await User.findOne({_id:userId})
        const suggestion = await User.find({
            _id:{$nin:userId},
            _id:{$nin:user.friendRequestSent},
            _id:{$nin:user.friendRequestReceived}
        })
        res.send(suggestion)
    } catch (error) {
        console.log(error);
    }
}

exports.sendFriendRequest =async (req,res)=>{
    try {
        const {reciverId} = req.query;
        const {userId} = req;

        await User.findByIdAndUpdate(userId,{
            $push:{friendRequestSent:reciverId}
        })

        await User.findByIdAndUpdate(reciverId,{
            $push:{friendRequestSent:userId}
        })

     res.send("Sent!")
    } catch (error) {
        console.log(error);
    }
}

exports.acceptFriendRequest = async(req,res)=>{
    try {
        const {senderId} = req.query;
        const {userId} = req;
        

        await User.findByIdAndUpdate(senderId,{
            $pull:{friendRequestSent:userId}
        })

        await User.findByIdAndUpdate(userId,{
            $pull:{friendRequestSent:senderId}
        })

        res.send("Added")

    } catch (error) {
        console.log(error);
    }
}
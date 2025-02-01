const { default: mongoose } = require("mongoose");

const UserSchemac= mongoose.Schema({
    username:{
      type:String,
      required:true
    },

    email:{
        type:String,
        required:true
    },

    password:{
        type:String,
        required:true
    },

    ProfilPic:{
        type:String
    },

    verify:{
        type:Boolean,
        default:false
    },
    verificationtoken:{
        type:String
    },
    friends:{
        type:Array,
        default:[]
    },
    friendRequestSent:{
        type:Array,
        default:[]
    },
    friendRequestReceived:{
        type:Array,
        default:[]
    }

},{timestamps:true});

const User = mongoose.model("User",UserSchemac)
module.exports = User
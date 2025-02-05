const express = require("express")
const { getprofile, deleteaccount, updateprofile} = require("../controllers/profile")
const profileRouter = express.Router()

profileRouter.get("/getprofile/:id",getprofile)
profileRouter.delete("/deleteprofile/:id",deleteaccount)
profileRouter.put("/updateprofile/:id",updateprofile)



module.exports = profileRouter
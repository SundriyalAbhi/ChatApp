const express = require("express")
const bodyparser = require("body-parser")
const cors = require("cors")
const morgan = require("morgan")
const dotenv = require("dotenv")
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const { connectdb } = require("./Config/db")
const AuthRouter = require("./routes/auth")
const MessageRouter = require("./routes/message")
const app = express()
dotenv.config({path:"./Config/config.env"})
app.use(
  cors({
    origin: "https://chat-app-rho-gray.vercel.app", 
    methods: ["GET", "POST"],
    credentials: true,
  })
);
app.use(bodyparser.json({
    limit:"30mb"
}))
app.use(morgan("dev"))
connectdb()

app.get("/",(req,res)=>{
  try {
      res.send("Hello")
  } catch (error) {
      console.log(error);
  }
})
app.use("/auth",AuthRouter)
app.use("/message",MessageRouter)
const server = createServer(app)
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_PORT || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
  pingTimeout: 60000,
  pingInterval: 25000,
});

io.on("connection",(socket)=>{
  console.log("user is connected",socket.id);
  io.on("disconnected",()=>{
    console.log("user is disconnected");
  })
})
server.listen(process.env.PORT,()=>{
    console.log("server is running");
})
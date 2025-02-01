import { baseURL } from "./Utils";

const { io } = require("socket.io-client");

export const socket = new io(process.env.NEXT_PUBLIC_API_URL||"http://localhost:8087")
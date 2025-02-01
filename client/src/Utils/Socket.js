import { baseURL } from "./Utils";

const { io } = require("socket.io-client");

export const socket = new io(baseURL||"http://localhost:8087")
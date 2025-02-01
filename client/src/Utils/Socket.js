const { io } = require("socket.io-client");

export const socket = new io("http://localhost:8087")
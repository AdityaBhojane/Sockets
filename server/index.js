import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// phase one
io.on("connection", (socket) => {
  socket.on("client-message", (msg) => {
    console.log("client", msg);
    // send to only client
    // socket.emit('server-message',`server ${msg}`)

    // sent to everyone expect client
    // socket.broadcast.emit('server-message',`server ${msg}`)

    // send to everyone including client
    io.emit("server-message", `server ${msg}`);
  });

  // rooms
  socket.on("join-room", (roomName) => {
    socket.join(roomName);
    // console.log(`${socket.id} join room ${roomName}`);
    // send to everyone expect client that user is joined
    socket.to(roomName).emit("message", `${socket.id} join ${roomName}`);
  });

  socket.on('leave-room',(roomName)=>{
    socket.leave(roomName);
    console.log('left')
    socket.to(roomName).emit("message",`someone left the room`)
  })

  socket.on("send-message", ({ room, message }) => {
    // send to everyone 
    io.to(room).emit("message", `${socket.id}: ${message}`);
    // send to everyone expect sender
    // socket.to(room).emit('message', `${socket.id}: ${message}`);
  });


// we can see rooms
//   io.of("/").adapter.rooms.forEach((sockets, roomName) => {
//     console.log(sockets), console.log(roomName);
//   });
 
  socket.on("disconnect", () => { 
    console.log("dc");
  });
});

// socket.emit(event, data)	              Only the current client
// io.emit(event, data)                   All clients globally
// io.to(room).emit(event, data)	      All clients in a room (incl. sender)
// socket.to(room).emit(event, data)	  All others in the room (excl. sender)
// socket.broadcast.emit(...)	          All other clients globally

app.get("/ping", (req, res) => {
  res.status(200).json({
    message: "pong",
  });
});

server.listen(3001, () => {
  console.log("server is running...");
});

import { useState } from "react";
import { useEffect } from "react";
import { io } from "socket.io-client";
const socket = io(`ws://localhost:3001/`);

export default function App() {
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [chat, setChat] = useState([]);

  // Phase one
  // useEffect(() => {
  //   socket.on("server-message", (msg) => {
  //     console.log(msg);
  //     setChat((pre) => [...pre, msg]);
  //   });
  //   return () => socket.disconnect();
  // }, []);


  // Phase two
  useEffect(() => {
    socket.on("message", (msg) => {
      console.log(msg);
      setChat((pre) => [...pre, msg]);
    });
    return () => socket.disconnect();
  }, []);





  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          margin: "50px",
          gap: "10px",
        }}
      >
        <input
          type="text"
          value={room}
          placeholder="join room"
          onChange={(e) => setRoom(e.target.value)}
        />
        <input
          type="text"
          value={message}
          placeholder="send message"
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          onClick={() => {
            socket.emit("join-room", room);
          }}
        >
          Join
        </button>
        <button
          onClick={() => {
            // socket.emit("client-message", message);
            socket.emit("send-message", {room,message});
          }}
        >
          send
        </button>
        <button
          style={{
            backgroundColor:"red",
            border:"none",
            borderRadius:"5px"
          }}
          onClick={() => {
            socket.emit("leave-room", room);
          }}
        >
          leave room
        </button>
      </div>
      <div style={{padding:'5px'}}>
        {chat.map((item, index) => (
          <p style={{ padding: "5px" }} key={index}>
            {item}
          </p>
        ))}
      </div>
    </>
  );
}

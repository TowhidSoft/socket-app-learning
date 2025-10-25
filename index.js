const express = require("express");
const { createServer } = require("http");
const path = require("path");

const app = express();
const expressServer = createServer(app);


const {Server} = require('socket.io');
const io = new Server(expressServer);

io.on('connection', (socket) => {
    console.log("New User Connected", socket.id)
    console.log("Server location :", socket.handshake.headers.host)

    // setTimeout(()=>{
    //     socket.send("Learn Socket.io With Rabbil Hasan (Server-->Client)")
    // }, 10000)


    // setInterval(()=>{
    //     let d = new Date();
    //     let t = d.getTime();
    //     socket.send(t);
    // },10)


    // setInterval(()=>{
    //     let d = new Date();
    //     let t = d.getTime();
    //     socket.emit("MyEvent",t);
    // },10)

    socket.on('message', (msg)=>{
        console.log(msg)
    })

})



app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

expressServer.listen(3000, () => {
  console.log("Server Run @ 3000");
});
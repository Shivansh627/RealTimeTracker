const express = require("express");
const app = express();
const http = require("http")
const socketio = require("socket.io")
const path = require("path");

const server = http.createServer(app)
const io = socketio(server)

const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
    socket.on("sendLocation", (data) => {
        io.emit("receive-location", {id: socket.id , ...data});
    })
    socket.on("disconnect", () => {
        io.emit("userDisconnected", {id: socket.id});
    })
})

app.get("/", (req, res) => {
  res.render("index");
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

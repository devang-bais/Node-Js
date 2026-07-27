const http = require("http");
const fs =  require("fs");
const url =  require("url");
const express = require("express");
const app = express();
app.get("/", (req,res)=>{
  return req.send("Hey wlcm to home page");
});
app.get("/about",(req, res)=> {
  return req.send("Helllo from the about page");
})

// const server= http.createServer(app);
// server.listen(8000,()=> console.log("Server started"));

// other method to listen
app.listen(8000,()=> {console.log(Server Started)});

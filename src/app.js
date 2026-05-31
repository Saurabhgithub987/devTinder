console.log("Heelo I am here");
const express = require("express");
const app = express();


// It will run in all user
// app.use((req,res)=>{
//     console.log("It will run on server");
// });

// It will run on test url
app.use("/test",(req,res)=>{
    res.send("It will run on server");
});

// It will run on hello url
app.use("/hello",(req,res)=>{
    res.send("It will run on server");
});


// Now I am creating server
app.listen(7777, ()=>{console.log("Server s successfully running on port 7777")});
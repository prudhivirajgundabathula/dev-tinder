const express = require('express');
const app = express();

app.get('/test',(req, res)=>{
    res.send("Hello test server");
})

app.get('/hello', (req, res)=>{
    res.send("hello hello hello")
})

app.listen(5000, ()=>{
     console.log("server listening successfully")
});
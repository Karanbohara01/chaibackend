const express = require("express")
const app = express()
// const port = 3000
// const dotenv = require("dotenv")
// dotenv.config()

require('dotenv').config()


app.get('/',(req,res)=>{
    res.send("Hello, World")
    console.log('hello ji');
})

app.get('/twitter',(req,res)=>{
    res.send("This is twitter")

})

app.get('/login',(req,res)=>{
    res.send('<h1>Please login</h1>')
})

app.listen(process.env.PORT || 3000,()=>{
    console.log(`Example app listening on port ${process.env.PORT || 3000}`)
})
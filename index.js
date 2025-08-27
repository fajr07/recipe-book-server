require('dotenv').config()
const express=require('express')
const cors=require('cors')
const router=require('./router')
require('./config/connection')

const cookBookServer=express()

cookBookServer.use(cors())
// application specific middleware
cookBookServer.use(express.json())
cookBookServer.use(router)

const PORT=3000 || process.env.PORT

cookBookServer.listen(PORT,()=>{
    console.log(`cook-book-server started running at PORT:${PORT}...and waiting for client request`);
    
})

cookBookServer.get('/',(req,res)=>{
    res.status(200).send(`<h1 style="color:red">cook-Book-Server started running</h1>`)
})
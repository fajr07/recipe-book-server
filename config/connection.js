const mongoose=require('mongoose')

const connectionString=process.env.connectionString

mongoose.connect(connectionString).then((res)=>{
    console.log("database connected successfully");
    
}).catch((err)=>{
    console.log(err,"database connection failed");
    
})
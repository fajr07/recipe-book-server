const users=require('../Model/userModel')
const bCrypt=require('bcrypt')
const jwt=require('jsonwebtoken')


// register
exports.registerController=async(req,res)=>{
    console.log("inside register controller");

    const{name,email,password}=req.body
    

    try{
        const existingUser=await users.findOne({email})
        if(existingUser){
            res.status(406).json("user already exist")
        }else{
            const encryptedPassword=await bCrypt.hash(password,10)
            const newUser=new users({
                name,email,password:encryptedPassword,profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    }catch(err){
        res.status(401).json(err)
    }
}


// login

exports.loginController=async(req,res)=>{
    console.log("inside login function");
    const {email,password}=req.body

    try{
        const existingUser=await users.findOne({email})
        if(existingUser){
            let isMatch=await bCrypt.compare(password,existingUser.password)
            if(existingUser.password==password||isMatch){
                const token=jwt.sign({userId:existingUser._id},process.env.jwt_secret)
            res.status(200).json({
                existingUser,token
                })
            }else{
                res.status(404).json("invalid password")
            }
        }else{
            res.status(404).json("invalid email")
        }
    }catch(err){
        res.status(401).json(err)
    }
    
}

// getAllUsers
exports.getAllUsers=async(req,res)=>{
    console.log('inside get all users');
    try{
        const existingUser=await users.find().skip(1)
        res.status(200).json(existingUser)
    }catch(err){
        res.status(401).json(err)
    }
    
}
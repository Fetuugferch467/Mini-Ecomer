const User =require("../models/User");
const jwt =require("jsonwebtoken");
const bcrypt = require("bcrypt")
const dotenv = require("dotenv");

dotenv.config();

const secretKey = process.env.WHATISYOURID;




const userRegister =async(req,res)=>{
  const {username,  address,email,password,phone} = req.body
  try{
   const userEmail = await User.findOne({email});
   if(userEmail){
    return res.status(400).json("email already exit")
   }
   const hashedPassword = await bcrypt.hash(password,10);
   const newUser = new User({
    username,
    address,
    email,
    password:hashedPassword,
    phone
   });
   await newUser.save();
   res.status(201).json({message:"Vendor registered sucessfully"});
   
   console.log("registered")
  }catch(error){
    res.status(500).json({message:"internal server error"})
    console.log("error",error)

  }

}


const userLogin = async(req,res)=>{
  const {email,password}= req.body;
  try{
    const user = await User.findOne({email});
    if(!user || !(await bcrypt.compare(password,user.password))){
      return res.status(401).json({error:"Invalid username or password"})
    }
    const token = jwt.sign({userId:"user._id"},secretKey,{expiresIn:"1h"});
    res.status(201).json({sucess:"Login sucessfull",token})
    console.log("login sucessful",token)

  }catch(error){
    res.status(500).json({error:"internal error"})
    console.log(error,"server error")
  }
}
module.exports = {userRegister,userLogin}
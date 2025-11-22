const express =require("express");
const dotenv = require("dotenv")
const mongoose = require("mongoose")
const userRoutes =require("./Routes/userRoutes");
const bodyparser = require("body-parser");
const cors = require("cors")
const cartRoutes = require("./Routes/cartRoutes")


const app = express();
const PORT= process.env.PORT||4002
dotenv.config();
app.use(cors())


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("connected to the database")
}).catch((error)=>{
  console.log("error",error)
})
app.use(bodyparser.json());
app.use("/user",userRoutes)
app.use("/cart",cartRoutes);


app.listen(PORT,()=>{
  console.log(`server started at ${PORT}`)
})

app.use("/home",(req,res)=>{
  res.send("<h1>Welcome to buynew</h1>")
})
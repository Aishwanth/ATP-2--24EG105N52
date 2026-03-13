import exp from 'express'
import { connect } from 'mongoose' 
import { userAPP } from './APIs/userAPI.js'
import { productApp } from './APIs/productAPI.js'
import cookieParser from 'cookie-parser'

const app=exp()

app.use(exp.json())
app.use(cookieParser())
app.use("/user-api",userAPP)
app.use("/product-api",productApp)
const port=3000

async function connectDB() {
    try{
        await connect("mongodb://localhost:27017/mydb2");
        console.log("DB connected");
        app.listen(port,()=>console.log(`server listening to port ${port}...`))

    }catch(err){
        console.log("error in DB connectin:",err);
        
    }
    
}
connectDB()
// error handling midleware
app.use((err,req,res,next)=>{
    if(err.name==="ValidationError"){
        return res.status(400).json({message:"error occurred",err})
    }
})

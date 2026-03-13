import exp from "express"
import { userModel } from "../models/UserModel.js";
import { compare, hash } from "bcryptjs";
import jwt from "jsonwebtoken"
import { verifytoken } from "../middleware/verify.js";
import { config } from "dotenv";
const {sign}=jwt
export const userAPP=exp.Router()
config();
userAPP.post("/auth",async(req,res)=>{
    const {email,password}=req.body;
    //verify email
    let user=await userModel.findOne({email:email})
    // if email not existed
    if(user===null){
        return res.status(400).json({message:"invalid email"})
    }
    let result=await compare(password,user.password)
    if(result===false){
        return res.status(400).json({message:"invalid password"})
    }
    //if passwords are matched
   //create token(jsonwebtoken-jwt-jaat)
   const signedToken=sign({email:user.email},"abcdef",{expiresIn:400})
   //send token to res
   res.cookie("token",signedToken,{
    httpOnly:true,
    sameSite:"lax",
    secure:false
   })
   res.status(200).json({message:"login success"});
})



// define user rest api
// define user REST api routes
userAPP.post("/users", async (req,res)=>{
    // get new user obj from req
    const newUser= req.body;
    
    // hash the password
     const hashedpassword=await hash(newUser.password,10);
     newUser.password=hashedpassword;
    const newUserDocument = new userModel(newUser);
    // save
  const result=  await newUserDocument.save();
  console.log(result);
//   send res
   res.status(201).json({message:"user created"});

}
);


userAPP.get("/users",verifytoken,async(req,res)=>{
        //read user email from req
        const emailofuser= req.user?.email;

        let userList= await userModel.findOne({email:emailofuser}).populate("cart.product")
        if(!userList){
            return res.status(404).json({message:"user not found"})
        }
        res.status(200).json({message:"user",payload:userList})
});



userAPP.get("/users/:id",async(req,res)=>{
        const uid=req.params.id;
        const userobj= await userModel.findById(uid)
        res.status(200).json({message:"user",payload:userobj})
})

userAPP.put("/users/:id",async(req,res)=>{
    const modifiedUser=req.body;
    const uid=req.params.id;
   const updatedUser=await userModel.findByIdAndUpdate(uid,{$set:{...modifiedUser} },
    {new:true,runValidators:true})
   res.status(200).json({message:"user modified",payload:updatedUser})
})

userAPP.delete("/users/:id",async(req,res)=>{
    const deleteuser=req.params.id;
    const deluser= await userModel.findByIdAndDelete(deleteuser)
    if(deleteuser===null){
        return res.status(404).json({message:"user not found"})
    }
      res.status(200).json({message:"user deleted",deluser})
})

/*
userAPP.put("/cart/product-id/:pid",verifytoken,async(req,res)=>{
    //get product id from url param
    let productId=req.params.pid;
    //get current user detsils
    const emailofuser= req.user?.email
   
    //add product to cart
    let result= await userModel.findOneAndUpdate({email:emailofuser},{$push:{cart:{product:productId}}})
    if(!result){
        return res.status(404).json({message:"user not found"})
    }
    res.status(200).json({message:"product added to cart "})
    
})*/

userAPP.put("/cart/product-id/:pid",verifytoken,async(req,res)=>{
    //get product id from url param
    let productId=req.params.pid;
    //get current user detsils
    const emailofuser= req.user?.email
   
    //add product to cart
    let result= await userModel.findOneAndUpdate({email:emailofuser},{$push:{cart:{product:productId}}})
    if(!result){
        return res.status(404).json({message:"user not found"})
    }
    res.status(200).json({message:"product added to cart "})
    
})
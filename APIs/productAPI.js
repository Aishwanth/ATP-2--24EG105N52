/*2. REST API with below operations
        a. Create product
        b. Read all products
        c. Read a product by productId
        d. Update a product by productId
        e. Delete a product by productId*/ 
import exp from "express";
import { productModel } from "../models/productModel.js";
export const productApp=exp.Router()

// defining product apis
    // create new route

    productApp.post("/products",async(req,res)=>{
        const newProduct=req.body

        const newProductDocument =new productModel(newProduct)

        const result= await newProductDocument.save()
        console.log(result);
        //send res
        res.status(201).json({message:"product created"});

    })

    productApp.get("/products",async(req,res)=>{
        let productlist= await productModel.find()
        res.status(200).json({message:"all products",payload:productlist})
    })
    productApp.get("/products/:id",async(req,res)=>{
        let pid=req.params.id
        let productobj = await productModel.findById(pid)
        res.status(200).json({message:"product",payload:productobj})
    })

    productApp.put("/products/:id",async(req,res)=>{
        let productmodi=req.body
        let pid=req.params.id
        let modifiedproduct= await productModel.findByIdAndUpdate(pid,{$set:{...productmodi}},
            {new:true})
            res.status(200).json({message:"product updated",payload:modifiedproduct})
    })

    productApp.delete("/products/:id",async(req,res)=>{
        let pid=req.params.id
        const deleteproduct=await productModel.findByIdAndDelete(pid)
        res.status(200).json({message:"deleted product",payload:deleteproduct})
    })    


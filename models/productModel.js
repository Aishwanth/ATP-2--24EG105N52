/*Create Product REST API with below features
1. Product document structure
        a.productId (required)
        b.productName(required)
        c.price(required, min price 10000 and max price 50000)
        d.brand(required)
2. REST API with below operations
        a. Create product
        b. Read all products
        c. Read a product by productId
        d. Update a product by productId
        e. Delete a product by productId*/ 
import { model, Schema } from "mongoose";

const productschema=new Schema({
    productId:{
        type:Number,
        required:[true,"required productID"]
    },
    productName:{
        type:String,
        required:[true,"required name"]
    },
    productPrice:{
        type:Number,
        required:[true],
        min:[10000,"minium price 10000"],
        max:[50000]
    },
    productBrand:{
        type:String,
        required:[true,"brand is required"]
    }

},{
    versionKey:false,
    timestamps:true
})
export const productModel = model("product",productschema)
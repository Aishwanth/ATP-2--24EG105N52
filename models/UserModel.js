import { Schema,Types,model} from "mongoose"


const cartschema= new Schema({
    product:{
        type:Types.ObjectId,
        ref:"product"
    },
    count:{
        type:Number,
        default:1
    }
})

//create user schema(username,passward,email,age)
const userSchema = new Schema({
    //structure of usre resorce
    username:{
        type:String,
        required:[true,"User name is required"],
        minlength:[4,"min length 4"],
        maxlength:[20]
    },
    password:{
        type:String,
        required:[true,"passward required"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email already exist"]
    },
    age:{
        type:Number,

    },
    cart:[cartschema]

},{
    versionKey:false,
    timestamps:true
});
// generate  userModel
export const userModel=model("user",userSchema)


import  jwt from 'jsonwebtoken'
const {verify}=jwt
export function verifytoken(req,res,next){

//token verification logic
    const token = req.cookies?.token;
    //if req from unauthorised users
    if(!token){
        return res.status(401).json({message:"plz login"})
    }
try{
//if token is existed
const decodedtoken=verify(token,'abcdef')
console.log(decodedtoken)
req.user=decodedtoken;
next();

}catch(err){
res.status(401).json({message:"session expired.plz relogin"})
}
}
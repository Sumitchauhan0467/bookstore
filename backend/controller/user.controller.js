import User from "../modal/user.modal.js";
import bcrypt from "bcrypt"
export const signup= async (req,res)=>{
try {
    const{fullname,email,password}=req.body
    const user=  await User.findOne({email})
    if(user){
        return res.status(400).json({message:"User already exist"})
    }
    const hashPassword= await bcrypt.hash(password,10)
    const createdUser=new User({
      fullname,email,password:hashPassword
    })
    await createdUser.save()
res.status(201).json({message:"user created successful",user:{
_id:createdUser.id,
fullname:createdUser.fullname,
email:createdUser.email}})
} catch (error) {
    console.log("Error",error.message)
    res.status(500).json({message:"internal server error"})
}
}
export const login=async(req,res)=>{
    try {
        const {email,password}=req.body
        const user = await User.findOne({email})
        const isMatch= await bcrypt.compare(password,user.password)
        if(!password||!isMatch){
            return res.status(400).json({message:"invalid credentials"})
        }else{
            res.status(200).json({message:"Login successful",user:{
                _id:user.id,
                fullname:user.fullname,
                email:user.email
            }})
        }
    } catch (error) {
        consoler.log("Error",error)
    }
}
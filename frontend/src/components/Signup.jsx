import React from 'react'
import { json, Link,  useLocation, useNavigate } from 'react-router-dom'
import Login from './Login'
import { useForm } from "react-hook-form"
import axios from "axios"
import toast from 'react-hot-toast'
import Course from './Course'
import { useAuth } from '../context/Authprovider'
function Signup() {
  const location=useLocation()
  const navigate=useNavigate()
  const from=location.state?.from.pathname || "/"
    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm()
    
      const onSubmit = async (data) => {
const userInfo ={
  fullname:data.fullname,
  email:data.email,
  password:data.password
}
 await axios.post("http://localhost:4001/user/signup",userInfo)
 .then((res)=>{
  console.log(res.data)
  if(res.data){
    toast.success("SignUp successful")
    navigate(from,{replace:true})
  }
  localStorage.setItem(Users,JSON.stringify(res.data.user))
 } ).catch((error)=>{
  if(error.response)
    toast.error ("Error:" +error.response.data.message)
 } )   
}
  return (
    <div className='flex items-center justify-center h-screen dark:border-white'>
     <div  className="w-[600px] ">
  <div className="modal-box dark:bg-slate-900">
    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
      {/* if there is a button in form, it will  close the modal */}
      <Link to={"/"} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
    
    <h3 className="font-bold text-lg">SignUp!</h3>
    {/* username */}
    <div className='mt-4 space-y-2'>
    <span>
        Username
        <br />
        <input type="Text" placeholder='enter your Username' className='outline-none w-80 px-3 py-1 border rounded-md dark:text-black' {...register("fullname", { required: true })} />
        <br />
        {errors.fullname && <span className='text-red-500'>This field is required</span>}
    </span>
</div>

    {/* email */}
<div className='mt-4 space-y-2'>
    <span>
        Email
        <br />
        <input type="email" placeholder='enter your Email' className='outline-none w-80 px-3 py-1 border rounded-md dark:text-black' {...register("email", { required: true })} />
        <br />
        {errors.email && <span className='text-red-500'>This field is required</span>}
    </span>
</div>
{/* password */}
<div className='mt-4 space-y-2'>
    <span>
      Password
        <br />
        <input type="Password" placeholder='enter your Password' className='outline-none w-80 px-3 py-1 border rounded-md dark:text-black' {...register("password", { required: true })} />
        <br />
        {errors.password && <span className='text-red-500'>This field is required</span>}
    </span>
</div>
{/* button */}
<div className='flex justify-around mt-4'><button className='bg-pink-500 text-white px-3 py-1 rounded-md hover:bg-pink-700 dark:text-black'>SignUp</button> <p>Have account?<button className='underline text-blue-800 cursor-pointer'  onClick={()=>
      document.getElementById("my_modal_3").showModal()}>LogIn</button><Login/></p></div>
     
  </form>
  </div>
</div>
    
    </div>
  )
}

export default Signup

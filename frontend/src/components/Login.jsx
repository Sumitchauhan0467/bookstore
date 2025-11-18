import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"
import axios from 'axios'
import toast from 'react-hot-toast'
function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm()
    
      const onSubmit = async (data) => {
        const userInfo ={
          // fullname:data.fullname,
          email:data.email,
          password:data.password
        }
         await axios.post("http://localhost:4001/user/login",userInfo)
         .then((res)=>{
          console.log(res.data)
          if(res.data){
            toast.success("login successful")
            document.getElementById("my_modal_3").close()
            setTimeout(()=>{
              window.location.reload();
              localStorage.setItem("Users",JSON.stringify(res.data.user))
             
            },1000)
         
        }
          
         } ).catch((error)=>{
          if(error.response)
          toast.error ("Error:" +error.response.data.message)
        setTimeout(()=>{},3000)
         } )   
        }

  return (
    <>
<dialog id="my_modal_3" className="modal">
  <div className="modal-box dark:bg-slate-900">
    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <Link to={"/"} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={()=>document.getElementById("my_modal_3").close()}>✕</Link>
   
    <h3 className="font-bold text-lg">Login!</h3>
    {/* email */}
<div className='mt-4 space-y-2'>
    <span>
        Email
        <br />
        <input type="email" placeholder='enter your Email' className='outline-none w-80 px-3 py-1 border rounded-md dark:text-black' {...register("email", { required: true })}/>
        <br />
        {errors.email && <span className='text-red-500'>This field is required</span>}
    </span>
</div>
{/* password */}
<div className='mt-4 space-y-2'>
    <span>
      Password
        <br />
        <input type="password" placeholder='enter your Password' className='outline-none w-80 px-3 py-1 border rounded-md dark:text-black'  {...register("password", { required: true })}/>
       <br />
        {errors.password && <span className='text-red-500 '>This field is required</span>}
    </span>
</div>
{/* button */}
<div className='flex justify-around mt-4'><button className='bg-pink-500 text-white px-3 py-1 rounded-md hover:bg-pink-700 dark:text-black'>Login</button> <p>Not Registered?<Link to={"/signup"} className='underline text-blue-800 cursor-pointer'>SignUp</Link></p></div>
</form>
  </div>

</dialog>

    
    </>
    )
}

export default Login

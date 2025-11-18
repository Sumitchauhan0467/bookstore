import React from 'react'
import { useAuth } from '../context/Authprovider'
import toast from 'react-hot-toast'

function Logout() {
    const [authUser,setauthUser]=useAuth()
    const handlelogout=()=>{
        try {
            setauthUser({
                ...authUser,
                user:null
             })
            localStorage.removeItem("Users")
            toast.success("logout successful")
            setTimeout(()=>{     window.location.reload()},1000)
       
        } catch (error) {
            toast.error("Error"+error.message)
        }
    }
  return (
    <div>
      <button className='px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer' onClick={handlelogout}>
      Logout
        </button>
    </div>
  )
}

export default Logout

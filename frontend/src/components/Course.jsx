import React, { useEffect, useState } from 'react'
import list from '../../public/list.json'
import axios from "axios"
import Cards from '../components/Cards'
import{Link}from "react-router-dom"
function course() {
const [book,setbook]=useState([])
useEffect(()=>{
  const getbook=async()=>{
    try {
      const res= await axios.get("http://localhost:4001/book")
      console.log(res.data)
      setbook(res.data)
    } catch (error) {
      console.log(error)
    }
 }
 getbook()
},[])
  return (
    <div className='max-w-screen-2xl mx-auto container md:px-20 px-4 dark:bg-slate-900'>
    <div className=' mt-28 justify-center item-center text-center dark:bg-slate-900'>
        <h1 className='text-2xl md:text-4xl semibold dark:bg-slate-900'> We are delighted to see you <span className='text-pink-500'>Here!:)</span></h1>
        <p className='mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae laborum pariatur omnis illum in rem dignissimos quo odit temporibus ad dolores ducimus voluptatibus, facere quod hic, alias excepturi itaque eos.</p>
       <Link to="/"> <button className='bg-pink-500 text-white px-4 py-2 rounded-md  mt-6 hover:bg-pink-700 duration-300'>Back</button></Link>
        <div className='grid grid-cols-1 md:grid-cols-4'>{book.map((item)=>(<Cards key={item.id} item={item}/>))}</div>
    </div>
    </div>
  )
}

export default course

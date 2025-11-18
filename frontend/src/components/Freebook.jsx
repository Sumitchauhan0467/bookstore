import React, { useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from '../../public/list.json'
import axios from "axios"
import Cards from './Cards';
function Freebook() {
  const [book,setbook]=useState([])
  useEffect(()=>{
    const getbook=async()=>{
      try {
        const res= await axios.get("http://localhost:4001/book")
        console.log(res.data)
        const data=res.data.filter((data) => data.category === "free")
        console.log(data)
        setbook(data)
      } catch (error) {
        console.log(error)
      }
   }
   getbook()
  },[])

    // const filterdata=list.filter((data) => data.category === "free")
    // console.log(filterdata);

    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              initialSlide: 2
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      };

  return (
    <>
    <div className='max-w-screen-2xl mx-auto container md:px-20 px-4'>
      <h1 className='font-semibold text-xl pb-2'>Free courses offered</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam mollitia inventore nihil alias nostrum possimus et, ullam ex. Eos, dolorum nulla. Placeat nisi autem ipsa consequuntur quis illum accusamus commodi!</p>
    
    <div>
    <Slider {...settings}>
        {book.map((item)=>(<Cards item={item} key={item.id}/>))}
      </Slider>
    </div>
    </div>
    </>
  )
}

export default Freebook

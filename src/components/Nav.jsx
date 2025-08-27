import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { GiShoppingBag } from "react-icons/gi";

import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';


function Nav  ()  {
  
  let {input, setInput, cate, setCate,showCart, setShowCart}=useContext(dataContext)
  useEffect(() => {
  let newList = food_items.filter((item) =>
    item.food_name.toLowerCase().includes(input.toLowerCase())
  )
  setCate(newList)
}, [input])

 let items= useSelector(state=>state.cart)
 console.log(items);
 

  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8 '>
      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl hover:bg-green-400'>
      <MdFastfood  className='w-[30px] h-[30px] text-green-500'/>
      </div>

      <form action="" className='w-[45%] h-[60%] bg-white flex items-center px-5 gap-5 rounded-md shadow-md md:w-[70%] ' 
      onSubmit={(e)=>e.preventDefault()}>
        <IoMdSearch className='text-green-500 w-[20px] h-[20px]' />
        <input type="text" placeholder='Search Items... ' className='w-[100%]  outline-none text-[16px] md:text-[20px]' 
        onChange={(e)=>setInput(e.target.value)} value={input}/>
      </form>

      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative hover:bg-green-200 cursor-pointer ' onClick={()=>{
        setShowCart(true)
      }}>
        <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>{items.length}</span>
      <GiShoppingBag className='w-[30px] h-[30px] text-green-500' />  
      </div>

    </div>
  )
}

export default Nav
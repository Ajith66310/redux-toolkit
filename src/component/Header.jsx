import React from 'react'
import { IoMdCart } from "react-icons/io";
import './Header.css'
import { useSelector } from 'react-redux';

const Header = () => {

  const {cartList} = useSelector(state => state.cart)

  const cartTotalLen = cartList.reduce((acc,value) => (acc += value.count),0)
  

  return (
   <header>
    <div className="nav">
      <div>
      <h1>Redux Toolkit</h1>
      </div>
      <div className='icon-div'>
        <p className='cart-count'>{cartTotalLen}</p>
      <IoMdCart className='icon'/>
      </div>
    </div>
   </header>
  )
}

export default Header



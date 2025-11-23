import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/Cart'
import './BeforeCart.css'

const BeforeCart = ({p}) => {

    const dispatch = useDispatch()
    
    return (

    <div className='before-cart'>
      <button onClick={()=>dispatch(addToCart({p}))}>
        AddToCart
      </button>
    </div>

  )
}

export default BeforeCart
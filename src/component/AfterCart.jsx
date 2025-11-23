import React from 'react'
import './AfterCart.css'
import { useDispatch } from 'react-redux'
import { decrement, increment } from '../redux/Cart'


const AfterCart = ({cartCount,pId}) => {
     const dispatch = useDispatch()
  return (
    <div className='increase-decrease'>
      <button onClick={()=>dispatch(decrement(pId))}>
        -
      </button>
      <p>{cartCount}</p>
      <button onClick={()=>dispatch(increment(pId))}>
        +
      </button>
    </div>
  )
}

export default AfterCart
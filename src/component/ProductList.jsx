import React, { useEffect, useRef, useState } from 'react'
import products from '../assets/api.js'
import './ProductList.css'

import CartButtons from './CartButtons.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { addjson, fetchUser } from '../redux/Cart.jsx'

const ProductList = () => {

  const {userDetails} = useSelector(state => state.cart)
  const dispatch = useDispatch()

  const [product, setProduct] = useState([])

  useEffect(() => {
    setProduct(products)
  }, [])

  const id = useRef(1)

  useEffect(() => {
    dispatch(fetchUser(id.current))
  }, [])
  

  const addToUserDetails = () => {
    dispatch(fetchUser(++id.current))
  }

  return (
    <>
      <section className='product-list'>

        <button onClick={addToUserDetails}>
          add User
        </button>

        <pre>
          {
            JSON.stringify(userDetails, undefined, 4)
          }
        </pre>

        {product?.map((p, index) => (
          <div key={index} className='product-card'>
            <img
              src={p?.image[0]}
              alt={p?.name}
              width={150}
              height={150}
            />
            <p>{p.name}</p>
            <div className='qty-price'>
              <p>{p?.quantity[0]}</p>
              <p>{p?.quantity[1]}</p>
            </div>
            <p>{p?.price}</p>
            <CartButtons p={p} />
          </div>
        ))}
      </section>
    </>
  )
}

export default ProductList

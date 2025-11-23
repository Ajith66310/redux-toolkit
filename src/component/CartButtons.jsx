import React, { useMemo } from 'react'
import AfterCart from './AfterCart'
import BeforeCart from './BeforeCart'
import { useSelector } from 'react-redux'

const CartButtons = ({ p }) => {

  const { cartList } = useSelector((state) => state.cart);
 
  const cartCount = useMemo(() => {
    return cartList?.find((item) => item?.p.id === p?.id)?.count;
  }, [cartList])
 
  return (
    <>
      {cartCount > 0 ? <AfterCart pId={p.id} cartCount={cartCount} /> : <BeforeCart p={p} />}
    </>
  )
}

export default CartButtons
import { useDispatch } from 'react-redux'
import './App.css'
import Header from './component/Header.jsx'
import ProductList from './component/ProductList.jsx'
import { useEffect } from 'react'
import { fetchUser } from './redux/Cart.jsx'

function App() {

 const dispatch = useDispatch()

 useEffect(()=>{
  dispatch(fetchUser())
 },[])

 

  return (

    <>
      <Header />
      <ProductList />
    </>


  )
}

export default App
import React, { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import { BrowserRouter as Router ,Routes , Route } from 'react-router-dom'
import ProductsDetails from './pages/ProductsDetails'
import {ToastContainer,Bounce} from 'react-toastify'
import Cart from './pages/Cart'

const App = () => {

  const [cartItems,setCartItems] = useState([])
    
  return (
    <div className='App'>
      <Router>
      <div>
        <ToastContainer position="top-center"
                        autoClose={2000}
                        hideProgressBar={true}
                        newestOnTop={false}
                        closeOnClick={false}
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="light"
                        transition={Bounce}/>
        <Header cartItems={cartItems}/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/search' element={<Home/>}/>
          <Route path='/product/:id' element={<ProductsDetails cartItems={cartItems} setCartItems={setCartItems}/>}/>
          <Route path='/cart' element={<Cart cartItems={cartItems} setCartItems={setCartItems}/>}/>
        </Routes>
      </div>
      </Router>
      <Footer/>
    </div>
  )
}

export default App
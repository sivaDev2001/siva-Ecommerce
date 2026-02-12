import React, { useEffect, useState } from 'react'

import ProductCard from '../components/ProductCard'
import { useSearchParams } from 'react-router-dom'

const Home = () =>{

  const [products,setProducts] = useState([])
  const [searchParams,setSearchParams] = useSearchParams()

  const  API_URL = import.meta.env.VITE_API_URL

  useEffect(()=>{
    fetch(API_URL+'/products?'+searchParams)
    .then(res=>res.json())
    .then(res=>setProducts(res.products))
  },[searchParams])

  

return(
   <div>

    <h1 id="products_heading">Latest Products</h1>

    <section id="products" className="container mt-5">
      <div className="row">
        {products.map((product,ind)=><ProductCard key={ind} product={product}/>)}
      </div>
    </section>
    


    </div>
)}

  


export default Home
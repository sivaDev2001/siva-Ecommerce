import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {toast,Bounce} from 'react-toastify'

const ProductsDetails = ({cartItems,setCartItems}) => {

    const [product,setProduct] = useState(null)
    const [qty,setQty] = useState(1)
    const {id} = useParams()

    const API_URL = import.meta.env.VITE_API_URL

      useEffect(()=>{
         fetch(API_URL+'/products/'+id)
        .then(res=>res.json())
        .then(res=>setProduct(res.product))
      },[])

      const increaseQty=()=>{
        if(product.stock==qty)
        {
            return
        }
        setQty(pre=>pre+1)
      }
      const decreaseQty=()=>{
        if(qty>1){
            setQty(pre=>pre-1)
        }
      }

      const addCart=()=>{
        const itemExists = cartItems.find(item=>item.product._id===product._id)
        if(!itemExists){
            const newItem={product,qty}
            setCartItems(pre=>[...pre,newItem])
            toast.success('Item Added Successfully', {
                            position: "top-center",
                            autoClose: 2000,
                            hideProgressBar: true,
                            closeOnClick: false,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                            transition: Bounce,
                            });

        }
        else{
            toast.info('Item Already Added!',{
                       position: "top-center",
                       autoClose: 2000,
                       hideProgressBar: true,
                       closeOnClick: false,
                       pauseOnHover: true,
                       draggable: true,
                       progress: undefined,
                       theme: "light",
                       transition: Bounce,
                       });
        }
      }

  return (
    product && <div className="container container-fluid">
        <div className="row f-flex justify-content-around">
            <div className="col-12 col-lg-5 img-fluid" id="product_image">
                <img src={product.images[0].image} alt="sdf" height="500" width="500" />
            </div>

            <div className="col-12 col-lg-5 mt-5">
                <h3>{product.name}</h3>
                <p id="product_id">product #{product._id}</p>

                <hr/>

                <div className="rating-outer">
                    <div className="rating-inner" style={{width:`${product.ratings/5 * 100}%`}}></div>
                </div>
           

                <hr/>

                <p id="product_price">${product.price}</p>
                <div className="stockCounter d-inline">
                    <span className="btn btn-danger minus" onClick={decreaseQty}>-</span>

                    <input type="number" className="form-control count d-inline" value={qty} readOnly />

                    <span className="btn btn-primary plus" onClick={increaseQty}>+</span>
                </div>
                 <button type="button" 
                 id="cart_btn" 
                 onClick={addCart}
                 className="btn btn-primary d-inline ml-4" disabled={product.stock==0}>Add to Cart</button>

                <hr/>

                <p>Status: <span id="stock_status" className={product.stock>0?'text-success':'text-danger'}>
                    {product.stock > 0 ? 'In Stock': 'Out Of Stock'}</span></p>

                <hr/>

                <h4 className="mt-2">Description:</h4>
                <p>{product.description}</p>
                <hr/>
                <p id="product_seller mb-3">Sold by: <strong>{product.seller}</strong></p>
				
                <div className="rating w-50"></div>
						
            </div>

        </div>

    </div>

  )
}

export default ProductsDetails
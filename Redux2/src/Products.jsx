
import "./App.css"
import {useDispatch, useSelector} from "react-redux"
import { useEffect } from "react";
import {fetchProducts} from  './Redux/productSlice.js'


export default function Product() {

const dispatch = useDispatch()
useEffect(() => {
dispatch(fetchProducts())
},[])

const productSelector = useSelector((state) => state.products.items)
console.log(productSelector)


    return (
        <>
        <div className="container" >

  {
    productSelector.length > 0 && productSelector.map((item) => (
        <div  className="Card" key={item.id} >
            <img src={item.thumbnail} alt="" />
            <div className="containt">
                <p  className="title" >{item.title}</p>
                <p className="brand" >{item.brand}</p>
                <p  className="price" >{item.price}</p>
                <p  className="rating" >{item.rating}</p>
                <button >Add To Cart</button>
            </div>
        </div>
    ))
  } 
  
        </div>
        
        </>
    )
}
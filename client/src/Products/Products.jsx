import {useState,useEffect} from "react"

import "./Products.css"
import { getProducts } from "../services/products"
import Product from "../Product/Product";
import mensImg from "../assets/images/mens.jpg";
;
import womenImg from "../assets/images/women.jpg";
import electronicsImg from "../assets/images/elec.jpg";
import jewelleryImg from "../assets/images/jewellery.jpg";
import homeImg from "../assets/images/home.jpg";




function Products ({title,bgKey}){
  const [state,setState]=useState([])
useEffect(()=>{
  getProducts(setState)
},[])
    const bannerBackground = {
    mens: mensImg,
    womens: womenImg,
   electronic:electronicsImg,
    Jewellery: jewelleryImg,
    Home: homeImg,
  };
  return(
<div className="main">

<div className="pro" style={{
          backgroundImage: `url(${bannerBackground[bgKey]})`,
        }} >

<div className="shadow">
  
<h1 className="h1">{title} Details</h1>
<p style={{color:"white",textAlign:"center"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam hic alias maiores eveniet, nostrum accusantium totam culpa ad molestias officiis odio consequuntur id aperiam quisquam tempore a excepturi eaque qui.</p>
</div>

</div>
<div style={{textAlign:"center",marginTop:"30px"}}>
  {/* <button onClick={()=>{getProducts(setState)}}>Get Products</button> */}
</div>
<div className="product">
  {state.length > 0 &&
   state.filter((product)=>{
return product.category === title;
    })

    .map((product, index) => (
  <Product
    key={index}
    image={product.image}
    title={product.title}
    price={product.price}
      product={product}
  />
))

  }
</div>
</div>
  )}
export default Products;
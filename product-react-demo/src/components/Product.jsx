import React from "react";

function Product(props){
let {productId,name,price,brand,description,image}=props.prodArray;
    return(
        <div className="bg-blue-300 p-7 m-5">
        
            <h2>Name:{name}</h2>
            <h2>{price}</h2>
            <h2>{brand}</h2>
            <h2>{description}</h2>
             <img src={image} width="200px"/>
        </div>
    )
}
export default Product;
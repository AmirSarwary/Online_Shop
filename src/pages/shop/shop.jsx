import React from "react";
import Product from './product';
import {PRODUCTS} from "../../data/products";
const shop =() => {
return(
    <React.Fragment>
        <h1>shop</h1>
        <div className="row">
         {PRODUCTS.map((productData, index) => (
          <Product key={index} data={productData} />
        ))}
        </div>
    </React.Fragment>
 
)
}
export default shop;
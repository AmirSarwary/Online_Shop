import { useContext } from "react";
import { shopContext } from "../../context/shopContext";

const Product = (props)=>{
    const { id, productName, productImage, price} =props.data;
    const { cartItems , addToCart , removeFromCart} = useContext(shopContext);
    
    const isInCart = cartItems?.some((item)=> item.id === id)
    return (
        <div className="col-2 container">
            <img src={productImage} className="w-75 h-25 rounded-4"/>
            <p>id: {id}</p>
            <h5>{productName}</h5>
            <p>price: {price} Afg</p>
            <button className="btn btn-info " onClick={()=> addToCart(id)}> + </button>
            <span className="mx-1" > {cartItems?.filter((row)=> row.id ===id)[0]?.count } </span>
            { isInCart && <button className="btn btn-info" onClick={()=> removeFromCart(id)}> - </button>}
        </div>
        
    );
};
export default Product;
  
import { createContext, useState } from "react";
export const shopContext = createContext(null);
export const shopContextProvider =(props)=>{
    const [cartItems, setCartItems] = useState([])
    const addToCart =()=>{
    }
    const removeFromCart =() =>{
    }
    const contextValue = {cartItems, addToCart , removeFromCart}
    return <shopContext.Provider value={contextValue}>{props.children}</shopContext.Provider>
      
}
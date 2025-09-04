import { createContext, useContext, useState } from "react";

//create box for cart
const cartContext=createContext();
//provider function to store and share to other components
export function CartProvider({children}){
  //Global State
  const[cart,setCart]=useState([]);
  //Function to add products in cart
  function addCart(product){
   setCart((prevCart)=>{
    const alreadyInCart=prevCart.some((item)=>item.id===product.id);
    if(alreadyInCart)return prevCart;
    return[...prevCart,product];
   }
  )
  }
  //Remove function
  function removeFromCart(id){
    setCart((prevCart)=>prevCart.filter((item)=>item.id!==id))
  }
  return(
    <cartContext.Provider value={{cart,addCart,removeFromCart}}>
      {children}
    </cartContext.Provider>
  );
}
export function useCart(){
  return useContext(cartContext);
}
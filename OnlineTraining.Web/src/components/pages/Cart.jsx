import React, { useEffect, useState } from "react";
import Layout from "../../common/Layout";
import axios from "axios";
import { Link } from "react-router-dom";
export const Cart = () => {
   const [cartItems, setCartItems] =useState([]);

   useEffect(()=>{
        GetCartItems();
   },[]);

   const GetCartItems=async()=>{
        try{
            const res= await axios.get("/api/Panier",
             {
                headers:{
                    Accept:"application/json",
                    "Content-Type": "application/json",
                },
                withCredentials:true
            });

            if(res.status===200){
                setCartItems(res.data.panierItems.$values||[]);
                console.log("cartItem: ", res.data.panierItems.$values);
            }else{
                console.log("No status to get cartItems")
            }
        }catch(err){
            console.log("error get cartItems",err);
        };
   }

   const RemoveCartItem= async(id)=>{
        try{
           const res= await axios.delete(`/api/Panier/removeItem/${id}`,{
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
              },
              withCredentials: true,
           }) ;
           if(res.status===200 || res.status===204){

             setCartItems(cartItems.filter((item)=>item?.id !==id));

           }else{
             console.log("No status for remove cartItem");
           }
        }catch(err){
            console.log("error to remove cartItem:",err)
        }
   }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Layout>
        <div className="container mx-auto py-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>

          <div className="flex flex-col lg:flex-row gap-6">
         
            {/* Cart Items Section */}
            <div className="bg-white shadow-md rounded-lg p-6 w-full lg:w-2/3" >
                         <h2 className="text-xl font-semibold mb-4">Cart Items</h2>
                {cartItems.map((item,index)=>(
                           
                                <div className="flex items-center justify-between border-b py-4" key={index}>
                                     <Link to={`/course-details/${item?.formation.id}`}>
                                      <div className="flex items-center gap-4">
                                            <img
                                                src={item?.formation.imageFormation}
                                                alt="Product"
                                                className="w-20 h-20 object-cover rounded-md"
                                            />
                                            <div>
                                                <h3 className="text-lg font-medium">{item?.formation.title}</h3>
                                                <p className="text-sm text-gray-500">{item?.formation.category}</p>
                                            </div>
                                          </div>
                                     </Link>
                                        
                                        <div className="text-right">
                                        {item?.formation.oldPrice && (
                                            <p className="text-sm text-gray-500 line-through">${item?.formation.oldPrice}</p>
                                        )}
                                        <p className="text-lg font-bold">${item?.formation.price}</p>
                                        <button onClick={() =>RemoveCartItem(item?.id)} className="bg-blue-500 text-white px-4 py-2 text-sm font-bold mt-2 hover:underline hover:bg-red-500">
                                            Remove
                                        </button>
                                        </div>
                                </div>
                    
                ))}
            </div>
           

            {/* Summary Section */}
            <div className="bg-white shadow-md rounded-lg p-6 w-full lg:w-1/3">
              <h2 className="text-xl font-semibold mb-4">Summary</h2>
              <div className="flex justify-between border-b py-2">
                <span>Subtotal</span>
                <span>$49.99</span>
              </div>
              <div className="flex justify-between border-b py-2">
                <span>Tax</span>
                <span>$4.99</span>
              </div>
              <div className="flex justify-between border-b py-2 font-bold">
                <span>Total</span>
                <span>$54.98</span>
              </div>
              <Link to="/checkout" className="w-full bg-blue-600 text-white py-2 mt-4 rounded-lg hover:bg-blue-700">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
};

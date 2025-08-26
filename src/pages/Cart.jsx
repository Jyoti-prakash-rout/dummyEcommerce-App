import React, { useContext } from "react";
import ProductContext from "../context/productcontext";

const Cart = () => {
  const { cart, removeCart } = useContext(ProductContext);

  if (!cart || cart.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-bold">Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <>
      <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-4 mb-10">
        {cart.map((product) => {
          return (
            <div
              key={product.id}
              className="bg-gray-200 w-72 rounded-xl overflow-hidden shadow-md mx-auto">
              <img
                src={product.thumbnail}
                alt="Product Image"
                className="rounded-md shadow-md rounded-bl-none rounded-br-none hover:scale-105 transition-all w-full h-48 object-cover"
              />
              <div className="p-2">
                <h2 className="font-bold uppercase">{product.tittle}</h2>
                <p className="text-xs mt-4">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold">price: ${product.price} </span>

                  <button
                    onClick={() => removeCart(product)}
                    className="bg-red-500 text-white px-4  py-2 rounded-md font-bold cursor-pointer active:bg-blue-400">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Cart;

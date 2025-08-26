import React, { useEffect, useState, useContext } from "react";
import { PacmanLoader } from "react-spinners";
import ProductContext from "../context/productcontext";

const Home = () => {
  const [spinnerLoad, setSpinnerLoad] = useState(true);

  const { products, setProducts, addToCart } = useContext(ProductContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    setProducts(data.products);
    setSpinnerLoad(false);
  };

  if (spinnerLoad) {
    return (
      <div className="flex justify-center items-center h-screen">
        <PacmanLoader color="#1f4cd1" />
      </div>
    );
  }

  return (
    <>
      <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-4 mb-10">
        {products.map((product) => {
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
                    onClick={() => addToCart(product)}
                    className="bg-blue-500 text-white px-4  py-2 rounded-md font-bold cursor-pointer active:bg-blue-400">
                    Add to Cart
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

export default Home;

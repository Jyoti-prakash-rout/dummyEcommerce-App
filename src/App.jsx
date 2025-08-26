import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductContext from "./context/productcontext";

import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import Home from "./pages/Home";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((cart) => [...cart, product]);
  };

  const removeCart = (product) => {
    const removeItem = cart.filter((item) => item.id !== product.id);
    setCart(removeItem);
  };

  return (
    <>
      <ProductContext.Provider
        value={{ products, setProducts, cart, setCart, addToCart, removeCart }}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </BrowserRouter>
      </ProductContext.Provider>
    </>
  );
}

export default App;

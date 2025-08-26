import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductContext from "./context/productcontext";

import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import Home from "./pages/Home";

function App() {
  const [products, setProducts] = useState([]);
  console.log(products);

  return (
    <>
      <ProductContext.Provider value={{ products, setProducts }}>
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

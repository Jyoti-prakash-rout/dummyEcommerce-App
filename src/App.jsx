import { useState } from "react";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import Home from "./pages/Home";

function App() {
  const [products, setProducts] = useState([]);
  return (
    <>
      <div className="">
        <div className="">
          <Navbar setProducts={setProducts} />
          <Home products={products} setProducts={setProducts} />
          <Cart />
        </div>
      </div>
    </>
  );
}

export default App;

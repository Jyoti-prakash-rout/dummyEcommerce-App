import React, { useState, useContext } from "react";
import { Menu, X, ShoppingCart, House } from "lucide-react";
import { Link } from "react-router-dom";
import ProductContext from "../context/productcontext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { setProducts, cart } = useContext(ProductContext);

  const searchProduct = async () => {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${search}`
    );
    const data = await response.json();
    setProducts(data.products);
    setSearch("");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white flex justify-evenly items-center font-mono shadow-md py-3 mb-5">
        <Link to="/" className="font-extrabold text-3xl font-mono">
          Nothing
        </Link>
        <div className="hidden md:flex">
          <input
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            type="text"
            placeholder="Search here"
            className="outline-none border-2 px-3 py-1 rounded-md w-[40vw] hover:border-blue-400"
          />
          <button
            onClick={searchProduct}
            className="px-3 py-1 bg-blue-500 text-white rounded-r-md ml-2 cursor-pointer hover:bg-blue-400">
            Search
          </button>
        </div>
        <ul className="md:flex gap-5 text-xl font-bold hidden">
          <Link to="/" className="cursor-pointer hover:text-blue-500">
            <House />
          </Link>
          <Link
            to="/cart"
            className="cursor-pointer hover:text-blue-500 relative">
            <ShoppingCart className="w-6 h-6" />
            {!cart ? (
              ""
            ) : (
              <span className="absolute -top-1 -right-1 text-center text-sm font-bold px-2 py-0.5">
                {cart.length}
              </span>
            )}
          </Link>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden cursor-pointer hover:text-blue-500">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div
            className={`md:hidden pb-4 space-y-3 bg-neutral-100 shadow-inner text-black absolute top-full left-0 w-full px-4 py-4 flex flex-col justify-center items-center transform transition-all duration-300 ease-in-out ${
              isOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-5 pointer-events-none"
            } `}>
            <ul className="flex flex-col gap-3 text-lg font-bold">
              <Link to="/" className="cursor-pointer hover:text-blue-500">
                <House />
              </Link>
              <Link to="/cart" className="cursor-pointer hover:text-blue-500">
                <ShoppingCart />
              </Link>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;

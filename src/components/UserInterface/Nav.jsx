import React, { useState } from "react";
import { ShoppingCart } from "lucide-react"; // lightweight icon
import { Link } from "react-router-dom";
import Categories from "../UserInterface/Categories";

const Navbar = ({scrollToCategory}) => {
  const [login, setLogin] = useState("")
  
  async function handleLogin() {
    try {
      
    } catch (error) {
      
    }
  }
    

  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-widest">
          B E Y O U R S
        </Link>

        {/* Center Menu */}
        <ul className="hidden md:flex md:gap-4  lg:gap-8 text-sm text-gray-800">
          <li><Link to="/home" className="hover:text-black">Home</Link></li>
          <li className="hover:text-black" onClick={scrollToCategory}>Shop By Category</li>
          <li><Link to="/products" className="hover:text-black">Shop By Product</Link></li>
          <li><Link to="/orders" className="hover:text-black">Orders</Link></li>
          <li><Link to="/journal" className="hover:text-black">The Beyours Journal</Link></li>
        </ul>
 
        {/* Right Side */}
        <div className="flex items-center gap-5 text-sm">
          <Link to="/search" className="hover:text-black">Search</Link>
          <Link to="/login" className="hover:text-black">Login</Link>
          <Link to="/cart" className="relative flex items-center gap-1">
            <ShoppingCart size={18} />
            {/* <span className="absolute -top-2 -right-3 bg-black text-white text-xs rounded-full px-1.5">
              0
            </span> */}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

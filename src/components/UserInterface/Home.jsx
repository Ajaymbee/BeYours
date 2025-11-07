import React, { useRef } from "react";
import Banner from "./Banner";
import Navbar from "./Nav";
import ShopByCategory from "./Categories";
import InvestInClassic from "./Invest";
import Footer from "./Footer";

const Home = () => {
  const categoryRef = useRef(null);

  const scrollToCategory = () => {
    categoryRef.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      <Navbar scrollToCategory={scrollToCategory} />

      <Banner />
      
      <div ref={categoryRef}>
        <ShopByCategory />
      </div>
      
      <InvestInClassic />
      <Footer />
    </div>
  );
};

export default Home;

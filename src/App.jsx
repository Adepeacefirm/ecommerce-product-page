import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CartContextProvider from "./Context/CartContext";
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <CartContextProvider>
        <Navbar />
        <Hero />
      </CartContextProvider>
    </BrowserRouter>
  );
};

export default App;

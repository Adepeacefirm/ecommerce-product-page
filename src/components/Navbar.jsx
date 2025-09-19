import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { CartContext } from "../Context/CartContext";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { showCart, setShowCart, totalItems } = useContext(CartContext);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (showMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMenu]);

  useEffect(() => {
    const handleResize = () => {
      window.innerWidth >= 768 && setShowMenu(false);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative">
      <div className="flex justify-between w-[80%] items-center mx-auto my-5">
        <div className="flex gap-3 items-center">
          <img
            onClick={() => {
              setShowMenu(true);
            }}
            className="w-[10%] lg:hidden"
            src={assets.icon_menu}
            alt="icon menu"
          />
          <img className="w-[90%]" src={assets.logo} alt="Logo" />
          <nav className="py-5 px-8 bg-white hidden lg:flex gap-7 text-[#69707D]">
            <NavLink> Collections </NavLink>
            <NavLink> Men </NavLink>
            <NavLink> Women </NavLink>
            <NavLink> About </NavLink>
            <NavLink> Contact </NavLink>
          </nav>
        </div>
        <div className="flex gap-3 justify-between relative cursor-pointer">
          <img
            onClick={() => setShowCart(!showCart)}
            className="w-[15%] ml-auto"
            src={assets.icon_cart}
            alt="Icon cart"
          />
          <div></div>
          {totalItems > 0 && (
            <span className="absolute -top-2 right-10 bg-red-500 text-white text-xs font-bold px-2 rounded-full border-2">
              {totalItems}
            </span>
          )}
          <img
            className="w-[20%]"
            src={assets.image_avatar}
            alt="image avatar"
          />
        </div>
      </div>
      {showMenu && (
        <section className="absolute -top-5 w-3/5 h-screen z-100 bg-white sm:w-[35%] sm:px-10">
          <img
            onClick={() => {
              setShowMenu(false);
            }}
            className="m-5 py-2 pl-4"
            src={assets.icon_close}
            alt="Icon Close"
          />
          <nav className="flex flex-col gap-5 py-5 px-8 bg-white font-bold sm:text-lg">
            <NavLink> Collection </NavLink>
            <NavLink> Men </NavLink>
            <NavLink> Women </NavLink>
            <NavLink> About </NavLink>
            <NavLink> Contact </NavLink>
          </nav>
        </section>
      )}
    </section>
  );
};

export default Navbar;

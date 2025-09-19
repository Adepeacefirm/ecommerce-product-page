import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { CartContext } from "../Context/CartContext";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { showCart, setShowCart, cart, addToCart, removeFromCart } =
    useContext(CartContext);
  const [current, setCurrent] = useState(0);
  const images = [
    assets.image_product_1,
    assets.image_product_2,
    assets.image_product_3,
    assets.image_product_4,
  ];
  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const product = {
    id: 1,
    name: "Fall Limited Edition Sneakers",
    price: "125.00",
    qty: quantity,
    image: images[current],
  };

  return (
    <main className="relative lg:flex lg:w-[80%] lg:mx-auto lg:items-center lg:mb-20">
      <section className="relative lg:w-[50%]">
        <img
          onClick={() => setIsOpen(true)}
          className="w-full h-56 sm:h-80 lg:h-96 sm:w-[80%] mx-auto sm:mt-15 object-cover sm:object-fill lg:rounded-xl cursor-pointer"
          src={images[current]}
          alt="carusel"
        />
        <button
          className="absolute left-2 sm:left-20 top-1/2 -translate-y-1/2 bg-white text-black p-2 w-8 rounded-full flex justify-center lg:hidden"
          onClick={prevSlide}
        >
          <img className="w-2/3" src={assets.icon_previous} alt="" />
        </button>
        <div className=" hidden lg:flex justify-center gap-4 mt-6">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`border-2 rounded-xl overflow-hidden cursor-pointer ${
                current === index ? "border-orange-500" : "border-transparent"
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className="w-20 h-20 object-cover hover:opacity-80"
              />
            </button>
          ))}
        </div>
        <button
          className="absolute right-2 sm:right-20 top-1/2 -translate-y-1/2 bg-white text-black p-2 w-8 rounded-full flex justify-center lg:hidden"
          onClick={nextSlide}
        >
          <img className="w-2/3" src={assets.icon_next} alt="" />
        </button>
      </section>
      <section className="w-[80%] mx-auto lg:w-[40%] lg:p-5">
        <p className="text-xs my-5 text-[#69707D]">SNEAKER COMPANY</p>
        <h1 className="font-bold text-2xl text-[#1D2026] sm:text-4xl">
          Fall Limited Edition Sneakers
        </h1>
        <p className="text-sm my-3 leading-5 text-[#69707D]">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they’ll withstand everything
          the weather can offer.
        </p>
        <div className="flex sm:flex-col justify-between items-center sm:items-start sm:gap-2 my-5">
          <div className="flex gap-3 items-center">
            <p className="font-bold text-2xl text-[#1D2026]">$125.00</p>
            <p className="px-2 py-1 flex justify-between rounded-md bg-[#1D2026] text-white text-xs">
              50%
            </p>
          </div>
          <p className="text-xs line-through ml-auto sm:ml-0 text-[#69707D] font-bold">
            $250.00
          </p>
        </div>
        <div className="flex gap-5 flex-col sm:flex-row sm:items-stretch sm:justify-between sm:mb-15 lg:mb-0">
          <div className="w-full flex justify-between items-center gap-5">
            <button onClick={decreaseQty}>
              <img src={assets.icon_minus} alt="Icon Minus" />
            </button>
            <span>{quantity}</span>
            <button onClick={increaseQty}>
              <img src={assets.icon_plus} alt="Icon Plus" />
            </button>
          </div>
          <button
            onClick={() => {
              addToCart(product, quantity);
              setShowCart(true);
            }}
            className="flex gap-5 justify-center items-center w-full p-2 bg-[hsl(26,100%,55%)] rounded-md mb-10 sm:mb-0 cursor-pointer text-[#1D2026] font-bold
            "
          >
            <img className="w-[6%]" src={assets.icon_cart} alt="" />
            Add to Cart
          </button>
        </div>
      </section>
      {showCart ? (
        cart.length === 0 ? (
          <div className="w-[90%] sm:w-[40%] lg:w-[35%] mx-auto p-5 shadow-[0_0_5px_rgba(0,0,0,0.2)] absolute top-1 left-5 sm:-right-65 lg:-top-5 lg:-right-200 bg-white rounded-md">
            <header className="font-bold">Cart</header>
            <div className="mt-2 mb-7 h-[2px] bg-[#E4E9F2]"></div>
            <p className="text-center py-5">Your cart is empty</p>
          </div>
        ) : (
          <div className="w-[90%] sm:w-[50%] lg:w-[35%] mx-auto p-5 shadow-[0_0_5px_rgba(0,0,0,0.2)] absolute top-1 left-5 sm:-right-65 lg:-top-5 lg:-right-200 bg-white rounded-md">
            <header className="font-bold">Cart</header>
            <div className="mt-2 mb-7 h-[2px] bg-[#E4E9F2]"></div>
            <div>
              <ul>
                {cart.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <img className="w-[15%]" src={item.image} alt={item.name} />
                    <div>
                      <p className="text-[#69707D]">{item.name}</p>
                      {item.price} x {item.qty} ={" "}
                      <span className="font-bold">
                        ${item.qty * item.price}
                      </span>
                    </div>
                    <button onClick={() => removeFromCart(item.id)}>
                      <img className="" src={assets.icon_delete} alt="" />
                    </button>
                  </li>
                ))}
                <button className="text-center w-full my-5 bg-[hsl(26,100%,55%)] p-2 rounded-md cursor-pointer font-bold">
                  Checkout
                </button>
              </ul>
            </div>
          </div>
        )
      ) : (
        <div></div>
      )}
      {isOpen && (
        <div className=" hidden lg:flex fixed inset-0 bg-black/90 items-center justify-center z-50">
          <div className="relative w-[60%]">
            {/* Close button */}
            <button
              className="absolute -top-10 right-0 text-white text-2xl font-bold cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            {/* Big Image */}
            <img
              onClick={() => {
                setIsOpen(false);
              }}
              src={images[current]}
              alt="Lightbox"
              className="w-1/2 h-[50vh] object-cover rounded-2xl mx-auto cursor-pointer"
            />

            <button
              className="absolute left-[-40px] top-1/2 -translate-y-1/2 bg-white p-3 rounded-full cursor-pointer"
              onClick={prevSlide}
            >
              <img src={assets.icon_previous} alt="Prev" />
            </button>

            <button
              className="absolute right-[-40px] top-1/2 -translate-y-1/2 bg-white p-3 rounded-full cursor-pointer"
              onClick={nextSlide}
            >
              <img src={assets.icon_next} alt="Next" />
            </button>

            {/* Thumbnails inside modal */}
            <div className="flex justify-center gap-4 mt-6 cursor-pointer">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`border-2 rounded-xl overflow-hidden ${
                    current === index
                      ? "border-orange-500"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-24 h-24 object-cover hover:opacity-80"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Hero;

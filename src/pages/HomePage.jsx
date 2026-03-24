import React from "react";
import Navbar from "../components/Navbar";
import Section from "../assets/Home_img/Section.png";
import Section3 from "../assets/Home_img/Section3.png";
import Section4 from "../assets/Home_img/Section4.png";
import Section5 from "../assets/Home_img/Section5.png";
import Section6 from "../assets/Home_img/Section6.png";
import Section7 from "../assets/Home_img/Section7.png";
import Section8 from "../assets/Home_img/Section8.png";
import Section9 from "../assets/Home_img/Section9.png";
import burger from "../assets/Home_img/Fooditems/burger.png";
import french from "../assets/Home_img/Fooditems/french.png";
import pasta from "../assets/Home_img/Fooditems/pasta.png";
import pizza from "../assets/Home_img/Fooditems/pizza.png";
import Vector from "../assets/Home_img/Fooditems/Vector.png";
import icon1 from "../assets/icons/icon1.png";
import icon2 from "../assets/icons/icon2.png";
import icon3 from "../assets/icons/icon3.png";
import icon4 from "../assets/icons/icon4.png";
import delivery_man from "../assets/icons/delivery_man.png";
import bg_img from "../assets/icons/Background.png";
import TesteNest from "../assets/Navbar_img/TesteNest.png";

const HomePage = () => {
  const images = import.meta.glob("../assets/Fastfood_img/*", { eager: true });

  const foodData = [
    { name: "Delicious Burger", price: 120, discount: 10 },
    { name: "Grilled Chicken", price: 250, discount: 15 },
    { name: "Ruti with Chicken", price: 450, discount: 5 },
    { name: "Fast Food Combo", price: 680, discount: 5 },
    { name: "Chicago Deep Pizza", price: 480, discount: 5 },
    { name: "Chinese Pasta", price: 500, discount: 5 },
    { name: "Whopper Burger King", price: 280, discount: 5 },
    { name: "Ruti With Beef Slice", price: 600, discount: 5 },
  ];

  const imageList = Object.values(images).map((img, index) => ({
    src: img.default,
    ...foodData[index],
  }));

  return (
    <>
      <Navbar />

      {/* Header Section */}
      <div>
        <img src={Section} alt="Header Section" className="w-full h-auto object-cover" />
      </div>

      {/* Popular Food Items */}
      <section className="mt-10 md:mt-20 px-4 md:px-10 lg:px-20 py-10 md:py-16">
        <p className="text-green-600 text-sm md:text-base text-center md:text-left">
          crispy, every bite taste
        </p>
        <h2 className="text-2xl md:text-5xl font-bold mt-2 text-center md:text-left">
          Popular Food Items
        </h2>
        <></>

        {/* Food Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {[
            { img: pasta, title: "Chicken", products: 8 },
            { img: burger, title: "Pro Burger", products: 3 },
            { img: french, title: "Pro Pasta", products: 3 },
            { img: pizza, title: "Pro Pizza", products: 3 },
          ].map((item, idx) => (
            <div
              key={idx}
              className="text-center bg-gray-200 rounded-xl pt-10 pb-4 flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-32 md:h-48 w-auto object-contain"
              />
              <p className="text-lg md:text-xl font-bold mt-2">{item.title}</p>
              <p className="text-yellow-400 text-sm md:text-lg">{item.products} Products</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Sections */}
      {[Section3, Section4, Section5].map((sec, idx) => (
        <img key={idx} src={sec} alt={`Section ${idx + 3}`} className="w-full h-auto" />
      ))}

      {/* Popular Fast Foods */}
      <section className="mt-10 px-4 md:px-10 lg:px-20">
        <p className="text-green-600 text-center text-sm md:text-base">crispy, every bite taste</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mt-2">
          Popular Fast Foods
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {imageList.map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-100 rounded-md p-4 flex flex-col justify-between items-center"
            >
              <img src={item.src} alt={item.name} className="w-full h-48 md:h-60 object-contain" />
              <h3 className="text-lg md:text-xl font-bold mt-2 text-center">{item.name}</h3>
              <div className="flex flex-col items-center mt-2">
                <p className="text-gray-500 line-through">Price: ₹{item.price}/-</p>
                <p className="text-green-600">Discount: {item.discount}%</p>
                <p className="text-red-500 font-semibold">
                  Final Price: ₹{item.price - (item.price * item.discount) / 100}/-
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600">
            <img src={Vector} alt="vector icon" className="h-5 w-5" />
            View More
          </button>
        </div>
      </section>

      {/* Section6 */}
      <img src={Section6} alt="Section6" className="mt-10 w-full h-auto" />

      {/* Features Section */}
      <section className="bg-red-600 text-white rounded-2xl py-10 px-4 md:px-10 mt-10">
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[icon1, icon2, icon3, icon4].map((icon, idx) => (
            <li key={idx}>
              <img src={icon} alt={`icon${idx}`} className="mx-auto mb-3" />
              <p className="text-xl font-bold mb-2">
                {["Super Quality Food", "Original Recipes", "Quick Delivery", "100% Fresh Foods"][idx]}
              </p>
              <p className="text-sm md:text-base">
                A team of dreamers and doers building unique interactive music and art
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* About Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 px-4 md:px-10 lg:px-20 items-center">
        <img src={Section7} alt="About" className="w-full h-auto" />
        <div>
          <p className="text-green-600 font-bold text-lg mb-2">About Our Food</p>
          <h2 className="text-3xl md:text-5xl font-extrabold">
            Where Quality Meet Excellent <span className="text-green-600">Service.</span>
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg">
            Its the perfect dining experience where every dish is crafted with fresh,
            high-quality ingredients. Experience quick and efficient service that ensures your
            food is served fresh.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            <div className="flex gap-4 items-start">
              <img src={icon1} alt="" className="h-12" />
              <div>
                <p className="font-bold text-xl">Super Quality Food</p>
                <p className="text-sm md:text-base">A team of dreamers and doers building unique interactive music and art</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <img src={icon3} alt="" className="h-12" />
              <div>
                <p className="font-bold text-xl">Well Reputation</p>
                <p className="text-sm md:text-base">A team of dreamers and doers building unique interactive music and art</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section8 */}
      <img src={Section8} alt="Section8" className="mt-10 w-full h-auto" />

      {/* KFC Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10 px-4 md:px-10 lg:px-20 items-center">
        <img src={bg_img} alt="KFC bg" className="w-full h-auto" />
        <div className="text-center lg:text-left">
          <p className="text-green-600 text-lg font-semibold mt-4">Crispy, Every Bite Taste</p>
          <h3 className="text-3xl md:text-5xl font-extrabold mt-2">KFC Chicken Hot Wing & French Fries</h3>
          <p className="text-base md:text-lg mt-2">
            Wheat tortilla with spicy chicken bites, cheese sauce, tomatoes and soft cheese
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-yellow-500 font-extrabold text-xl">
            {["30 Day", "22 Hours", "48 Min", "22 Sec"].map((time, idx) => (
              <li key={idx} className="text-center">
                <p className="text-3xl md:text-5xl">{time.split(" ")[0]}</p>
                <p className="text-base md:text-lg">{time.split(" ")[1]}</p>
              </li>
            ))}
          </ul>
          <div className="flex justify-center lg:justify-start mt-4">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2">
              <img src={Vector} alt="Vector" className="h-5 w-5" />
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="text-center mt-10 px-4 md:px-20">
        <p className="text-2xl font-bold">Piter Bowman</p>
        <p className="text-yellow-500 font-bold">Business CEO & Co-founder</p>
        <p className="text-lg md:text-xl mt-2 max-w-3xl mx-auto">
          “Thank you for dinner last night. It was amazing!! I have say it’s the best meal
          I have had in quite some time. Will definitely be seeing more eating next year.”
        </p>
      </section>

      {/* Delivery Section */}
      <section className="flex justify-center mt-10 px-4 md:px-20">
        <div className="bg-red-600 text-white rounded-2xl w-full lg:w-11/12 p-6 flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1">
            <p className="text-yellow-400 font-bold text-xl">Crispy, Every Bite Taste</p>
            <h2 className="text-4xl md:text-6xl font-extrabold mt-2">
              30 Minutes Fast <span className="text-yellow-400">Delivery</span> Challenge
            </h2>
            <button className="mt-4 bg-white text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-200">
              View More
            </button>
          </div>
          <img src={delivery_man} alt="Delivery Man" className="w-full max-w-xs" />
        </div>
      </section>

      {/* Section9 */}
      <img src={Section9} alt="Section9" className="mt-10 w-full h-auto" />

      {/* Footer */}
      <footer className="px-4 md:px-10 lg:px-20 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-red-500 text-white rounded-2xl p-4 text-center">
            <img src={TesteNest} alt="logo" className="mx-auto w-32 mb-2" />
            <p className="text-sm">Tuesday - Saturday: 12:00 PM - 11:00 PM</p>
            <p className="text-sm">Closed on Sunday</p>
            <p className="text-yellow-400 font-semibold">★ 5 Star Rated on TripAdvisor</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2">About</h4>
            <ul className="space-y-1 text-sm">
              {["Fredoka One", "Special Dish", "Reservation", "Contact"].map((item, idx) => (
                <li key={idx} className="hover:underline cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2">Menu</h4>
            <ul className="space-y-1 text-sm">
              {["Steaks", "Burgers", "Bar B Q", "Desserts"].map((item, idx) => (
                <li key={idx} className="hover:underline cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2">Newsletter</h4>
            <p className="text-sm mb-2">Get recent news and updates.</p>
            <div className="flex border rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-transparent outline-none text-sm"
              />
              <button className="bg-red-500 px-4 py-2 text-white hover:bg-red-600">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-sm text-gray-200">
          © 2026 TesteNest. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default HomePage;
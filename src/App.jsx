import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./components/Signup";
import Home from "./pages/home/Home.jsx";
import Nav from "./components/nav/Nav.jsx";
import Footer from "./components/foter/Foter.jsx";
import Product from "./pages/pradact/Pradact.jsx";
import Cart from "./pages/cart/Cart.jsx";
import Chekout from "./components/Chekout.jsx";

function App() {
  const [signup, setSignup] = useState(false);
  const [checkout, setCheckout] = useState(false);

  const [data, setData] = useState([
    {
      id: 1,
      mainImg: "https://i.pinimg.com/736x/ab/22/78/ab22787a891bbbb8697db1a1bda40b5a.jpg",
      price: 211,
      imgs: [
        "https://letoflowers.ru/upload/iblock/01b/o00dty15r2qixizcnntpdcknmammoqx2.jpeg",
        "https://media.istockphoto.com/id/1474301230/ru/%D1%84%D0%BE%D1%82%D0%BE/%D1%86%D0%B2%D0%B5%D1%82%D0%BE%D0%BA-%D0%B2-%D0%BA%D1%83%D0%B2%D1%88%D0%B8%D0%BD%D0%B5-%D1%81-%D0%B7%D0%B0%D0%BD%D0%B0%D0%B2%D0%B5%D1%81%D0%BA%D0%BE%D0%B9-1.jpg?s=170667a&w=0&k=20&c=9Eqyo9SyB7h9UAid_3bNnT9dZB8Sj6G4R5VyfBEDGwc=",
        "https://img.freepik.com/free-photo/front-view-white-cup-with-colorful-flowers-it_141793-9480.jpg?semt=ais_hybrid&w=740&q=80"
      ],
      desc: "The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground.",
      count: 213,
      category: "House Plants"
    },
    {
      id: 2,
      mainImg: "https://i.pinimg.com/736x/08/99/e5/0899e58e5326c3f798ffcb7767d5b49a.jpg",
      price: 211,
      imgs: ["https://letoflowers.ru/upload/iblock/01b/o00dty15r2qixizcnntpdcknmammoqx2.jpeg", "https://media.istockphoto.com/id/1474301230/ru/%D1%84%D0%BE%D1%82%D0%BE/%D1%86%D0%B2%D0%B5%D1%82%D0%BE%D0%BA-%D0%B2-%D0%BA%D1%83%D0%B2%D1%88%D0%B8%D0%BD%D0%B5-%D1%81-%D0%B7%D0%B0%D0%BD%D0%B0%D0%B2%D0%B5%D1%81%D0%BA%D0%BE%D0%B9-1.jpg?s=170667a&w=0&k=20&c=9Eqyo9SyB7h9UAid_3bNnT9dZB8Sj6G4R5VyfBEDGwc=", "https://img.freepik.com/free-photo/front-view-white-cup-with-colorful-flowers-it_141793-9480.jpg?semt=ais_hybrid&w=740&q=80"],
      desc: "High quality house plant.",
      count: 213,
      category: "Potter Plants"
    }
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (newProduct) => {
    setCart((prevCart) => [...prevCart, newProduct]);
  };

  return (
    <>
      <BrowserRouter>
        <Nav setSignup={setSignup} signup={signup} cartCount={cart.length} />
        {signup && <Signup setSignup={setSignup} />}

        
        {checkout && <Chekout cart={cart} setCheckout={setCheckout} />}

        <Routes>
          <Route
            path="/"
            element={<Home signup={signup} setSignup={setSignup} data={data} setData={setData} />}
          />

          <Route
            path="/p/:id"
            element={<Product data={data} addToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                setCart={setCart}
                checkout={checkout}
                setCheckout={setCheckout}
                data={data}
              />
            }
          />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App; 
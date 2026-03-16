import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home.jsx";
import Nav from "./components/nav/Nav.jsx";
import Footer from "./components/foter/Foter.jsx"; // Imlo: Footer qilingan ma'qul
import Product from "./pages/pradact/Pradact.jsx"; // Imlo: Product
import Cart from "./pages/cart/Cart.jsx";

function App() {
  const [signup, setSignup] = useState(false);
  const [checkout, setCheckout] = useState(false); // Imlo: Checkout

  return (
    <>
      <BrowserRouter>
        <Nav setSignup={setSignup} signup={signup} />

        <Routes>
          <Route
            path="/"
            element={<Home signup={signup} setSignup={setSignup} />}
          />

          <Route path="/p" element={<Product />} />

          {/* TO'G'RILANGAN JOY: setCheckout qavslarsiz uzatiladi */}
          <Route
            path="/cart"
            element={<Cart checkout={checkout} setCheckout={setCheckout} />}
          />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
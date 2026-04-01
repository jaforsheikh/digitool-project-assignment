
import "./App.css";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Account from "./components/Account/Account";
import Cart from "./components/Account/Cart/Cart";
import Explore from "./components/Explore/Explore";
import Footer from "./components/Footer/Footer";
import Counter from "./components/Header/Counter";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Pricing from "./components/Pricing/Pricing";
import Product from "./components/Product/Product";

function App() {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState("products");
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      toast.info(`${product.name} is already in cart`);
      return;
    }
    setCart([...cart, product]);
    toast.success(`${product.name} added to cart`);
  };
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast.error("Product removed from cart");
  };
  const clearCart = () => {
    setCart([]);
    toast.success("Proceed to checkout successful");
  };
  return (
    <>
      <Navbar cartCount={cart.length} setActiveTab={setActiveTab} />
      <Header />
      <Counter />
      <Product
        addToCart={addToCart}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
      />
      {activeTab === "cart" && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
        />
      )}
      <Account />
      <Pricing />
      <Explore />
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;
import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { products } from "./data/products.json";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");
  const [message, setMessage] = useState({ text: "", type: "" });

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showMessage(`${product.name} added to cart!`, "success");
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
    showMessage("Item removed from cart", "success");
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const login = (userData, isSignup = false) => {
    setUser(userData);
    setCurrentPage("home");
    if (isSignup) {
      showMessage(`Welcome to Somros, ${userData.name}!`, "success");
    } else {
      showMessage(`Welcome back, ${userData.name}!`, "success");
    }
  };

  const logout = () => {
    setUser(null);
    showMessage("Logged out successfully", "success");
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const checkout = () => {
    if (cart.length === 0) {
      showMessage("Your cart is empty!", "error");
      return;
    }
    setCart([]);
    showMessage(
      "Order placed successfully! Thank you for your purchase!",
      "success"
    );
  };

  // Filter products by category
  const getProductsByCategory = (category) => {
    return products.filter((product) => product.category === category);
  };

  return (
    <div className={currentPage === "home" ? "home-page" : "other-pages"}>
      {/* Message Banner */}
      {message.text && (
        <div
          style={{
            position: "fixed",
            top: "80px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
            padding: "12px 24px",
            borderRadius: "8px",
            fontWeight: "bold",
            backgroundColor: message.type === "success" ? "#d1fae5" : "#fee2e2",
            color: message.type === "success" ? "#065f46" : "#991b1b",
            border: `1px solid ${
              message.type === "success" ? "#a7f3d0" : "#fecaca"
            }`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          {message.text}
        </div>
      )}

      <Header
        user={user}
        logout={logout}
        cartCount={cart.reduce((count, item) => count + item.quantity, 0)}
        setCurrentPage={setCurrentPage}
      />

      {currentPage === "home" && <Home setCurrentPage={setCurrentPage} />}
      {currentPage === "products" && (
        <Products products={products} addToCart={addToCart} />
      )}
      {/* Category Pages */}
      {currentPage === "skincare" && (
        <Products
          products={getProductsByCategory("moisturizer")
            .concat(getProductsByCategory("serum"))
            .concat(getProductsByCategory("cleanser"))
            .concat(getProductsByCategory("sunscreen"))}
          addToCart={addToCart}
          category="Skincare"
        />
      )}
      {currentPage === "makeup" && (
        <Products
          products={getProductsByCategory("makeup")}
          addToCart={addToCart}
          category="Makeup"
        />
      )}
      {currentPage === "hair" && (
        <Products
          products={getProductsByCategory("hair")}
          addToCart={addToCart}
          category="Hair"
        />
      )}
      {currentPage === "bath&body" && (
        <Products
          products={getProductsByCategory("bath&body")}
          addToCart={addToCart}
          category="Bath & Body"
        />
      )}
      {currentPage === "cart" && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          totalPrice={getTotalPrice()}
          setCurrentPage={setCurrentPage}
          checkout={checkout}
        />
      )}
      {currentPage === "login" && (
        <Login
          login={login}
          setCurrentPage={setCurrentPage}
          showMessage={showMessage}
        />
      )}
      {currentPage === "signup" && (
        <Signup
          login={login}
          setCurrentPage={setCurrentPage}
          showMessage={showMessage}
        />
      )}
    </div>
  );
}

export default App;

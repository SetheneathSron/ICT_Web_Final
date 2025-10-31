import React from "react";

function Cart({
  cart,
  removeFromCart,
  updateQuantity,
  totalPrice,
  setCurrentPage,
  checkout,
}) {
  if (cart.length === 0) {
    return (
      <div
        style={{
          padding: "60px 20px",
          textAlign: "center",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <div style={{ fontSize: "64px", marginBottom: "20px" }}>🛒</div>
        <h2
          style={{
            fontSize: "28px",
            color: "#1f2937",
            marginBottom: "16px",
          }}
        >
          Your Cart is Empty
        </h2>
        <p
          style={{
            color: "#6b7280",
            marginBottom: "32px",
          }}
        >
          Discover our amazing skincare products and add them to your cart!
        </p>
        <button
          onClick={() => setCurrentPage("products")}
          style={{
            backgroundColor: "#ec4899",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1
        style={{
          fontSize: "36px",
          color: "#1f2937",
          marginBottom: "32px",
          textAlign: "center",
        }}
      >
        Your Shopping Cart
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                backgroundColor: "#f3f4f6",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  marginBottom: "4px",
                }}
              >
                {item.name}
              </h3>
              <p
                style={{
                  color: "#ec4899",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                ${item.price}
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                style={{
                  backgroundColor: "#f3f4f6",
                  border: "none",
                  width: "32px",
                  height: "32px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                -
              </button>
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  minWidth: "30px",
                  textAlign: "center",
                }}
              >
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={{
                  backgroundColor: "#f3f4f6",
                  border: "none",
                  width: "32px",
                  height: "32px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                +
              </button>
            </div>

            <div
              style={{
                fontWeight: "bold",
                fontSize: "18px",
                minWidth: "80px",
                textAlign: "right",
              }}
            >
              ${(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                backgroundColor: "#fee2e2",
                color: "#dc2626",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          <span>Total:</span>
          <span style={{ color: "#ec4899", fontSize: "24px" }}>
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        <button
          onClick={checkout}
          style={{
            width: "100%",
            backgroundColor: "#10b981",
            color: "white",
            border: "none",
            padding: "16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Proceed to Checkout
        </button>

        <button
          onClick={() => setCurrentPage("products")}
          style={{
            width: "100%",
            backgroundColor: "transparent",
            color: "#6b7280",
            border: "1px solid #d1d5db",
            padding: "12px",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "12px",
          }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default Cart;

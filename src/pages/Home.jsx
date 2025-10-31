import React from "react";

function Home({ setCurrentPage }) {
  return (
    <div
      style={{
        backgroundImage: "url(card-img/bg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dark overlay for better text visibility */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
        }}
      ></div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "600px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "white",
            marginBottom: "16px",
            fontWeight: "bold",
            textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
          }}
        >
          Welcome to Somros ✨
        </h1>
        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "white",
            marginBottom: "40px",
            textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
          }}
        >
          Discover your perfect beauty routine with our premium collection of
          makeup, skincare, hair, bath and body products
        </p>
        <button
          onClick={() => setCurrentPage("products")}
          style={{
            backgroundColor: "#ec4899",
            color: "white",
            padding: "clamp(12px, 3vw, 16px) clamp(24px, 4vw, 32px)",
            border: "none",
            borderRadius: "50px",
            fontSize: "clamp(1rem, 2vw, 1.125rem)",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 4px 15px rgba(236, 72, 153, 0.3)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 20px rgba(236, 72, 153, 0.4)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 15px rgba(236, 72, 153, 0.3)";
          }}
        >
          Shop Now →
        </button>
      </div>
    </div>
  );
}

export default Home;

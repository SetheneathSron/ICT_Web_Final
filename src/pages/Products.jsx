import React, { useState } from "react";

function ProductCard({ product, addToCart }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: isHovered
          ? "0 8px 25px rgba(0,0,0,0.15)"
          : "0 2px 10px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        border: "1px solid #f3f4f6",
        transform: isHovered ? "translateY(-5px)" : "translateY(0)",
        cursor: "pointer",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          width: "100%",
          height: "200px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
          marginBottom: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      <h3
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          color: "#1f2937",
          marginBottom: "8px",
        }}
      >
        {product.name}
      </h3>
      <p
        style={{
          color: "#6b7280",
          fontSize: "14px",
          marginBottom: "12px",
          minHeight: "40px",
        }}
      >
        {product.description}
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <span
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#ec4899",
          }}
        >
          ${product.price}
        </span>
        <span
          style={{
            backgroundColor: "#fce7f3",
            color: "#831843",
            padding: "4px 8px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {product.category}
        </span>
      </div>
      <button
        onClick={() => addToCart(product)}
        style={{
          width: "100%",
          backgroundColor: isHovered ? "#db2777" : "#ec4899",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
          transition: "background-color 0.3s ease",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

function Products({ products, addToCart, category }) {
  return (
    <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1
        style={{
          fontSize: "36px",
          color: "#1f2937",
          marginBottom: "8px",
          textAlign: "center",
        }}
      >
        {category ? `${category} Products` : "Our Products"}
      </h1>
      <p
        style={{
          color: "#6b7280",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        {category
          ? `Discover our amazing ${category.toLowerCase()} collection`
          : "Discover our carefully curated collection"}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;

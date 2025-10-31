import React, { useState } from "react";

function Header({ user, logout, cartCount, setCurrentPage }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      setSearchQuery("");
    }
  };

  return (
    <header
      style={{
        backgroundColor: "#000",
        padding: "16px 24px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <h1
        style={{
          color: "#ec4899",
          fontSize: "28px",
          fontWeight: "bold",
          cursor: "pointer",
          margin: 0,
        }}
        onClick={() => setCurrentPage("home")}
      >
        ✨ Somros
      </h1>

      {/* Centered Navigation with Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <nav style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          <button
            onClick={() => setCurrentPage("home")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#fff",
            }}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentPage("skincare")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#fff",
            }}
          >
            Skincare
          </button>
          <button
            onClick={() => setCurrentPage("makeup")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#fff",
            }}
          >
            Makeup
          </button>
          <button
            onClick={() => setCurrentPage("hair")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#fff",
            }}
          >
            Hair
          </button>
          <button
            onClick={() => setCurrentPage("bath&body")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#fff",
            }}
          >
            Bath & Body
          </button>
        </nav>

        {/* Search Bar */}
        <form onSubmit={handleSearch}>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "200px",
                padding: "8px 35px 8px 12px",
                borderRadius: "20px",
                border: "1px solid #444",
                backgroundColor: "#333",
                color: "white",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                position: "absolute",
                right: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                color: "#ec4899",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              🔍
            </button>
          </div>
        </form>
      </div>

      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ color: "#fff" }}>Hello, {user.name}</span>
            <button
              onClick={logout}
              style={{
                background: "none",
                border: "1px solid #fff",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setCurrentPage("login")}
              style={{
                background: "none",
                border: "1px solid #fff",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              Login
            </button>
            <button
              onClick={() => setCurrentPage("signup")}
              style={{
                backgroundColor: "#ec4899",
                color: "white",
                border: "1px solid #fff",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Sign Up
            </button>
          </>
        )}

        <button
          onClick={() => setCurrentPage("cart")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            color: "#fff",
            position: "relative",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 576 512" fill="currentColor">
            <path d="M0 24C0 10.7 10.7 0 24 0H69.5c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3H170.7l5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5H488c13.3 0 24 10.7 24 24s-10.7 24-24 24H199.7c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5H24C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z" />
          </svg>
          Cart
          {cartCount > 0 && (
            <span
              style={{
                backgroundColor: "#ec4899",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                position: "absolute",
                top: "-8px",
                right: "-8px",
              }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;

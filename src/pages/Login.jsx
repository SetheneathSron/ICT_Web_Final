import React, { useState } from "react";

function Login({ login, setCurrentPage, showMessage }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      login(
        {
          name: formData.email.split("@")[0],
          email: formData.email,
        },
        false
      );
    } else {
      showMessage("Please fill in all fields", "error");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div
      style={{
        padding: "40px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            color: "#1f2937",
            marginBottom: "8px",
            textAlign: "center",
          }}
        >
          Welcome Back
        </h1>
        <p
          style={{
            color: "#6b7280",
            textAlign: "center",
            marginBottom: "32px",
          }}
        >
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                color: "#374151",
                marginBottom: "8px",
                fontWeight: "500",
              }}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
              placeholder="Enter your email"
              required
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                display: "block",
                color: "#374151",
                marginBottom: "8px",
                fontWeight: "500",
              }}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#ec4899",
              color: "white",
              border: "none",
              padding: "14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
              marginBottom: "16px",
            }}
          >
            Sign In
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#6b7280" }}>
          Don't have an account?{" "}
          <button
            onClick={() => setCurrentPage("signup")}
            style={{
              background: "none",
              border: "none",
              color: "#ec4899",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Sign up
          </button>
        </p>

        {/* Demo credentials */}
        <div
          style={{
            marginTop: "24px",
            padding: "16px",
            backgroundColor: "#f0f9ff",
            borderRadius: "8px",
            fontSize: "14px",
            color: "#0369a1",
          }}
        >
          <strong>Note:</strong> Use any email and password
        </div>
      </div>
    </div>
  );
}

export default Login;

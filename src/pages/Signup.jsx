import React, { useState } from "react";

function Signup({ login, setCurrentPage, showMessage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showMessage("Passwords do not match", "error");
      return;
    }
    if (formData.name && formData.email && formData.password) {
      login(
        {
          name: formData.name,
          email: formData.email,
        },
        true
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
          Create Account
        </h1>
        <p
          style={{
            color: "#6b7280",
            textAlign: "center",
            marginBottom: "32px",
          }}
        >
          Join Somros today!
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
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
              placeholder="Enter your full name"
              required
            />
          </div>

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

          <div style={{ marginBottom: "20px" }}>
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
              placeholder="Create a password"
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
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
              placeholder="Confirm your password"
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
            Create Account
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#6b7280" }}>
          Already have an account?{" "}
          <button
            onClick={() => setCurrentPage("login")}
            style={{
              background: "none",
              border: "none",
              color: "#ec4899",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Sign in
          </button>
        </p>

        {/* Demo note */}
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
          <strong>Note:</strong> Any information works for testing
        </div>
      </div>
    </div>
  );
}

export default Signup;

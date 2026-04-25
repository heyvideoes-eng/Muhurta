"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

export default function Header() {
  const { cart, user, setUser } = useApp();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.access_token) {
        setUser(data.user);
        setIsLoginOpen(false);
        alert("🔱 Welcome back to the Atelier.");
      } else {
        alert("Authentication failed.");
      }
    } catch (err) {
      alert("Login server unavailable.");
    }
  };

  return (
    <>
      <div className="announcement-bar">
        Complimentary Insured Shipping on all Heritage Orders
      </div>
      <header>
        <div className="container header-inner">
          <nav className="nav-left">
            <ul>
              <li><Link href="/">Shop</Link></li>
              <li><Link href="/collections">Collections</Link></li>
              <li><Link href="/about">The Atelier</Link></li>
            </ul>
          </nav>
          
          <Link href="/" className="logo">MUHURAT</Link>
          
          <div className="nav-right">
            <button aria-label="Search">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
            <button aria-label="Account" onClick={() => setIsLoginOpen(true)}>
              {user ? (
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--old-gold)" }}>{user.firstName || "Account"}</span>
              ) : (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              )}
            </button>
            <button aria-label="Cart" style={{ position: "relative" }} onClick={() => setIsCartOpen(true)}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              {cart.length > 0 && (
                <span style={{ 
                  position: "absolute", 
                  top: "-5px", 
                  right: "-5px", 
                  background: "var(--old-gold)", 
                  color: "white", 
                  fontSize: "9px", 
                  width: "15px", 
                  height: "15px", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  fontWeight: "600" 
                }}>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* CART DRAWER */}
      <div className={`drawer ${isCartOpen ? "active" : ""}`}>
        <div className="drawer-header">
          <h3>Your Atelier Bag</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>
        <div className="drawer-content">
          {cart.length === 0 ? (
            <p className="cart-item-empty">Your selection is currently empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
                <img src={item.image} alt={item.name} style={{ width: "80px", aspectRatio: "1/1", objectFit: "cover" }} />
                <div>
                  <h4 style={{ fontSize: "14px", fontFamily: "var(--ff-serif)" }}>{item.name}</h4>
                  <p style={{ fontSize: "12px", opacity: 0.6 }}>₹{item.price.toLocaleString()} x {item.quantity}</p>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="drawer-footer">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px" }}>
            <span>Subtotal</span>
            <span>₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}</span>
          </div>
          <Link href="/checkout" className="btn" style={{ width: "100%", textAlign: "center" }} onClick={() => setIsCartOpen(false)}>Secure Checkout</Link>
        </div>
      </div>

      {/* LOGIN DRAWER */}
      <div className={`drawer ${isLoginOpen ? "active" : ""}`}>
        <div className="drawer-header">
          <h3>{user ? "Your Heritage Portal" : "Atelier Access"}</h3>
          <button className="close-btn" onClick={() => setIsLoginOpen(false)}>✕</button>
        </div>
        <div className="drawer-content">
          {user ? (
            <div>
              <p>Welcome back, <strong>{user.firstName}</strong>.</p>
              <nav style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "15px" }}>
                <Link href="/account">Order History</Link>
                <Link href="/account">Security Settings</Link>
                <button onClick={() => setUser(null)} style={{ textAlign: "left", color: "#FF6B6B", marginTop: "20px" }}>Sign Out</button>
              </nav>
            </div>
          ) : (
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn" style={{ width: "100%" }}>Enter Atelier</button>
            </form>
          )}
        </div>
      </div>

      {(isCartOpen || isLoginOpen) && <div className="overlay active" style={{ background: "rgba(0,0,0,0.1)", backdropFilter: "blur(5px)" }} onClick={() => { setIsCartOpen(false); setIsLoginOpen(false); }}></div>}
    </>
  );
}

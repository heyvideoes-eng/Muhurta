"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useApp();
  const [step, setStep] = useState(1);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gst = subtotal * 0.03;
  const shipping = subtotal > 4999 ? 0 : 499;
  const total = subtotal + gst + shipping;

  const processOrder = () => {
    alert("🔱 Order Placed Successfully! \nYour heritage selection has been confirmed. \nRedirecting to your account...");
    clearCart();
    window.location.href = "/";
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--champagne)" }}>
      <header style={{ padding: "40px 0", textAlign: "center", borderBottom: "1px solid var(--border)", background: "var(--ivory)" }}>
        <Link href="/" className="logo">MUHURAT</Link>
      </header>

      <div className="container" style={{ padding: "60px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "60px" }}>
          
          <div className="checkout-flow">
            <div style={{ display: "flex", gap: "30px", marginBottom: "40px" }}>
              <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: step >= 1 ? "var(--old-gold)" : "rgba(0,0,0,0.4)" }}>1. Destination</span>
              <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: step >= 2 ? "var(--old-gold)" : "rgba(0,0,0,0.4)" }}>2. Shipping</span>
              <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: step >= 3 ? "var(--old-gold)" : "rgba(0,0,0,0.4)" }}>3. Payment</span>
            </div>

            {step === 1 && (
              <section style={{ background: "var(--ivory)", padding: "40px", borderRadius: "4px", border: "1px solid var(--border)" }}>
                <h2 style={{ fontSize: "32px", marginBottom: "30px" }}>Delivery <em>Destination</em></h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <input type="text" placeholder="First Name" style={{ gridColumn: "span 2", padding: "15px", border: "1px solid var(--border)" }} />
                  <input type="email" placeholder="Email Address" style={{ padding: "15px", border: "1px solid var(--border)" }} />
                  <input type="tel" placeholder="Mobile Number" style={{ padding: "15px", border: "1px solid var(--border)" }} />
                  <textarea placeholder="Complete Shipping Address" style={{ gridColumn: "span 2", padding: "15px", border: "1px solid var(--border)" }} rows={4} />
                </div>
                <button className="btn" style={{ width: "100%", marginTop: "30px" }} onClick={() => setStep(2)}>Proceed to Shipping</button>
              </section>
            )}

            {step === 2 && (
              <section style={{ background: "var(--ivory)", padding: "40px", borderRadius: "4px", border: "1px solid var(--border)" }}>
                <h2 style={{ fontSize: "32px", marginBottom: "30px" }}>Shipping <em>Curation</em></h2>
                <div style={{ border: "1px solid var(--old-gold)", padding: "20px", marginBottom: "15px", borderRadius: "4px", background: "rgba(184, 142, 47, 0.05)", display: "flex", alignItems: "center", gap: "15px" }}>
                  <input type="radio" checked readOnly />
                  <div>
                    <strong>Complimentary Insured Shipping</strong>
                    <p style={{ fontSize: "12px", opacity: 0.6 }}>3-5 Business Days • Fully Insured</p>
                  </div>
                  <span style={{ marginLeft: "auto" }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
                <button className="btn" style={{ width: "100%", marginTop: "30px" }} onClick={() => setStep(3)}>Proceed to Payment</button>
              </section>
            )}

            {step === 3 && (
              <section style={{ background: "var(--ivory)", padding: "40px", borderRadius: "4px", border: "1px solid var(--border)" }}>
                <h2 style={{ fontSize: "32px", marginBottom: "30px" }}>The <em>Secure</em> Payment</h2>
                <div style={{ border: "1px solid var(--border)", padding: "20px", marginBottom: "15px", borderRadius: "4px", display: "flex", alignItems: "center", gap: "15px" }}>
                  <img src="https://img.icons8.com/color/48/000000/razorpay.png" width="24" alt="Razorpay" />
                  <strong>Razorpay (India)</strong>
                </div>
                <button className="btn" style={{ width: "100%", marginTop: "30px" }} onClick={processOrder}>Authorize Payment</button>
              </section>
            )}
          </div>

          <aside style={{ background: "var(--charcoal)", color: "var(--ivory)", padding: "40px", borderRadius: "4px", position: "sticky", top: "40px" }}>
            <h3 style={{ fontSize: "24px", marginBottom: "25px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "15px" }}>Selection <em>Summary</em></h3>
            
            <div style={{ maxHeight: "300px", overflowY: "auto", marginBottom: "20px" }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px", opacity: 0.7 }}>
                  <span>{item.name} (x{item.quantity})</span>
                  <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px", opacity: 0.7 }}>
              <span>Shipping</span>
              <span>{shipping === 0 ? "Complimentary" : `₹${shipping}`}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px", opacity: 0.7 }}>
              <span>GST (3%)</span>
              <span>₹{gst.toLocaleString()}</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px", marginTop: "20px", display: "flex", justifyContent: "space-between", fontSize: "20px", fontWeight: 500 }}>
              <span>Total Payable</span>
              <span style={{ color: "var(--old-gold)" }}>₹{total.toLocaleString()}</span>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}

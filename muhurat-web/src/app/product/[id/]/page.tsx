"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { useParams } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useApp();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`http://localhost:3000/api/catalog/products/id/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchProduct();
  }, [id]);

  if (loading) return (
    <main>
      <Header />
      <div className="container" style={{ padding: "200px", textAlign: "center", opacity: 0.5 }}>
        Tracing Heritage...
      </div>
    </main>
  );

  if (!product) return (
    <main>
      <Header />
      <div className="container" style={{ padding: "200px", textAlign: "center" }}>
        <h2>The piece you seek is not in our current collection.</h2>
        <a href="/" className="btn" style={{ marginTop: "30px" }}>Back to Storefront</a>
      </div>
    </main>
  );

  return (
    <main>
      <Header />
      <div className="container" style={{ padding: "80px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "80px" }}>
          {/* GALLERY */}
          <div style={{ position: "sticky", top: "120px" }}>
            <div style={{ aspectRatio: "4/5", background: "var(--champagne)", overflow: "hidden" }}>
              <img src={product.image_url} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>

          {/* INFO */}
          <div>
            <span style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.3em", color: "var(--old-gold)", marginBottom: "15px", display: "block" }}>{product.category}</span>
            <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>{product.name}</h1>
            <p style={{ fontSize: "28px", marginBottom: "40px", fontWeight: 300 }}>₹{product.price.toLocaleString()}</p>
            
            <p style={{ fontSize: "16px", opacity: 0.7, marginBottom: "40px", lineHeight: 1.8 }}>{product.description}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginBottom: "60px" }}>
              <button className="btn" onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image_url })}>Add to Atelier Bag</button>
              <button className="btn btn-outline">Enquire with Stylist</button>
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "40px" }}>
              <h3 style={{ fontSize: "24px", marginBottom: "25px" }}>Technical <em>Specifications</em></h3>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "15px 0", borderBottom: "1px solid rgba(0,0,0,0.04)", fontSize: "14px" }}>
                <span style={{ opacity: 0.5, textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.1em" }}>Metal Purity</span>
                <span style={{ fontWeight: 500 }}>{product.purity || "22K BIS Hallmarked Gold"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "15px 0", borderBottom: "1px solid rgba(0,0,0,0.04)", fontSize: "14px" }}>
                <span style={{ opacity: 0.5, textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.1em" }}>Net Gold Weight</span>
                <span style={{ fontWeight: 500 }}>{product.metal_weight_gm ? `${product.metal_weight_gm} Grams` : "14.28 Grams"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

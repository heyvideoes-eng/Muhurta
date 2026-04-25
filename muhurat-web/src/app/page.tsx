"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:3000/api/catalog/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <main>
      <Header />
      
      {/* HERO SECTION */}
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1611085583191-a3b1a30a354e?auto=format&fit=crop&q=80&w=2000" alt="Muhurat Heritage" className="hero-image" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(249,247,242,0.85) 0%, rgba(249,247,242,0.3) 50%, transparent 100%)" }}></div>
        <div className="container" style={{ position: "relative", zIndex: 10 }}>
          <div className="hero-content">
            <span className="hero-eyebrow">ESTABLISHED 2024</span>
            <h1 className="hero-title">Bridging <em>Heritage</em> & Modern Ease</h1>
            <p className="hero-description">A digital atelier for the modern woman who values the weight of tradition but walks with the lightness of today.</p>
            <div style={{ display: "flex", gap: "20px" }}>
              <a href="#shop" className="btn">Explore the Edit</a>
              <a href="#story" className="btn btn-outline">Our Story</a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured container" id="shop">
        <div className="section-header">
          <h2>The <em>Signature</em> Edit</h2>
          <p>Hand-curated pieces that define the Muhurat aesthetic—where craftsmanship meets contemporary soul.</p>
        </div>
        
        {loading ? (
          <div style={{ textAlign: "center", padding: "100px", opacity: 0.5 }}>Curating Selection...</div>
        ) : (
          <div className="product-grid">
            {products.length > 0 ? products.map(product => (
              <ProductCard 
                key={product.id} 
                id={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                image={product.image_url} 
              />
            )) : (
              <div style={{ gridColumn: "span 4", textAlign: "center", opacity: 0.5 }}>The collection is being prepared.</div>
            )}
          </div>
        )}
      </section>

      {/* CATEGORIES */}
      <section className="categories container">
        <div className="category-grid">
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800" alt="Necklaces" />
            <div className="category-overlay">
              <h3 className="category-name">Necklaces</h3>
              <span className="category-link">View Collection</span>
            </div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800" alt="Earrings" />
            <div className="category-overlay">
              <h3 className="category-name">Earrings</h3>
              <span className="category-link">View Collection</span>
            </div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=800" alt="Bangles" />
            <div className="category-overlay">
              <h3 className="category-name">Bangles</h3>
              <span className="category-link">View Collection</span>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ background: "var(--charcoal)", color: "var(--champagne)", padding: "100px 0", marginTop: "100px" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "42px", marginBottom: "30px" }}>MUHURAT</h2>
          <p style={{ opacity: 0.5, maxWidth: "400px", margin: "0 auto 40px" }}>A legacy of craftsmanship, redefined for the modern era.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "40px", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.2em" }}>
            <a href="#">Instagram</a>
            <a href="#">Pinterest</a>
            <a href="#">WhatsApp</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

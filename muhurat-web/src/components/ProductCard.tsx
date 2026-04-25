"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export default function ProductCard({ id, name, price, category, image }: ProductCardProps) {
  const { addToCart } = useApp();

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <Link href={`/product/${id}`}>
          <img src={image} alt={name} />
        </Link>
        <button className="wishlist-icon">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </button>
        <button className="quick-add" onClick={() => addToCart({ id, name, price, image })}>Add to Bag</button>
      </div>
      <span className="product-tag">{category}</span>
      <h4 className="product-name">
        <Link href={`/product/${id}`}>{name}</Link>
      </h4>
      <p className="product-price">₹{price.toLocaleString()}</p>
    </div>
  );
}

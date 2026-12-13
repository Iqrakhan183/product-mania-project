import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={product.image}
        alt={product.imageAlt}
      />
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h2>{product.name}</h2>
        </div>
        <p className="product-price">
          PKR {product.price.toLocaleString("en-PK")}
        </p>
      </div>
      <button className="add-button" onClick={() => onAdd(product)}>
        Add to cart
      </button>
    </article>
  );
}

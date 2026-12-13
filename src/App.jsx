import React from "react";
import Cart from "./components/Cart.jsx";
import ProductCard from "./components/ProductCard.jsx";
import { products } from "./data/products.js";
import { useCart } from "./hooks/useCart.js";

export default function App() {
  const cart = useCart();

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Product Mania home">
          Product Mania
        </a>
        <a className="header-cart" href="#cart">
          Cart <span>{cart.itemCount}</span>
        </a>
      </header>

     

      <div className="shop-layout">
        <section className="products-section" aria-labelledby="products-heading">
          <div className="section-heading">
            <h2 id="products-heading">Shop</h2>
          
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={cart.addItem}
              />
            ))}
          </div>
        </section>

        <div id="cart">
          <Cart
            items={cart.items}
            itemCount={cart.itemCount}
            total={cart.total}
            onRemove={cart.removeItem}
            onQuantityChange={cart.updateQuantity}
          />
        </div>
      </div>

    </main>
  );
}

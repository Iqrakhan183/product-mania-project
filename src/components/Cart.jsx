import React from "react";

export default function Cart({
  items,
  itemCount,
  total,
  onRemove,
  onQuantityChange,
}) {
  return (
    <aside className="cart" aria-label="Shopping cart">
      <div className="cart-heading">
        <h2>Your cart</h2>
        <span className="cart-count" aria-label={`${itemCount} items in cart`}>
          {itemCount}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {items.map((item) => (
              <li className="cart-item" key={item.id}>
                <img src={item.image} alt="" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Rs {item.price.toLocaleString("en-PK")} each</p>
                  <div className="quantity-control" aria-label={`${item.name} quantity`}>
                    <button
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <strong>
                    PKR {(item.price * item.quantity).toLocaleString("en-PK")}
                  </strong>
                  <button
                    className="remove-button"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <span>Total</span>
            <strong>PKR {total.toLocaleString("en-PK")}</strong>
          </div>
        </>
      )}
    </aside>
  );
}

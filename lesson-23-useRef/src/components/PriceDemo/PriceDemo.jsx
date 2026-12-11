import { useState, useRef } from "react";

import PriceDisplay from "./PriceDisplay.jsx";

import "./PriceDemo.css";

const INITIAL_PRICE = 100;

export default function PriceDemo() {
  const [price, setPrice] = useState(INITIAL_PRICE);
  const prevPriceRef = useRef(null);

  return (
    <section className="demo-card" aria-labelledby="price-title">
      <h2 id="price-title">Product price</h2>

      <PriceDisplay
        productName="Wireless headphones"
        price={price}
        prevPrice={prevPriceRef.current}
      />

      <div className="demo-actions">
        <button
          className="demo-button"
          type="button"
          onClick={() => {
            prevPriceRef.current = price;
            setPrice((current) => Math.max(0, current - 10));
          }}
          disabled={price === 0}
        >
          − $10
        </button>
        <button
          className="demo-button demo-button--primary"
          type="button"
          onClick={() => {
            prevPriceRef.current = price;
            setPrice((current) => current + 10);
          }}
        >
          + $10
        </button>
        <button
          className="demo-button"
          type="button"
          onClick={() => setPrice(INITIAL_PRICE)}
        >
          Reset price
        </button>
      </div>
    </section>
  );
}

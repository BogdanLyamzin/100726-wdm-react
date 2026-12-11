import { useState } from "react";

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export default function PriceDisplay({ productName, price, prevPrice }) {
  return (
    <div className="price-display">
      <p className="price-product">{productName}</p>
      <p className="price-current" aria-live="polite">{currency.format(price)}</p>

      <dl className="price-details">
        <div>
          <dt>Previous price</dt>
          <dd>{prevPrice}</dd>
        </div>
        <div>
          <dt>Price difference</dt>
          <dd>{prevPrice ? price - prevPrice : ""}</dd>
        </div>
        <div>
          <dt>Price direction</dt>
          <dd><span aria-hidden="true">↕ </span>—</dd>
        </div>
      </dl>
    </div>
  );
}

// src/components/DeliveryCalculator.jsx
import React, { useState } from 'react';
import './DeliveryCalculator.scss';

const DeliveryCalculator = () => {
  const [receiptTotal, setReceiptTotal] = useState('');
  const [gratuityPercent, setGratuityPercent] = useState(15);
  const [finalTotal, setFinalTotal] = useState(null);
  const [tipAmount, setTipAmount] = useState(null);

  const deliveryFee = 15;

  const calculateTotal = () => {
    const base = parseFloat(receiptTotal);
    if (isNaN(base)) return;

    const tip = (base * gratuityPercent) / 100;
    const total = base + deliveryFee + tip;
    setFinalTotal(total.toFixed(2));
    setTipAmount(tip.toFixed(2));
  };

  const handleGratuityChange = (e) => {
    const value = Number(e.target.value);
    setGratuityPercent(value >= 15 ? value : 15);
  };

  const increaseGratuity = () => {
    setGratuityPercent((prev) => Math.min(prev + 1, 100));
  };

  const decreaseGratuity = () => {
    setGratuityPercent((prev) => Math.max(prev - 1, 15));
  };

  return (
    <div className="app__calculator">
      <div className="calculator">
        <h2>Delivery Fee & Tip Calculator</h2>

        <div className="calculator__form">
          {/* Receipt total input */}
          <div className="calculator__field">
            <label htmlFor="receipt">Receipt Total Amount </label>
            <div className="input-with-dollar">
              <span className="dollar-sign">$</span>
              <input
                id="receipt"
                type="text"
                value={receiptTotal}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '' || /^[0-9]*\.?[0-9]*$/.test(val)) {
                    setReceiptTotal(val);
                  }
                }}
                placeholder="0.00"
                inputMode="decimal"
              />
            </div>
          </div>

          {/* Static delivery fee */}
          <div className="calculator__field">
            <label>Delivery Fee ($)</label>
            <div className="calculator__static calculator__fee">${deliveryFee}</div>
          </div>

          {/* Gratuity input with arrows on the right */}
          <div className="calculator__field">
            <label htmlFor="gratuity">
              Gratuity (%)
              <span className="calculator__hint" style={{ marginLeft: '0px', fontSize: '1.2rem' }}>
              (Minimum 15%)
              </span>
            </label>
            <div className="gratuity-input-wrapper">
              <input
                id="gratuity"
                type="number"
                min="15"
                value={gratuityPercent}
                onChange={handleGratuityChange}
              />
              <div className="gratuity-buttons">
                <button className="gratuity-btn" onClick={increaseGratuity}>▲</button>
                <button className="gratuity-btn" onClick={decreaseGratuity}>▼</button>
              </div>
            </div>
            <p style={{ fontSize: '0.96rem', color: '#787878', marginTop: '4px' }}>
              Use arrows to change % gratuity.
            </p>
          </div>

          {/* Submit button */}
          <button onClick={calculateTotal}>Calculate Total</button>

          {/* Final result */}
          {finalTotal && (
            <div className="calculator__result">
              <strong>Total Due: ${finalTotal}</strong>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeliveryCalculator;

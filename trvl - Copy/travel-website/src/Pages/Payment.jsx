import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { plan, totalPrice, formData } = location.state || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`✅ Payment Successful!\n\nTrip: ${plan?.title}\nAmount Paid: ₹${totalPrice}`);

    //Redirect to Confirmation Page with all data
    navigate("/confirmation", {
      state: {
        plan,
        totalPrice,
        formData,
      },
    });
  };

  return (
    <div className="payment-container">
      {/* Progress Bar */}
      <div className="progress-bar">
        <span className="step completed">Booking Details</span>
        <span className="step active">Payment Gateway</span>
        <span className="step">Booking Confirmation</span>
      </div>

      {/*Modern Payment Box */}
      <div className="payment-box fade-in">
        <div className="payment-header">
          <img
            src="https://cdn-icons-png.flaticon.com/512/686/686339.png"
            alt="Brand Logo"
            className="brand-logo"
          />
          <h2 className="payment-title">Secure Payment</h2>
        </div>
        <p className="payment-subtitle">You're paying</p>
        <p className="payment-amount">₹ {totalPrice ?? "0.00"} INR</p>

        {/* Card Preview */}
        <div className="card-preview">
          <div className="card-chip" />
          <div className="card-info">
            <div className="card-number">•••• •••• •••• 1234</div>
            <div className="card-holder">Your Name</div>
          </div>
        </div>

        {/* Payment Form */}
        <form className="payment-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
          </div>
          <div className="input-row">
            <input type="text" placeholder="Card number" required />
            <input type="text" placeholder="CVV" required />
          </div>
          <div className="input-row">
            <input type="text" placeholder="MM / YY" required />
          </div>

          <p className="payment-method-label">Choose a payment method</p>
          <div className="card-icons">
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196561.png"
              alt="Visa"
              className="payment-icon"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196578.png"
              alt="Mastercard"
              className="payment-icon"
            />
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.tuYalZe2SOHuvjtZkDDJ5gHaFf?pid=Api&P=0&h=180"
              alt="PhonePe"
              className="payment-icon phonepe-icon"
            />
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.hIOdbnEWDYmWONgZli2qJgHaHa?pid=Api&P=0&h=180"
              alt="Paytm"
              className="payment-icon paytm-icon"
            />
          </div>

          <button type="submit" className="submit-payment-btn">
            Pay Securely
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;

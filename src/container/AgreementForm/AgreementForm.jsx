import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ⬅ Added
import './AgreementForm.scss';

const AgreementForm = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate(); // ⬅ Added

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isChecked) {
      setIsSubmitted(true);
    }
  };

  const handleBackClick = () => {
    navigate('/');
  };

  return (
    <div className="agreement-page" style={styles.page}>
      <h1 style={styles.heading}>Service Agreement</h1>

      {!isSubmitted ? (
        <>
          <div style={styles.agreementBox}>
            <p>
              This Service Agreement outlines the terms and conditions under which Desert⇒Delivery.lv provides its delivery services.
              By agreeing to this form, you accept all conditions stated below, including responsibilities, fees, and limitations.
            </p>
            <ul>
              <li>All deliveries are made within the service zones agreed upon during booking.</li>
              <li>Customers must ensure accurate delivery addresses and contact info.</li>
              <li>Deliveries must be paid in full before or upon receipt.</li>
              <li>DesertDeliver.Lv guarantee to refund any damaged or wrong item after the order is delivered to your door.</li>
              <li>We are not responsible for delays due to unforeseen events.</li>
              <li>Service may be refused if terms are not respected.</li>
            </ul>
            <p>
              Please confirm you’ve read and agree to these conditions by checking the box and submitting this form.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
                style={styles.checkbox}
              />
              I have read and agree to the terms of the Service Agreement.
            </label>
            <button
              type="submit"
              disabled={!isChecked}
              style={{
                ...styles.submitButton,
                backgroundColor: isChecked ? '#007BFF' : '#aaa',
                cursor: isChecked ? 'pointer' : 'not-allowed',
              }}
            >
              Submit Agreement
            </button>
          </form>
        </>
      ) : (
        <div style={styles.confirmation}>
          <h2>✅ Thank you!</h2>
          <p>Your agreement has been received and recorded.</p>
          <button onClick={handleBackClick} style={styles.backButton}>
            ⬅ Back to Home
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  page: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
    color: '#333',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  agreementBox: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: '#f9f9f9',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '1rem',
  },
  checkbox: {
    marginRight: '0.5rem',
    width: '20px',
    height: '20px',
  },
  submitButton: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
  },
  confirmation: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#e6ffe6',
    borderRadius: '8px',
  },
  backButton: {
    marginTop: '1.5rem',
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#444',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default AgreementForm;

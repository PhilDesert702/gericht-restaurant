import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SubHeading } from '../../components';
import { images } from '../../constants';
import './ServicesFee.scss';
import '../../components/Calculator/DeliveryCalculator.scss';

const ServicesFee = () => {
  const navigate = useNavigate();
  const [pinError, setPinError] = useState(false);

  const handleProtectedClick = () => {
    const pin = prompt("Enter PIN to access the agreement:");
    if (pin === "4321") {
      navigate("/agreement");
    } else {
      setPinError(true);
      alert("Incorrect PIN. Access denied.");
    }
  };

  return (
    <div className='app__servicesFee flex__center section__padding' id="servicesfee">
      <div className='app__servicesFee-title'>
        <SubHeading title="Our Prestations" />
        <h1 className="headtext__cormorant1">Services & Fee</h1>
      </div>

      <div className="app__servicesFee-container">
        {/* Left Side Content */}
        <div className="app__servicesFee-menu_delivery">
          <p className="app__servicesFee-menu_heading">Service Delivery: $15</p>
          <p className='p__opensans7'>
            This is the Services Provided from the in-Store pick-up to your door's Delivery. <br />
            <br />
            =&gt; Services Provided:
            Desert Delivery.Lv agrees to purchase and deliver groceries and food items from Trader Joe’s on behalf of the Customer to [Delivery Address].<br /><br />
            =&gt; Payment Terms:
            </p>
              <ul>
              <li>• The Customer agrees to reimburse Desert Delivery.Lv for the full cost of the purchased groceries upon delivery.</li>
            
              <li>• The total amount due includes the cost of groceries and a delivery fee of $15.</li></ul><br />
            <br />
            =&gt; Note: DesertDelivery.Lv will refund any damaged or wrong item after the order is delivered to your door.
          
        </div>

        {/* Center Image */}
        <div className="app__servicesFee-menu_img">
          <img src={images.ourservicesfee} alt="menu__img" />
          <div className="app__services_fee-links_payments">
            <h1 className="app__footer-headtext1">Accepted Payments</h1>
            <br />
            <p className="p__opensans">—— STRIKE ——</p>
            <p className="p__opensans">—— ZELLE ——</p>
            <p className="p__opensans">—— PAYPAL ——</p>
          </div>
        </div>

        {/* Right Side Content */}
        <div className="app__servicesFee-menu_gratuity">
          <p className="app__servicesFee-menu_heading">Service Gratuity: 15%</p>
          <br />
          <p className='p__opensans8'>
            This is the % estimation tip that is calculated on the total amount store receipt.
            To give you an insight of it,
            <br />e.g. Your store receipt has a total amount of $150
            so the gratuity will be $22.50. 
            <p>Note that If later you place a double orders at the same day I will charge you the Pick up & delivery just for one order.</p> 
            E.g. your second order is at Starbuck so I can stop there and pick-up drinks on the way!
            For the best products available, it's best to place your orders for the morning rather then later in the day. Especially Produce, Bakery, Popular items or fresh and Seasonal items. 
             In my time as a shopper, earning your trust is always my goal in a service that I have really grown to enjoy and take much pride in. 
          </p>
        </div>
      </div>

      {/* Buttons Wrapper: groups both buttons to move up/down together */}
      <div className="buttons-wrapper">
        <Link 
          to="/calculator" 
          className="custom__buttonC"
          onClick={() => console.log("Calculator clicked")}
        >
          🧮 Calculator
        </Link>

        <button 
          className="custom__button2" 
          onClick={handleProtectedClick}
        >
          Read & Sign Agreement
        </button>
      </div>
    </div>
  );
};

export default ServicesFee;

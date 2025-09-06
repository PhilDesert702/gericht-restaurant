import React from 'react';
import { Link } from 'react-router-dom';
import { SubHeading } from '../../components';
import { images } from '../../constants';
import './FindUs.scss';

const FindUs = () => (
  <div className="app__findus app__wrapper6 section__padding" id="contact">
    
    <div className="app__wrapper6_info">
      <div className="app__findus-title">
        <SubHeading title="Contact" className="p__opensans" />
        <h1 className="headtext__cormorant6">Visit Us</h1>
        <br />
      </div>

      <div className="app__wrapper6-content">
        <p className="p__opensans">
          Desert=&gt; Delivery.Lv
          <br />
          Spring Valley Drive, Las Vegas, NV 89103, USA
        </p>
        <p className="p__cormorant6">Opening Hours for Deliveries</p>
        <p className="p__opensans5">All Orders must be scheduled 48h prior Delivery.</p>
        <p className="p__opensans5">Tue - Fri: 10:00 am - 05:00 pm</p>
        <p className="p__opensans5">Saturday: 09:00 am - 12:00 am</p>
      </div>

      <Link to="/auth" className="custom__button_findus">BECOME A CLIENT</Link>
    </div>

    {/* IMAGE OF THE MAP-NIGHT */}
    <div className="app__wrapper6_img1">
      <img src={images.gpsmapnight} alt="GPS map night" className="gpsmap-img" />
    </div>

    {/* Delivery Areas */}
    <div className="app__findus-links_delivery-areas">
      <h1 className="app__findus-headtext">Delivery Areas</h1>
      <p className="p__opensans">—— SPRING VALLEY ——</p>
      <p className="p__opensans">—— SUMMERLIN ——</p>
      <p className="p__opensans">—— HENDERSON ——</p>
    </div>

    {/* IMAGE OF THE GPS-SIGN */}
    <div className="app__wrapper7_img2">
      <img src={images.mapsign} alt="Map sign" />
    </div>

    {/* IMAGE OF THE CAR */}
    <div className="app__wrapper8_img3">
      <img className="car-img" src={images.TeslaFoodDeliveryLV} alt="Tesla Food Delivery LV" />
    </div>

  </div>
);

export default FindUs;

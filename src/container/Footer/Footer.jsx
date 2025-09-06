import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { FooterOverlay, Newsletter } from '../../components';
import { images } from '../../constants';
import './Footer.scss';

const Footer = () => (
  <div className="app__footer section__padding" id="login">
    <FooterOverlay />
    <Newsletter />

    {/* Contact Us */}
    <div className="app__footer-links">
      <div className="app__footer-links_contact">
        <h1 className="app__footer-headtext">Desert=&gt;{' '} Delivery.Lv</h1>
        <p className="p__opensans">Spring Valley, Las Vegas.<br/>Nevada 89103, USA.</p>
      </div>

      {/* Desert=> Delivery */}
      <div className="app__footer-links_logo"> 
        <h1 className="app__footer-headtext">'Purpose on every Route'</h1>     
        <p className="p__opensans" style={{ color: 'var(--color-golden)' }}> 
          "The best way to find yourself is to lose yourself in the service of others."
        </p>
        <img src={images.spoon} alt="spoon" className="spoon7__img" style={{ marginTop: 5 }} />
        <div className="app__footer-links_icons">
          <FiFacebook />
          <FiTwitter />
          <FiInstagram />
        </div>
      </div>

      {/* Delivery Areas */}
      <div className="app__footer-links_delivery-areas">
        <h1 className="app__footer-headtext">Delivery Areas</h1>
        <p className="p__opensans">—— SPRING VALLEY ——</p>
        <p className="p__opensans">—— SUMMERLIN ——</p>
        <p className="p__opensans">—— HENDERSON ——</p>
      </div>
    </div>

    <div className="footer__copyright"> 
  <p className="p__opensans6" style={{ listStyleType: 'none', textIndent: '-0.2rem', paddingLeft: '0' }}>
  2025 Desert=&gt;Delivery.Lv
    <br />
    © All Rights Reserved.
  </p>
</div>
  </div> // ✅ closing tag for the top-level <div>
);

export default Footer;
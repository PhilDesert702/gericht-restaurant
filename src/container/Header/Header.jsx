import React from 'react';
import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Header.scss';
import CenteredImage from '../../components/CenteredImage/CenteredImage'; // ✅ Import

// ✅ Local wrapper component for this one-time usage
const CustomSubHeading = () => (
  <div className="header__custom-subheading">
    <SubHeading title="With" />
    {/* If your spoon is a separate element (an image) you can include it here */}
   {/* <img src={images.spoon} alt="spoon" className="subheading__spoon" />  */}
  </div>
);

const Header = () => (
  <div className="app__header1 flex__center app__wrapper1 section__padding" id="home">
    <CustomSubHeading />
    
    {/* TEXT BLOCK */}
    <div className="app__wrapper1_info1 app__wrapper1_text">

      <h1 className="delivery-title">
        <span className="desert-word">Desert =&gt;</span>
        <br />  Delivery.lv
        <span className="title-with-icon">
          <img 
            src={images.goldencrown} 
            alt="golden crown" 
            className="menu-icon0" 
          />
        </span>
      </h1>

      <br /><br /><br />

      <h2 className="get-to-your-door-text">
        <div style={{ marginBottom: '0.4rem' }}> 
          <p className="p__cormorant">Get to your door all your favorite products From</p>
        </div>
      </h2>

      <h1 className="headtext__cormorant8">Trader Joe's</h1>
      <br /> 
      <button 
        type="button" 
        className="custom__button" 
        onClick={() => window.open("https://www.traderjoes.com/home", "_blank")}
      >
        Explore the Store
      </button>
    </div>

    {/* IMAGE BLOCK */}
    <div className="app__wrapper1_img1">
      <CenteredImage />
    </div>
  </div>
);

export default Header;
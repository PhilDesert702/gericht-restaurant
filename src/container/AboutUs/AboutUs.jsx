import React from 'react';
import { SubHeading } from '../../components';
import { images } from '../../constants';
import './AboutUs.scss';

const AboutUs = () => (
  <div className='app__aboutus flex__center section__padding1' id="about">

    {/* Overlay title section */}
    <div className="app__aboutus-overlay flex__center">
      <div className='app__aboutus-title'> 
        <SubHeading title="AboutUs" />
        <br />
        <h1 className="headtext__cormorant2">
          <span className="title-with-icon1">
            DesertDelivery.Lv
            <img 
              src={images.goldencrown} 
              alt="golden crown" 
              className="menu-icon1" 
            />
          </span>
        </h1>
      </div>
    </div>

    {/* Main content section */}
    <div className='app__aboutus-content flex__center'>

      {/* Services block */}
      <div className='app__aboutus-content_services'>
        <h1 className='headtext__cormorant_AboutUs'>My Services</h1>
        <br />
        <img src={images.spoon} alt="about_spoon" className='spoon4__img' />
        <p className='p__opensans10'>
          Bonjour☀️ I'm Phil, your future personal Shopper.
          Whatever you need, I'm here to bring you the best quality delivery service. I can shop anywhere, including local shops.
          You'll always pay the in-store price.
          I will only find the best of what's available and contact you if there’s no logical replacement. If you don’t hear from me,
          it means everything was perfectly available and clear. < br/>"The best way to find yourself is to lose yourself in the service of others".{/*And yes, I must confess that TRADER JOE's is my favorite place to shop! */}
        </p>
        <br />
        <button type="button" className="custom__button_aboutus1">
        Desert=&gt;Delivery.Lv
        </button>

        {/* <a href="#home">
          <button type="button" className="custom__button4">Desert=&gt;Delivery.Lv</button>
        </a> */}
      </div>

      {/* Image block */}
      <div className='app__aboutus-content_sunset flex__center'>
        <img src={images.aboutus} alt='aboutus' />
      </div>

      {/* History block */}
      <div className='app__aboutus-content_history'>
        <h1 className='headtext__cormorant_AboutUs'>My History</h1>
        <br />
        <img src={images.spoon} alt="about_spoon" className='spoon4__img' />
        <p className='p__opensans10'>
          I'm a native from Southern France and I've been delivering in the city of lights for over seven years.
          I’ve completed thousands of deliveries and I have a good knowledge of the city and stores locations.
          This job brings me enrichment, knowledge and an overview about how that city evolves. Pick-up & delivery is not just a task and duty, but it's a passion.
          Earning your trust is always my priority in a service that I truly enjoy and take great pride in. Thanks!
        </p>

        {/* <a href="#home">
          <button type="button" className="custom__button4">Desert=&gt;Delivery.Lv</button> */}
           {/* Button with hover effect only </a>*/}   
        <button type="button" className="custom__button_aboutus2">
        Desert=&gt;Delivery.Lv
        </button>
      </div>
      </div>
      </div>
);

export default AboutUs;
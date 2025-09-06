import React from 'react';
// Note: The "Chef" page has been replaced by "AnyList"
import { SubHeading } from '../../components';
import { images } from '../../constants';
import './AnyList.scss';

const AnyList = () => (
  <div className='app__anylist app__wrapper flex__center section__padding' id="anylist">
      <div className="app__anylist-overlay flex__center"></div>
      <div className="app__anylist-wrapper">
  <div className="app__wrapper1_img">
    <img src={images.anylistmain} alt="anylist main" />
  </div>
      {/* TEXT BELOW IMAGE (Centered) */}
      <div className="app__wrapper1_text">
        <p>
          AnyList makes your shopping easy!
        </p>
      </div>

      <div className='app__anylist-title'>
        {/* USEFUL INFORMATION */}
        <SubHeading title="Useful Information" /> 
        <h1 className="Anylist_headtext__cormorant">How to Shop Online?</h1>
      </div>
    </div>

    <div className="app__anylist-content">
      <div className="app__anylist-content_quote">
        <img src={images.quote} alt="quote" />

        {/* NOTE: text content of "How to Shop Online": */}
        <div className="custom-list-container">
          <ul className="p__opensans custom-list">
     <li style={{ listStyleType: 'none', textIndent: '1.55rem', paddingLeft: '0' }}>
  Go to the AnyList Website by clicking this link =&gt;{' '}
  <a
    href="https://www.anylist.com"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: '#DCCA87' }}
  >
    https://www.anylist.com
  </a>
</li>
            <li>Download the AnyList App on your phone or computer.</li>
            <li>Create your account in 5 minutes, that's pretty easy.</li>
            <li>Using your email, I'll connect your account with my AnyList Pro-account.</li>
            <li>Note: Since our accounts are linked, I'll also see your Shopping-list on my screen.</li>
            <li>In the "List" section, you'll see a "Trader Joe's Standard List". Duplicate it and rename it!</li>
            <li>Search & select the items you wanna buy and even can add new items to your personal Listing.</li>
            <li>Once your listing is completed, schedule a convenient day/time for your delivery 
              <p>by clicking the right Side-button:</p></li>
          </ul>

          <div className="book-now-container">
            <button className="book-now-button">
                BOOK NOW
            </button>
          </div>
          <br />
          <ul className="p__opensans custom-list">
          <li>Important: All orders must be placed 48 hours prior the delivery day.</li>
           <li>The time you schedule on the calendar is the time when the "in-Store-Shopping" will START
            and not 
            <br />the time of your delivery, e.g: your schedule is set at 9AM so you'll be delivered around 12PM</li>
           <li>Consider being delivered no farther than 3 hours after the "in-Store-Shopping" has started.</li>
    
          {/* <p className="p__opensans_anylist"> */}
          <li>Note: On the AnyList Virtual Store, each Trader Joe's item has an approximate price.</li> 
          <li>You'll get the real price after the checking-out at the store (you'll get the receipt).</li>  
           </ul>
        </div>
      </div>
    </div>
    <br />
    <div className="app__chef-sign">
      <p>Your Shopper, Phil</p>
      <p className="p__opensans">Driver Operator!</p>
      <img src={images.sign} alt="signature" />
    </div>
  </div>
);

export default AnyList;
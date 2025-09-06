
/*  MODEL page Taken from the MenuItem.jsx */

import React from 'react';
// import './ServicesCharges.scss';

const ServicesCharges = ({ title, price, tags }) => (
  <div className="app__servicessharges">
    <div className="app__servicessharges-head">
      <div className="app__servicessharges-name">
        <p className="p__cormorant" style={{ color: '#DCCA87' }}>{title}</p>
      </div>
      {/* <div className="app__servicessharges-dash" /> */}
      {/* <div className="app__servicessharges-price"> */}
        {/* <p className="p__cormorant">{price}</p> */}
      {/* </div> */}
    </div>

    <div className="app__servicescharges-sub">
      <p className="p__opensans" style={{ color: '#AAAAAA' }}>{tags}</p>
    </div>
  </div>
);

export default ServicesCharges;
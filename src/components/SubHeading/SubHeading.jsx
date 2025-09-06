import React from 'react';
import { images } from '../../constants';

/* The SubHeading is the spoon and to set-up the measure of it you must go into App.css */
const SubHeading = ({ title }) => (
  <div style={{ marginBottom: '0.14rem' }}>
    <p
      className='p__opensans1'
      style={{ fontSize: '24px', fontWeight: 'bold', color: '#AAAAAA' }} // ✅ Font size and bold
    >
      {title}
    </p>
    <img src={images.spoon} alt="spoon" className='spoon__img' />
  </div>
);

export default SubHeading;
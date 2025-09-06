// src/components/CenteredImage/CenteredImage.jsx
import React from 'react';
import { images } from '../../constants';
import './CenteredImage.scss'; // or place styles directly into Header.scss

const CenteredImage = () => (
  <img 
    src={images.mainscreen} 
    alt="mainscreen" 
    className="styled-image" 
  />
);

export default CenteredImage;

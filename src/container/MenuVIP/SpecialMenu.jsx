import React from 'react';
import { SubHeading, MenuItem } from '../../components';
import { images, data } from '../../constants';
import './SpecialMenu.scss';

const SpecialMenu = () => {
  return (
    <div className='app__specialMenu flex__center section__padding' id="menuvip">
      <div className='app__specialMenu-title'> 
        <SubHeading title="Top 10 VIP Selection" />
        <h1 className="headtext__cormorant5">Topshelf Cellar's
           < br/>< br/>
           <p>Special</p></h1>
        <img src={images.goldencrown} alt="menu__img" className="menu-icon3" />

        {/* Button with hover effect only */}
        <button type="button" className="custom__button1">
          Made in France
        </button>
      </div>

      <div className="app__specialMenu-container">
        {/* Left Side Content */}
        <div className="app__specialMenu-menu_wine">
          <p className="app__specialMenu-menu_heading">
            <img src={images.francemap} alt="menu__img" className="menu-icon4" />
            Fine Champagnes
            <img src={images.ruinartmini} alt="menu__img" className="menu-icon4" />
          </p>
          <div className="app__specialMenu_menu_items">
            {data.wines.map((wine, index) => (
              <MenuItem key={wine.title + index} title={wine.title} price={wine.price} tags={wine.tags} />
            ))}
          </div>
        </div>

        {/* Center Image */}
        <div className="app__specialMenu-menu_img1">
          <img src={images.veuveclicquot} alt="menu__img" />
        </div>

        {/* Right Side Content */}
        <div className="app__specialMenu-menu_cocktails">
          <p className="app__specialMenu-menu_heading">
            <img src={images.paniergourmand} alt="menu__img" className="menu-icon4" />
            Paniers Gourmets
            <img src={images.francemap} alt="menu__img" className="menu-icon4" />
          </p>
          <div className="app__specialMenu_menu_items">
            {data.cocktails.map((cocktail, index) => (
              <MenuItem key={cocktail.title + index} title={cocktail.title} price={cocktail.price} tags={cocktail.tags} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialMenu;
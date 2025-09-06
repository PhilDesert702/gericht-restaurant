import { useAuth0 } from "@auth0/auth0-react";
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from 'react-icons/gi';
import { MdOutlineRestaurantMenu } from 'react-icons/md';
import images from '../../constants/images';
import './Navbar.scss';

const PinPrompt = ({ pin, setPin, handleSubmit }) => (
  <div className="pin-container">
    <h5 style={{ color: 'var(--color-golden)' }}>Enter PIN to access MenuVIP</h5>
    <input
      type="password"
      value={pin}
      onChange={(e) => setPin(e.target.value)}
      placeholder="Enter PIN"
      autoFocus
    />
    <button onClick={handleSubmit}>Submit</button>
  </div>
);

const Navbar = () => {
  const { isAuthenticated, loginWithRedirect, logout } = useAuth0();
  const [toggleMenu, setToggleMenu] = useState(false);
  const [pin, setPin] = useState('');
  const [accessGranted, setAccessGranted] = useState(localStorage.getItem('menuVIPAccess') === 'true');
  const [showPinInput, setShowPinInput] = useState(false);
  const [visible, setVisible] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();
  const isAuthPage = location.pathname === "/auth";

  const correctPin = '4321';

  useEffect(() => {
    const menuVipSection = document.getElementById('menuvip');
    if (menuVipSection) {
      menuVipSection.style.display = accessGranted ? 'block' : 'none';
    }
  }, [accessGranted]);

  const handlePinSubmit = () => {
    if (pin === correctPin) {
      localStorage.setItem('menuVIPAccess', 'true');
      setAccessGranted(true);
      setShowPinInput(false);
      setPin('');
      setToggleMenu(false);
    } else {
      alert('Incorrect PIN');
      setPin('');
    }
  };

  useEffect(() => {
    if (isAuthPage) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavbarVisibility = () => {
      const currentScrollY = window.scrollY;
      setVisible(currentScrollY <= lastScrollY || currentScrollY <= 50);
      lastScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbarVisibility);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAuthPage]);

  if (isAuthPage) return null;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setTimeout(() => scrollToSection(id), 100); // Retry until it appears
    }
  };

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    if (location.pathname === "/") {
      scrollToSection(id);
    } else {
      navigate("/");
      setTimeout(() => scrollToSection(id), 300); // Delay for route transition
    }
    setToggleMenu(false);
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'AnyList', id: 'anylist' },
    {
      name: 'MenuVIP',
      id: 'menuvip',
      onClick: (e) => {
        if (!accessGranted) {
          e.preventDefault();
          setShowPinInput(prev => !prev);
        } else {
          handleSectionClick(e, 'menuvip');
        }
      },
    },
    { name: 'Services_Fee', id: 'servicesfee' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`app__navbar ${visible ? 'navbar-visible' : 'navbar-hidden'}`}>
      <div className='app__navbar-logo'>
        <img src={images.desertdeliverylv} alt="Desert Delivery Logo" />
      </div>

      <ul className='app__navbar-links'>
        {navLinks.map(({ name, id, onClick }) => (
          <li className='p__opensans' key={name}>
            <a href={`#${id}`} onClick={(e) => onClick ? onClick(e) : handleSectionClick(e, id)}>
              {name}
            </a>
            {name === 'MenuVIP' && showPinInput && !accessGranted && (
              <PinPrompt pin={pin} setPin={setPin} handleSubmit={handlePinSubmit} />
            )}
          </li>
        ))}
      </ul>

      <div className="app__navbar-login">
        <ul className="app__navbar-login-links">
          <li className="p__opensans login-register-item">
            <Link to="/auth">
              <span className="login-icon" role="img" aria-label="user">👤</span>
              <span className="login-label">Login</span>
              <span className="login-slash"> / </span>
              <span className="register-label">Register</span>
            </Link>
          </li>
          <li className="p__opensans">
            <Link to="/calculator">🧮Simulator</Link>
          </li>
        </ul>
      </div>


{/* ----------  SMALL SCREEN SECTION ----------  */}

      <div className='app__navbar-smallscreen'>
        <GiHamburgerMenu
          color="#fff"
          fontSize={40}
          className="menu-icon large-hamburger"
          onClick={() => setToggleMenu(true)}
        />

        {toggleMenu && (
          <div className='app__navbar-smallscreen_overlay flex__center slide-bottom'>
            <MdOutlineRestaurantMenu
              fontSize={35}
              className="overlay__close"
              onClick={() => {
                setToggleMenu(false);
                setShowPinInput(false);
                setPin('');
              }}
            />
            <ul className='app__navbar-smallscreen_links'>
              {navLinks.map(({ name, id, onClick }) => (
                <li key={name}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => onClick ? onClick(e) : handleSectionClick(e, id)}
                  >
                    {name}
                  </a>
                  {name === 'MenuVIP' && showPinInput && !accessGranted && (
                    <PinPrompt pin={pin} setPin={setPin} handleSubmit={handlePinSubmit} />
                  )}
                </li>
              ))}

     {/* ADD Calculator link to the small screen menu here */}
<li className="p__opensans calculator-link">
  <Link to="/calculator" onClick={() => setToggleMenu(false)}>
    <span className="calculator-icon">🧮</span> Simulator
  </Link>
</li>

              <li className="p__opensans login-register-item">
  <Link to="/auth" onClick={() => setToggleMenu(false)}>
    <span className="login-icon" role="img" aria-label="user">👤</span>
    <span className="login-label">Login</span>
    <span className="login-slash">/</span>
    <span className="register-label">Register</span>
  </Link>
</li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

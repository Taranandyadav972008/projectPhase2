import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Nepal Tourism</h1>
          </div>
          <nav className="nav">
            <ul>
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><NavLink to="/destinations">Destinations</NavLink></li>
              <li><NavLink to="/culture">Culture</NavLink></li>
              <li><NavLink to="/trekking">Trekking</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
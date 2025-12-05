import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Welcome to Nepal</h2>
            <p>Land of the Himalayas, ancient cultures, and breathtaking landscapes</p>
            <Link to="/destinations" className="btn">Explore Nepal</Link>
          </div>
        </div>
      </section>

      <section className="highlights section-padding">
        <div className="container">
          <h2 className="text-center">Why Visit Nepal?</h2>
          <div className="highlight-cards">
            <div className="card">
              <h3>Majestic Mountains</h3>
              <p>Home to 8 of the world's 14 highest peaks, including Mount Everest.</p>
            </div>
            <div className="card">
              <h3>Rich Culture</h3>
              <p>Experience diverse traditions, festivals, and ancient heritage sites.</p>
            </div>
            <div className="card">
              <h3>Wildlife & Nature</h3>
              <p>Explore national parks with rare species and pristine natural beauty.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-facts section-padding">
        <div className="container">
          <h2 className="text-center">Nepal at a Glance</h2>
          <div className="facts-grid">
            <div className="fact">
              <h3>Capital</h3>
              <p>Kathmandu</p>
            </div>
            <div className="fact">
              <h3>Population</h3>
              <p>~30 million</p>
            </div>
            <div className="fact">
              <h3>Area</h3>
              <p>147,516 km²</p>
            </div>
            <div className="fact">
              <h3>Official Language</h3>
              <p>Nepali</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
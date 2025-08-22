import React from 'react';
import '../styles/HeroSection.css';
import hero_img from '../assets/hero.png'
import { Link } from 'react-router-dom';
const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Savourez Votre Petit-Déjeuner</h1>
          <p>Commencez la journée avec des plats frais et délicieux</p>
    


        </div>
        <div className="hero-image">
          <img src={hero_img} alt="Petit-déjeuner" />
        </div>
      </div>
    </section>
  );
};



export default HeroSection;
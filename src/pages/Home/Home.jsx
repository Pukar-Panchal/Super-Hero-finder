import React from 'react';
import './Home.css';
import Navbar from '../../Components /Navbar/Navbar';
import hero_txt from '../../assets/hero-txt.jpg'


const Home = () => {
  return (
    <div className='home'>
      <div className="hero">
        <Navbar />
        <div className="hero-banner-container">
          <img src={hero_txt} alt="" className='hero_txt'/>
          <div className="hero-content">
            <h1>Unleash the Power Within</h1>
            <p>Discover the ultimate showdown between Superheroes and Villains.</p>
          </div>
          <div className="search-Character">
            <input type="text" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
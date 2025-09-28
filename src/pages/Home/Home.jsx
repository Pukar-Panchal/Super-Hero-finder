import React, { useState } from "react";
import "./Home.css";
import Navbar from "../../Components /Navbar/Navbar";
import hero_txt from "../../assets/hero-txt.jpg";
import Tiles from "../../Components /Tiles/Tiles";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [query, setQuery] = useState("");
  const native = useNavigate();

  const handle_key_down = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!query) return;
      native(`/search/${query.toLocaleLowerCase()}`);
    }
  };

  return (
    <div className="home">
      <div className="hero">
        <Navbar />
        <div className="hero-banner-container">
          <img src={hero_txt} alt="" className="hero_txt" />
          <div className="hero-content">
            <h1>Unleash the Power Within</h1>
            <p>
              Discover the ultimate showdown between Superheroes and Villains.
            </p>
          </div>
          <div className="search-Character">
            <input
              type="text"
              placeholder="Search your pokemon..."

              onChange={(e) => {
                setQuery(e.target.value);
              }}
              
              value={query}
              onKeyDown={handle_key_down}
            />
          </div>
          <Tiles />
        </div>
      </div>
    </div>
  );
};

export default Home;

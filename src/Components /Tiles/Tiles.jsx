import React, { useEffect, useState } from "react";
import "./Tiles.css";
import card_data from '../../assets/tiledata'

const Tiles = () => {

  return (
    <div className="tiles-conatiner">
      {card_data.map((p, index) => (
        <div key={index} className="tile">
          <img src={p.img} alt={p.name} />
          <h3>{p.name}</h3>
        </div>
      ))}
    </div>
  );
};

export default Tiles;

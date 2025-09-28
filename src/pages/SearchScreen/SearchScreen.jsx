import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SearchScreen.css";
import { useParams } from "react-router-dom";

const SearchScreen = () => {
  const [pokemon, setPokemon] = useState(null);
  const { name } = useParams();
  const [error, setError] = useState("");
  const [battleMoves, setBattleMoves] = useState([]);
  const [evolutions, setEvolutions] = useState([]);

  // Fetch evolutions recursively with sprites
  const getEvolutionsWithSprites = async (chain) => {
    const evolutions = [];
    const res = await axios.get(
      `https://pokeapi.co/api/v2/pokemon/${chain.species.name}`
    );
    evolutions.push({
      name: chain.species.name,
      sprite: res.data.sprites.front_default,
    });

    for (const c of chain.evolves_to) {
      const subEvo = await getEvolutionsWithSprites(c);
      evolutions.push(...subEvo);
    }

    return evolutions;
  };

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setError("");

        // 1️⃣ Fetch main Pokémon
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );
        setPokemon(res.data);
        setBattleMoves(res.data.moves);

        // 2️⃣ Fetch species → evolution chain
        const speciesRes = await axios.get(res.data.species.url);
        const evolutionRes = await axios.get(
          speciesRes.data.evolution_chain.url
        );

        // 3️⃣ Fetch evolutions with sprites
        const evoWithSprites = await getEvolutionsWithSprites(
          evolutionRes.data.chain
        );
        setEvolutions(evoWithSprites);
      } catch {
        setError("Pokemon not Found 😔");
      }
    };

    fetchPokemon();
  }, [name]);

  if (error) return <h3>{error}</h3>;
  if (!pokemon) return <h3>Loading...</h3>;

  return (
    <div className="SearchScreen">
      <div className="pokemon-container">
        {/* Current Pokémon */}
        <div className="searchScreen_tile">
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <h3>{pokemon.name}</h3>
        </div>

        {/* Evolution chain */}
        {evolutions.length > 0 && (
          <div className="evolution-chain">
            {evolutions
              .filter((evo) => evo.name !== pokemon.name) // skip current Pokémon
              .map((evo, i) => (
                <div key={i} className="evolution-tile">
                  <img src={evo.sprite} alt={evo.name} />
                  <p>{evo.name}</p>
                </div>
              ))}
          </div>
        )}
      </div>

      <div className="battle-info">
        <p>Height: {pokemon.height}</p>
        <div className="battle-moves">
          {battleMoves.slice(0, 10).map((m, index) => (
            <p key={index}>Move: {m.move.name}</p>
          ))}
        </div>
        <p>Weight: {pokemon.weight}</p>
      </div>
    </div>
  );
};

export default SearchScreen;

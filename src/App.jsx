
import React from 'react';
import Home from './pages/Home/Home';
import { Route, Routes } from 'react-router-dom';
import Tiles from './Components /Tiles/Tiles';
import SearchScreen from '../src/pages/SearchScreen/SearchScreen'


function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/tile' element={<Tiles />}/>
        <Route path='/search/:name' element={<SearchScreen />} />
      </Routes>
    </div>
  );
}

export default App;

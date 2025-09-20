import './App.css';
import Counters from './components/counters';
import React from 'react';
import { FiShoppingCart } from "react-icons/fi"

function App() {
 return(
  <div className='app'>
    <FiShoppingCart className='car-icon'/>
    <Counters/>
  </div>
 )
}

export default App;

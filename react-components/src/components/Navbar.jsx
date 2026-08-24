import React from 'react';
import Card from './card.jsx';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>My App</h1>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;

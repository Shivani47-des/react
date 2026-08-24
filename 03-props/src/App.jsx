import React from 'react';
import Card from './components/card.jsx';

const App = () => {
  return (
    <div className="Parent">
      <Card
        user="Shivani"
        age={18}
        img="https://images.unsplash.com/photo-1787238347889-be19be24c8f5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8"
      />

      <Card
        user="Sarth"
        age={20}
        img="https://images.unsplash.com/photo-1787238347889-be19be24c8f5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8"
      />
    </div>
  );
};

export default App;
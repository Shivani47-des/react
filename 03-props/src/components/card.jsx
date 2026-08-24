import React from 'react';

const Card = (props) => {
  console.log(props.user, props.age);

  return (
    <div className="Card">
      <img src={props.img} alt={props.user} />

      <h1>{props.user}</h1>

      <h2>Age: {props.age}</h2>

      <p>Lorem ipsum dolor sit</p>

      <button>View Profile</button>
    </div>
  );
};

export default Card;
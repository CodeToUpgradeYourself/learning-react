import { useState } from 'react';

const User = ({ name, location }) => {
  const [count] = useState(0);
  const [count2] = useState(0);
  return (
    <div className="user-card">
      <h2>Count: {count}</h2>
      <h2>Count: {count2}</h2>
      <h1>Name: {name}</h1>
      <h2>Location: {location}</h2>
      <h2>Contact: 8860956889</h2>
    </div>
  );
};

export default User;

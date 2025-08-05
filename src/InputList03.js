import React, { useState } from 'react';

const InputList = () => {
  // Simple list of fruits
  const fruits = [
    'Apple',
    'Banana',
    'Orange',
    'Mango',
    'Grapes',
    'Pineapple',
    'Strawberry',
  ];

  // State to store what user types
  const [searchText, setSearchText] = useState('');

  // Filter fruits based on search text
  const filteredFruits = fruits.filter((fruit) => {
    return fruit.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>Simple Search Filter</h1>

      {/* Search input box */}
      <input
        type="text"
        placeholder="Type to search fruits..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{
          padding: '10px',
          fontSize: '16px',
          width: '300px',
          marginBottom: '20px',
          border: '1px solid #ccc',
          borderRadius: '4px',
        }}
      />

      {/* Show results */}
      <div>
        <p>Found {filteredFruits.length} fruits:</p>
        <ul>
          {filteredFruits.map((fruit, index) => (
            <li key={index} style={{ padding: '5px', fontSize: '18px' }}>
              {fruit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default InputList;

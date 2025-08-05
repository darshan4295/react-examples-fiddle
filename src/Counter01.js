import React, { useState } from 'react';

export default function Counter01() {
  const [counter, setCounter] = useState(0);

  const handleClick = () => {
    setCounter(++counter);
  };

  return (
    <>
      <h1>hello {counter}</h1>

      <button onClick={handleClick}>Update Counter</button>
    </>
  );
}

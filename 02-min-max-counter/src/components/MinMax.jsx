import { useState } from 'react';

function MinMax() {
  const [count, setCount] = useState(0);
  const min = 0;
  const max = 10;

  const handellerIncrement = () => {
    if (count < max) {
      setCount(count + 1);
    }
  };

  const handellerDecrement = () => {
    if (count > min) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };
  return (
    <div className="counter-container">
      <h1>{count}</h1>
      <button onClick={handellerDecrement} disabled={count === min}>
        Dec
      </button>

      <button style={{ background: 'green' }} onClick={handellerIncrement} disabled={count === max}>
        Inc
      </button>
      <button onClick={reset} style={{ background: 'red' }}>
        Reset
      </button>
      <p style={{ color: count === min || count === max ? 'red' : 'gray' }}>
        {count === min && 'is min'}
        {count === max && 'is max'}
        {count > min && count < max && 'change'}
      </p>
    </div>
  );
}

export default MinMax;

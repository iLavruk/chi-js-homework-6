import { useState } from 'react';

const CALC_STEP = 1;

const Counter = ({ defaultValue = 0 }) => {
  const [count, setCount] = useState(defaultValue);
  return (
    <div className='counter'>
      <div className='value'>{count}</div>
      <div className='buttons'>
        <button onClick={() => setCount((value) => value - CALC_STEP)}>-</button>
        <button onClick={() => setCount((value) => value + CALC_STEP)}>+</button>
      </div>
    </div>
  );
};
export default Counter;

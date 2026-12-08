import { useState } from "react";

export default function MyButton() {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter((previousCount) => previousCount + 1);
  };

  const decrement = () => {
    setCounter((previousCount) => previousCount - 1);
  };

  return (
    <div>
      <p>Count: {counter}</p>
      <button type="button" onClick={increment}>
        Increment (+)
      </button>
      <button type="button" onClick={decrement}>
        Decrement (-)
      </button>
    </div>
  );
}
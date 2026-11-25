import { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);

  const handleIncrease = () => {
    setNum(num + 1)
    // setNum(num + 1)
    // setNum(prev => prev + 10)
  };

  const handleDecrease = () => {
    if (num <= 0) {
      alert("num is already 0");
    }
    else {
      setNum(num - 1);
    }
  };
  const handleReset = () => {
    setNum(0);
  };

  return (
    <div className="main-component">
      <div className="counter-card">
        <h1 className="count">
          Counter <span>{num}</span>
        </h1>
        <div className="buttons">
          <button className="handleIncrease" onClick={handleIncrease}>+</button>
          <button className="handleDecrease" onClick={handleDecrease}>-</button>
          <button className="handleReset" onClick={handleReset}>reset</button>
        </div>
      </div>

    </div>
  );
};

export default App;

import React, { useState, useEffect } from "react"; 

function App() {
  const [time, setTime] = useState(new Date());
// useEffect is a 
  useEffect(() => {
    const timerID = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerID); 
  }, []);

  return (
    <div className ="App">
      <h1>Live Clock</h1>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
}

export default App;

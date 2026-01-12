import { format } from "date-fns";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1> Color Clock</h1>
      <p className="clock-time">
        {format(now, "EEEE, MMMM do yyyy, h:mm:ss a")}
      </p>
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";

let CurrentTime = () => {
  const [time, setTime] = useState(new Date());
  console.log("Component has been rendered");

  useEffect(() => {
    console.log("Interval has been setup");
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Interval has been cleared");
    };
  }, []);

  return (
    <p className="lead">
      This is the current time:{time.toLocaleDateString()} -{" "}
      {time.toLocaleTimeString()}
    </p>
  );
};

export default CurrentTime;

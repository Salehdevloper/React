import { useEffect, useState } from "react";
import "./Preloader.css";

function Preloader({ onFinish }) {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setProgress((prev) => {

        if (prev >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            onFinish();
          }, 500);

          return 100;
        }

        return prev + 1;
      });

    }, 20);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="preloader">

      <h1 className="name" data-text="Mohammd Saleh Hossein">
        Mohammd Saleh Hossein
      </h1>

      <div className="percent">
        {progress}%
      </div>

      <div className="bar">
        <div
          className="bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

    </div>

  );
}

export default Preloader;
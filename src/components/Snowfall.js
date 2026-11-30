import React, { useEffect, useState, useMemo } from "react";
import "./Snowfall.css";

const Snowfall = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const snowflakeCount = Math.min(Math.floor(windowWidth / 15), 60);

  const snowflakes = useMemo(() => {
    const flakes = [];
    const symbols = ["❄", "❅", "❆", "✦", "·"];
    for (let i = 0; i < snowflakeCount; i++) {
      flakes.push({
        id: i,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        left: `${Math.random() * 100}%`,
        animationDuration: `${8 + Math.random() * 12}s`,
        animationDelay: `${Math.random() * 10}s`,
        fontSize: `${0.5 + Math.random() * 1}rem`,
        opacity: 0.3 + Math.random() * 0.7,
      });
    }
    return flakes;
  }, [snowflakeCount]);

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            fontSize: flake.fontSize,
            opacity: flake.opacity,
          }}
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
};

export default Snowfall;

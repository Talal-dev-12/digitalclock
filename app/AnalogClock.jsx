import React, { useEffect, useState } from "react";

export default function AnalogClock({ darkMode }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  // Rotation Logic (Calculations)
  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hrDeg = (hours % 12) * 30 + minutes * 0.5;

  // Clock Size: w-52 h-52 is 208px x 208px. Radius is 104px.
  // The ticks need to start from the center and go outwards.
  // The 'bottom: 50%' positioning of the hands helps center the pivot.

return (
  <div className="relative w-52 h-52 flex items-center justify-center">
    {/* Outer Circle */}
    <div
      className={`absolute inset-0 rounded-full border-[6px] ${
        darkMode ? "border-gray-700 bg-gray-800" : "border-gray-300 bg-gray-50"
      }`}
    ></div>

    {/* Center Dot */}
    <div
      className={`absolute w-3 h-3 rounded-full z-30 ${
        darkMode ? "bg-white" : "bg-black"
      }`}
    ></div>

    {/* Hour Hand */}
    <div
      className={`absolute w-[5px] h-[55px] rounded-full z-20 ${
        darkMode ? "bg-white" : "bg-black"
      }`}
      style={{
        transformOrigin: "bottom center",
        transform: `rotate(${hrDeg}deg)`,
        transition: "transform 0.5s ease-in-out",
        bottom: "50%",
      }}
    ></div>

    {/* Minute Hand */}
    <div
      className={`absolute w-[3px] h-[75px] rounded-full z-20 ${
        darkMode ? "bg-gray-300" : "bg-gray-700"
      }`}
      style={{
        transformOrigin: "bottom center",
        transform: `rotate(${minDeg}deg)`,
        transition: "transform 0.5s ease-in-out",
        bottom: "50%",
      }}
    ></div>

    {/* Second Hand */}
    <div
      className="absolute w-[2px] h-[90px] bg-red-500 rounded-full z-20"
      style={{
        transformOrigin: "bottom center",
        transform: `rotate(${secDeg}deg)`,
        transition: "transform 0.3s cubic-bezier(.4,2.08,.55,.44)",
        bottom: "50%",
      }}
    ></div>

    {/* Tick Marks (pixel-perfect aligned to circle) */}
    {[...Array(60)].map((_, i) => {
      const isHourTick = i % 5 === 0;
      const tickLength = isHourTick ? 10 : 5;
      const radius = 104; // 52 * 2 (w-52 = 208px diameter / 2 = 104px)
      const offset = 6; // 6px border offset
      const distance = radius - tickLength / 2 - offset / 2; // perfect visual centering

      return (
        <div
          key={i}
          className={`absolute ${
            isHourTick ? "w-[3px]" : "w-[1.5px]"
          } rounded-full ${
            darkMode ? "bg-gray-400" : "bg-gray-600"
          }`}
          style={{
            height: `${tickLength}px`,
            transform: `rotate(${i * 6}deg) translateY(-${distance}px)`,
            transformOrigin: "center bottom",
          }}
        ></div>
      );
    })}
  </div>
);

}
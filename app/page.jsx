"use client";
import React, { useState } from "react";
import DigitalClock from "./DigitalClock";
import AnalogClock from "./AnalogClock";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isDigital, setIsDigital] = useState(true);

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div
        className={`max-w-md w-full rounded-2xl shadow-xl p-6 transition-all duration-500 ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">{isDigital ? "Digital" : "Analog"} Mode</h2>
            <p className="text-sm opacity-70">
              {darkMode?"Dark ":"Light"} Mode
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setDarkMode((v) => !v)}
              className={`px-3 py-1 rounded-full border text-sm transition-all ${
                darkMode
                  ? "bg-yellow-500 border-yellow-500 text-gray-900"
                  : "bg-gray-200 border-gray-300"
              }`}
            >
              {darkMode ? "Light" : "Dark"}
            </button>

            <button
              onClick={() => setIsDigital((v) => !v)}
              className="px-3 py-1 rounded-full border border-indigo-500 text-sm bg-indigo-600 text-white hover:bg-indigo-700 transition-all"
            >
              {isDigital ? "Analog" : "Digital"}
            </button>
          </div>
        </div>

        {/* Clock Body */}
        <div className="flex items-center justify-center h-64">
          {isDigital ? <DigitalClock darkMode={darkMode} /> : <AnalogClock darkMode={darkMode} />}
        </div>

        {/* Footer */}
        <div className="text-xs mt-6 flex justify-between opacity-70">
          <span>Timezone: {Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
          <span>Updated every second</span>
        </div>
      </div>
    </div>
  );
}

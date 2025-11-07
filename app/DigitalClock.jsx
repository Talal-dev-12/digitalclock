import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function DigitalClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

 const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");

  const date = now.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="text-center select-none">
      <div className="flex items-baseline justify-center gap-2">
        <div className="text-6xl font-bold tracking-tight">
          {hours}:{minutes}
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="text-xl font-mono"
        >
          {seconds}
        </motion.div>
      </div>

      <div className="text-sm mt-2 opacity-70">{date}</div>
    </div>
  );
}

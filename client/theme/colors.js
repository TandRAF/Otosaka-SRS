const streak = {
  DEFAULT: "#FF9A00", // bg-streak (solid)
  from: "#FF9A00",    // gradient top
  to: "#FFB600",      // gradient bottom (60% #FFC800 over #FF9A00)
  marker: "#FFF5AB",  // the small square / selection color
};

const streakText = {
  DEFAULT: "#FFE933",
  from: "#FFFFFF", // top
  to: "#FFE933",   // bottom (80% #FFE300 over white)
};

module.exports = { streak,streakText};
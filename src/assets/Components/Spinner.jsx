import React, { useEffect } from "react";

const spinnerStyle = {
  width: 48,
  height: 48,
  borderRadius: "50%",
  border: "4px solid rgba(59, 130, 246, 0.3)",
  borderTopColor: "rgba(59, 130, 246, 1)",
  animation: "spin 1s linear infinite",
};

const ensureSpinKeyframes = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("spinner-keyframes")) return;

  const style = document.createElement("style");
  style.id = "spinner-keyframes";
  style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
};

export default function Spinner() {
  useEffect(() => {
    ensureSpinKeyframes();
  }, []);

  return <div style={spinnerStyle} />;
}

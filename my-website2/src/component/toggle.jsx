import React from "react";
import "../style/toggle.css"

export default function CustomToggle({ isEnabled, onToggle }) {
  return (
    <div className="toggle-container">
      <label className="toggle">
        <input
          type="checkbox"
          checked={isEnabled}
          onChange={onToggle}
          className="toggle-checkbox"
        />
        <span className="toggle-switch"></span>
      </label>
    </div>
  );
}
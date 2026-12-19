import React, { useState } from "react";

const OPTS = [["", "All"], ["active", "🔴 Live"], ["ended", "Ended"], ["cancelled", "Cancelled"]];

const FilterPanel = ({ onFilter }) => {
  const [v, setV] = useState("");
  return (
    <div className="chips">
      {OPTS.map(([k, l]) => (
        <button key={k} className={v === k ? "on" : ""} onClick={() => { setV(k); onFilter(k); }}>{l}</button>
      ))}
    </div>
  );
};
export default FilterPanel;

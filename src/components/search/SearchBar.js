import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ onSearch }) => {
  const [q, setQ] = useState("");
  return (
    <form className="searchbar" onSubmit={(e) => { e.preventDefault(); onSearch(q.trim()); }}>
      <FiSearch />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search auctions..." />
      <button className="btn sm">Search</button>
    </form>
  );
};
export default SearchBar;

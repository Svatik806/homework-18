import React from "react";

const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Пошук..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full border p-1 rounded mb-2 text-sm"
    />
  );
};

export default SearchBar;

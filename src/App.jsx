import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import LongestCharacter from "./components/LongestCharacter";
import SearchBar from "./components/SearchBar";
import CharacterCard from "./components/CharacterCard";

const App = () => {
  const [chars, setChars] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((response) => response.json())
      .then((data) => setChars(data.results.slice(0, 5)));
  }, []);

  const sortedCharsByLongestName = useMemo(() => {
    if (!chars.length) return;
    console.log("Sort Characters Started");

    const alive = chars.filter((char) => char.status === "Alive").length;

    return {
      longestName: [...chars].sort((a, b) => b.name.length - a.name.length)[0]
        .name,
      alivePercent: Math.round((alive / chars.length) * 100),
    };
  }, [chars]);

  const filteredChars = useMemo(() => {
    return chars.filter((char) =>
      char.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [chars, search]);

  return (
    <div className="max-w-xs mx-auto p-4">
      {chars.length > 0 && (
        <LongestCharacter sortedCharsByLongestName={sortedCharsByLongestName} />
      )}

      <SearchBar value={search} onChange={setSearch} />
      <div className="space-y-1">
        {filteredChars.map((char) => (
          <CharacterCard
            key={char.id}
            char={char}
            isSelected={selectedId === char.id}
            onSelect={(id) => setSelectedId(id)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

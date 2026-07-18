import React from "react";

const CharacterCard = ({ char, isSelected, onSelect }) => {
  console.log("CharacterCard Зробив ререндер");
  return (
    <div
      onClick={() => onSelect(char.id)}
      className={`flex items-center gap-3 p-2.5 border rounded-xl cursor-pointer transition-all ${
        isSelected
          ? "bg-purple-50 shadow-sm border-purple-400"
          : "bg-white hover:bg-slate-50 border-slate-200"
      }`}
    >
      <img
        src={char.image}
        alt={char.name}
        className="w-10 h-10 rounded-lg object-cover bg-slate-100"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate text-slate-800">
          {char.name}
        </p>
        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              char.status === "Alive" ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
          {char.species} - {char.status}
        </p>
      </div>
    </div>
  );
};

export default CharacterCard;

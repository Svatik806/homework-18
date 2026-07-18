import React from "react";

const LongestCharacter = React.memo(({ sortedCharsByLongestName }) => {
  console.log("LongestCharacter зробив ререндер");
  return (
    <div className="grid grid-cols-2 gap-2 mb-3 ">
      <div className="bg-slate-900 text-white p-3 rounded-xl text-center">
        <p className="text-[10px] text-slate-400 uppercase font-medium">
          Живих у виборці
        </p>
        <p className="text-lg font-bold text-emerald-400 mt-0.5">
          {sortedCharsByLongestName.alivePercent}%
        </p>
      </div>
      <div className="bg-slate-900 text-white p-3 rounded-xl text-center min-w-0">
        <p className="text-[10px] text-slate-400 uppercase font-medium">
          Найдовше ім'я
        </p>
        <p
          className="text-xs font-semibold text-purple-300 mt-1 truncate"
          title={sortedCharsByLongestName.longestName}
        >
          {sortedCharsByLongestName.longestName}
        </p>
      </div>
    </div>
  );
});

export default LongestCharacter;

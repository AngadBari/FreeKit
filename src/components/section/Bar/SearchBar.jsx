import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="w-full   mt-6">
      <input
        type="text"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-700 rounded-lg p-2 outline-none text-sm bg-white text-black font-mono hover:border-[#F77F00]"
      />
    </div>
  );
};

export default SearchBar;

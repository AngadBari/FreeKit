import React from "react";

const FilterButton = ({ label, icon: Icon, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 border rounded-md transition hover:scale-110
        ${isActive ? "bg-white text-black" : "bg-transparent text-white"}
      `}
    >
      <Icon className="text-lg" />
      <span>{label}</span>
    </button>
  );
};

export default FilterButton;

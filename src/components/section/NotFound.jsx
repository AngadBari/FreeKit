import React from "react";
import noResults from "../../assets/img/noResults.png"; // ✅ fix path

const NotFound = ({ data }) => {
  if (!data || data.length !== 0) return null;

  return (
    <div className="flex flex-col items-center justify-center col-span-full mt-10">
      <img
        src={noResults}
        alt="No results"
        className="w-30 h-30 object-contain opacity-80"
      />

      <h3 className="text-center text-white font-marker text-2xl mt-4 ">
        No FreeKit found
      </h3>
    </div>
  );
};

export default NotFound;

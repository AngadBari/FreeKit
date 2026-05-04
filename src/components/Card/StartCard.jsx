import React from "react";
import Star from "../../assets/img/Star.svg";

const StartCard = ({ imgLink, pageLink, name }) => {
  return (
    <a href={pageLink} target="_blank" rel="noopener noreferrer">
      <div className="relative h-60 max-w-[320px] border-2 border-gray-700 rounded-xl overflow-hidden bg-gray-950 transition-all duration-300 hover:border-white group shadow-md cursor-pointer">
        <div className="absolute top-2 right-2 z-10 bg-black/60 p-1 rounded-full">
          <img src={Star} alt="star" className="h-6 w-6" />
        </div>

        <div className="h-40 w-full overflow-hidden">
          <img
            src={imgLink}
            alt="demo"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <p className="p-3 text-xl font-mono text-white ">{name}</p>
      </div>
    </a>
  );
};

export default StartCard;

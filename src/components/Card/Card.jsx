import React from "react";

const Card = ({ imgLink, pageLink, name }) => {
  return (
    <a href={pageLink} target="_blank" rel="noopener noreferrer">
      <div className=" h-60 w-full max-w-[320px] mx-auto  border-2 border-gray-700 rounded-xl overflow-hidden  bg-gray-950   transition-all duration-300  hover:border-white group shadow-md">
        <div className="h-40 w-full overflow-hidden">
          <img
            src={imgLink}
            alt="demo"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <p className="p-3 text-xl font-mono text-white cursor-pointer">
          {name}
        </p>
      </div>
    </a>
  );
};

export default Card;

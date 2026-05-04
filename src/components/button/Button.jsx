import React from "react";

const Button = ({ lable, icon: Icon }) => {
  return (
    <button className="flex items-center justify-center gap-3 px-4 py-2 border rounded-md transition hover:scale-110 w-50 text-center hover:bg-white hover:text-black font-mono text-sm">
      {Icon && <Icon className="text-lg" />}
      <span>{lable}</span>
    </button>
  );
};

export default Button;

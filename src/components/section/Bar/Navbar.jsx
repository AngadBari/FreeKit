import React from "react";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Freekit from "../../../assets/img/FreeKit.svg";

const Navbar = () => {
  return (
    <nav className="absolute w-full border-b border-white/20 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-5">
          <img className="h-10 w-10" src={Freekit} alt="" />
          <h3 className="text-4xl font-black font-marker">FreeKit</h3>
        </div>

        <div className="flex items-center gap-5 text-2xl">
          <a
            href="https://github.com/AngadBari"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://x.com/Angad_Bari"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            <FaXTwitter />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

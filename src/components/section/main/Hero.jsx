import React from "react";
import IconMarquee from "./IconMarquee";

import Button from "../../button/Button";
import { BsGithub } from "react-icons/bs";

const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center relative z-10 text-white">
      <div>
        <div className="flex items-center justify-center mb-10">
          <h1 className="font-marker text-7xl">FreeKit</h1>
        </div>

        <p className="text-center text-4xl font-love text-gray-300">
          A FreeKit for Developer And Designer
        </p>

        <div className="mt-10 mx-[25%]">
          <IconMarquee />
        </div>

        <div className="mt-20 flex items-center justify-center gap-10 ">
          <Button lable="Contribute Here" icon={BsGithub} />
          <a href="#category">
            <a href="https://github.com/AngadBari/FreeKit">
              <Button lable="Explore FreeKit" />
            </a>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;

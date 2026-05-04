import React from "react";
import Marquee from "react-fast-marquee";
import { TbIconsFilled } from "react-icons/tb";
import { TbBackground } from "react-icons/tb";
import { MdOutlinePhotoCameraFront } from "react-icons/md";
import { BiVideoRecording } from "react-icons/bi";
import { TbFileTypography } from "react-icons/tb";
import { SiWeb3Dotjs } from "react-icons/si";
import { RiBloggerLine } from "react-icons/ri";
import { RxComponent1 } from "react-icons/rx";
import { FcIdea } from "react-icons/fc";
import { LuLibraryBig } from "react-icons/lu";

const IconMarquee = () => {
  return (
    <Marquee speed={50} gradient={false}>
      <p className="mx-7">
        {" "}
        <TbIconsFilled size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <TbBackground size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <MdOutlinePhotoCameraFront size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <BiVideoRecording size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <SiWeb3Dotjs size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <RiBloggerLine size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <RxComponent1 size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <FcIdea size={30} />
      </p>
      <p className="mx-7">
        {" "}
        <LuLibraryBig size={30} />
      </p>
    </Marquee>
  );
};

export default IconMarquee;

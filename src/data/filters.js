import { TbIconsFilled } from "react-icons/tb";
import { IoImageOutline } from "react-icons/io5";
import { MdRecordVoiceOver, MdVideoLibrary } from "react-icons/md";
import { BsImageFill } from "react-icons/bs";
import { RiFontSize } from "react-icons/ri";
import { FaPuzzlePiece } from "react-icons/fa";
import { GiCube } from "react-icons/gi";
import { TbTools } from "react-icons/tb";
import { IoColorPalette } from "react-icons/io5";
import { MdLibraryBooks } from "react-icons/md";
import { MdGridView } from "react-icons/md";
import { MdPhoto, MdImage } from "react-icons/md";
import { MdArticle } from "react-icons/md";

export const filters = [
  { name: "All", icon: MdGridView },
  { name: "Typography", icon: RiFontSize },
  { name: "Backgrounds", icon: BsImageFill },
  { name: "MockUp & Recording", icon: MdRecordVoiceOver },
  { name: "Illustrations", icon: IoImageOutline },
  { name: "Videos", icon: MdVideoLibrary },
  { name: "Photos", icon: MdImage },
  { name: "Icons", icon: TbIconsFilled },
  { name: "Components", icon: FaPuzzlePiece },
  { name: "3D Assets", icon: GiCube },
  { name: "Tools", icon: TbTools },
  { name: "Colors", icon: IoColorPalette },
  { name: "Libraries", icon: MdLibraryBooks },
  { name: "Blogs", icon: MdArticle },
];

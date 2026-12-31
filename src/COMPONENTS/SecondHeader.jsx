import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaUserLarge } from "react-icons/fa6";
import { BsCart4 } from "react-icons/bs";
import { PiSealPercentBold } from "react-icons/pi";
import { RiGlobalLine } from "react-icons/ri";
import { GoInbox } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { LOGO_URL, LOGO_URL_2 } from "../utils/url";
const SecondHeader = () => {
  return (
    <div className="flex py-1 justify-around shadow-lg">
      <div className="flex items-center cursor-pointer">
        <img className="size-20" src={LOGO_URL_2} />
      </div>
      <div className="text-base font-bold list-none flex items-center">
        <Link className=" mx-7 cursor-pointer flex items-center"><IoSearch className = "size-5 mr-2"/>Search</Link>
        <Link className=" mx-7 cursor-pointer flex items-center"><GoInbox className = "size-5 mr-2"/>Swiggy Corporate</Link>
        <Link className=" mx-7 cursor-pointer flex items-center"><PiSealPercentBold className = "size-5 mr-2"/>Offer</Link>
        <Link className=" mx-7 cursor-pointer flex items-center"><RiGlobalLine className = "size-5 mr-2"/>Help</Link>
        <Link className=" mx-7 cursor-pointer flex items-center"><FaUserLarge className = "size-4 mr-2" />Sign In</Link>
        <Link className=" mx-7 cursor-pointer flex items-center"><BsCart4 className = "size-5 mr-2"/>Cart</Link>
      </div>
    </div>
  );
};
export default SecondHeader;
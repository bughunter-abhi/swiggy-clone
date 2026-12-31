import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import { LOGO_URL } from "../utils/url";
import About from "./About";
const Header = () => {
  const [logIn, setLogIn] = useState("Sign in");
  return (
    <div className="bg-[#ff5200] flex py-8 justify-around">
      <div className="flex items-center cursor-pointer">
        <img className="h-9.5 bg-white py-2 rounded-lg mr-2.5" src={LOGO_URL} />
        <h1 className="text-white text-2xl font-bold">Swiggy</h1>
      </div>
      <div className="text-base text-white font-bold list-none flex items-center">
        <Link className=" ml-30 cursor-pointer">Swiggy Corporate</Link>
        <Link className=" mx-4 cursor-pointer">Partner with us</Link>
        <Link to="./About" className=" mx-4 cursor-pointer">
          About
        </Link>
        <Link to="./Contact" className=" mx-4 cursor-pointer">
          Contact
        </Link>
        <button className="border-1 border-white py-3 px-4 rounded-xl mx-4 cursor-pointer flex items-center">
          Get the App
          <MdArrowOutward className="size-6 ml-1" />
        </button>
        <button
          className="bg-black w-30 py-3 rounded-xl mx-4 cursor-pointer"
          onClick={() => {
            logIn === "Sign in" ? setLogIn("Sign Out") : setLogIn("Sign In");
          }}
        >
          {logIn}
        </button>
      </div>
    </div>
  );
};
export default Header;

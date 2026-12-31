import { IoLocationSharp } from "react-icons/io5";
import { IoChevronDownSharp } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { IoIosArrowRoundForward } from "react-icons/io";
import { MdArrowLeft } from "react-icons/md";
import { MdArrowRight } from "react-icons/md";
import { LS_Body_IMG, RS_Body_IMG } from "../utils/url";
import {Suggested_Card_1,Suggested_Card_2,Suggested_Card_3} from "../utils/url";
const Body = () => {
  return (
    <div className="bg-[#ff5200] flex justify-around h-205">
      <div>
        <img className="h-130" src={LS_Body_IMG} />
      </div>
      <div> 
        <div>
          <h1 className="text-white text-5xl font-bold text-center pt-18 pb-5 leading-15">
            Order food & groceries. Discover
            <br /> best restaurants. Swiggy it!
          </h1>
        </div>
        <div className="flex justify-center items-center">
          <div className="flex items-center bg-white text-gray-400 font-medium mt-7.5 rounded-2xl w-75 mr-4">
            <IoLocationSharp className="text-orange-600 size-8.5 pl-2" />
            <input
              text=""
              className="h-14 w-75 pl-2.5 text-gray-900 outline-none text-lg font-bold"
              placeholder="Enter your delivery location"
            />
            <IoChevronDownSharp className="text-black size-7 mr-3" />
          </div>
          <div className="flex items-center justify-between bg-white text-gray-400 font-medium mt-7.5 rounded-2xl w-130 px-4">
            <input
              text="text"
              className="h-14 w-130 pl-2.5 text-gray-900 outline-none text-lg font-bold"
              placeholder="Search for restaurant, item & more"
            />
            <IoSearchOutline className="text-gray-700 size-6" />
          </div>
        </div>
        <div className="flex justify-between w-350 my-7">
          <div>
            <Link to="./Restaurants" className="cursor-pointer">
              <img src={Suggested_Card_1} />
            </Link>
          </div>
          <div>
            <img src={Suggested_Card_2} />
          </div>
          <div>
            <img src={Suggested_Card_3} />
          </div>  
         </div>
        <div className="bg-white h-4 mt-10 flex justify-between items-center">
          <MdArrowLeft className="size-7.5 text-gray-500" />
          <MdArrowRight className="size-7.5 text-gray-500" />
        </div>
      </div>
      <div>
        <img className="h-130" src={RS_Body_IMG} />
      </div>
    </div>
  );
};
export default Body;

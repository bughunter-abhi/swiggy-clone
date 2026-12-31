import { RES_URL } from "../utils/url";
import { FaRegStar } from "react-icons/fa";
import { BsDot } from "react-icons/bs";
const RestaurantCard = (props) => {
  const { resData } = props;
  const info = resData?.info || {};
  const sla = resData?.info?.sla || {};

  const { cloudinaryImageId, name, cuisines, avgRating,locality } = info;
  const { slaString } = sla;

  return (
    <div className="w-85 h-115 mx-3 my-2">
      <img
        className="p-1 w-full h-65 rounded-3xl"
        src={RES_URL + cloudinaryImageId}
      />
      <div className = "pl-5">
        <h1 className="font-black text-xl py-1.5">{name}</h1>
        <h3 className="flex items-center font-semibold">
          <FaRegStar  className="mr-1 border-1 rounded-2xl p-0.5 size-4.5"/>{avgRating} <BsDot /> {slaString}
        </h3>
        <h2 className="font-semibold text-gray-500">{cuisines?.join(", ")}</h2>
        <h2 className="font-semibold text-gray-500">{locality}</h2>
        </div>
    </div>
  );
};
export default RestaurantCard;

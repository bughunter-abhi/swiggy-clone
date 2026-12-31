import { useState, useEffect } from "react";
import RestaurantCard from "./RestaurantCard";
import { API_CAll } from "../utils/url";
import Shimmer from "./Shimmer";

const MainCards = () => {
  const [listOfRes, setListOfRes] = useState([]);
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const data = await fetch(API_CAll);
        const json = await data.json();
        const jsonData =
          json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
            ?.restaurants ?? [];

        if (isMounted) {
          setListOfRes(jsonData);
          setFilteredList(jsonData);
        }
      } catch (err) {
        console.error("Failed to fetch restaurants:", err);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);
  /*  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(API_CAll);
    const json = await data.json();
    console.log(json);
    let jsonData =
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    console.log(json);
    setListOfRes(jsonData);
    setFilteredList(jsonData);
  };*/
  
  if (listOfRes.length === 0) {
    return <Shimmer />;
  }
  return (
    <div>
      <div className="flex flex-wrap mx-54 mt-10">
        {filteredList.map((res) => (
          <RestaurantCard key={res.info.id} resData={res} />
        ))}
      </div>
    </div>
  );
};
export default MainCards;

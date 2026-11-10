import { useState, useEffect } from "react";
import { RESTAURANT_MENU } from "./constants";

export const useRestaurantMenu = (restId) => {
  let [restaurantInfo, setRestaurantInfo] = useState(null);
  
  useEffect(() => {
    fetchRestaurantMenu();
  }, []);

  const fetchRestaurantMenu = async () => {
    let data = await fetch(RESTAURANT_MENU + restId);
    let result = await data.json();
    setRestaurantInfo(result?.data);
  };

  return restaurantInfo;
};

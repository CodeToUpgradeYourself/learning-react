import { useEffect, useState } from 'react';
import { MENU_URL } from './constants';

const useRestaurantMenu = (resId) => {
  const [restaurantMenu, setRestaurantMenu] = useState(null);
  useEffect(() => {
    fetchData(resId);
  }, []);

  const fetchData = async () => {
    const data = await fetch(`${MENU_URL}${resId}`);
    const json = await data.json();
    setRestaurantMenu(json);
  };
  return restaurantMenu;
};

export default useRestaurantMenu;

import { useEffect, useState } from 'react';
import ShimmerCard from './ShimmerCard';
import { CDN_URL } from '../utils/constants';
import MenuItem from './MenuItem';
import { MENU_URL } from '../utils/constants';
import { useParams } from 'react-router-dom';

const RestaurantMenu = () => {
  const [restaurantMenu, setRestaurantMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const { resId } = useParams();
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const menuData = await fetch(`${MENU_URL}${resId}`);
    const fetchData = await menuData.json();
    console.log(fetchData);
    setRestaurantMenu(fetchData);
    setLoading(false);
  };

  if (loading) {
    return <ShimmerCard />;
  }

  let { name, cloudinaryImageId, costForTwoMessage } =
    restaurantMenu?.data?.cards?.[2]?.card?.card.info;
  let menuItems =
    restaurantMenu?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR
      ?.cards?.[2]?.card?.card?.itemCards;
  console.log(menuItems);

  return (
    <div className="container">
      <div className="menu-section">
        <h2>{name}</h2>
        <div className="item-image">
          <img src={`${CDN_URL}/${cloudinaryImageId}`} alt="Chango 100ml" />
        </div>
        {menuItems.map((menu) => {
          return <MenuItem menu={menu} key={menu?.card?.info?.id}></MenuItem>;
        })}
      </div>
    </div>
  );
};

export default RestaurantMenu;

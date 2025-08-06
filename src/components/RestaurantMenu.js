import { useState } from 'react';
import ShimmerCard from './ShimmerCard';
import { CDN_URL } from '../utils/constants';
import MenuItem from './MenuItem';
import { useParams } from 'react-router-dom';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import useOnlineStatus from '../utils/useOnlineStatus';

const RestaurantMenu = () => {
  const { resId } = useParams();
  const restaurantMenu = useRestaurantMenu(resId);
  const onlineStatus = useOnlineStatus();

  if (restaurantMenu === null) {
    return <ShimmerCard />;
  }

  let { name, cloudinaryImageId, costForTwoMessage } =
    restaurantMenu?.data?.cards?.[2]?.card?.card.info;
  let menuItems =
    restaurantMenu?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR
      ?.cards?.[2]?.card?.card?.itemCards;

  return (
    <div className="container">
      <div className="menu-section">
        <h2>{name}</h2>
        <div className="item-image">
          <h1>{onlineStatus ? 'Online' : 'Offline'}</h1>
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

import React, { useEffect, useState } from 'react';
import Search from './Search';
import RestaurantCard from './RestaurantCard';
import { Heading } from '../utils/mockData';
import { CDN_URL, MENU_URL } from '../utils/constants';
import ShimmerCard from './ShimmerCard';
import { Link } from 'react-router-dom';
import useBody from '../utils/useBody';

const Body = () => {
  const [
    listOfRestaurants,
    loading,
    setSearchText,
    filterRestaurants,
    clearFilter,
    searchRestaurant,
    searchText,
  ] = useBody();

  return (
    <div className="container">
      <section>
        <h2>{Heading}</h2>
        <div className="filters">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for restaurants..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button onClick={searchRestaurant}>Search</button>
          </div>
          <button className="filter-btn btn" onClick={filterRestaurants}>
            Top Rated Restaurant
          </button>
          <button className="filter-btn btn" onClick={clearFilter}>
            Clear Filter
          </button>
        </div>
        <div className="restaurant-grid">
          {loading ? (
            <ShimmerCard></ShimmerCard>
          ) : (
            listOfRestaurants.map((obj) => (
              <Link to={`/restaurant/${obj.id}`} key={obj.id}>
                <RestaurantCard resInfo={obj} />
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Body;

import RestaurantCard from "./RestaurantCard";
import restaurants from "../utils/mockData";
import { useState } from "react";

const Body = () => {

  let [listOfRestaurants, setlistOfRestaurants] = useState(restaurants);

  /*  
  
    const arr = useState(restaurants);
    const [listOfRestaurants, setlistOfRestaurants] = arr;
  
    or
    
    const arr = useState(restaurants);
    const listOfRestaurants = arr[0];
    const setlistOfRestaurants = arr[1];
    
    */

  const Handler = () => {
    const filteredRestaurants = listOfRestaurants.filter((restaurant) => restaurant.info.avgRating > 4.5)
    setlistOfRestaurants(filteredRestaurants)

  }
  // Imported variables read-only hote hain, unko directly reassign karna allowed nahi hota.
  return (
    <div className="body">
      <div className="main">
        <div className="search">
          <input type="text" placeholder="Search for food and Restaurant" />
        </div>
        <div className="filter">
          <button className="filter-btn" onClick={Handler} >Top Rated Restaurants</button>
        </div>
      </div>
      <div className="res-container">
        {
          listOfRestaurants.map((restaurant) => <RestaurantCard key={restaurant.info.id} res={restaurant} />)
        }

      </div>
    </div>
  )
}

export default Body;


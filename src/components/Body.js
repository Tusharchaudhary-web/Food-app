import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import { FETCH_API } from "../utils/constants";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Body = () => {

  let [listOfRestaurants, setlistOfRestaurants] = useState([]);
  const [filteredRestaurants, setfilteredRestaurants] = useState([]);
  const [searchtext, setsearchtext] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // const data = await fetch(FETCH_API);
    // const data = await fetch("http://localhost:5000/api/restaurants")

    const data = await fetch("https://food-app-backend-cq8d.onrender.com/api/restaurants");

    const json = await data.json();
    const restaurantsData = json?.data?.cards.find((c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants)?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
    setlistOfRestaurants(restaurantsData);
    setfilteredRestaurants(restaurantsData);
  }

  const Handler = () => {
    const filtered = listOfRestaurants.filter((restaurant) => restaurant.info.avgRating > 4.3)
    setfilteredRestaurants(filtered);

  }
  // Imported variables read-only hote hain, unko directly reassign karna allowed nahi hota.

  return listOfRestaurants.length === 0 ? <Shimmer /> : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input type="text" onChange={(e) => {
            setsearchtext(e.target.value)
          }} value={searchtext} placeholder="Search for food and Restaurant" />
          <button className="search-btn" onClick={() => {
            const filteredRestaurants = listOfRestaurants.filter((restaurant) => restaurant.info.name.toLowerCase().includes(searchtext.toLowerCase()))
            setfilteredRestaurants(filteredRestaurants);
          }}>search</button>
        </div>

        <button className="filter-btn" onClick={Handler} >Highly Rated</button>

      </div>
      <div className="res-container">
        {
          filteredRestaurants.length === 0 ?
            <h2>🍽️ Not Available</h2> :
            filteredRestaurants.map((restaurant) =>
              <Link key={restaurant.info.id} to={"/restaurants/" + restaurant.info.id}><RestaurantCard res={restaurant} /></Link>)
        }

      </div>
    </div>
  )
}

export default Body;


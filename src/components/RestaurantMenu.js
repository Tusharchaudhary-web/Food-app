import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MENU_API } from "../utils/constants";
import { CDN_URL } from "../utils/constants";
import ShimmerMenu from "./ShimmerMenu";

const RestaurantMenu = () => {
    const [resinfo, setresinfo] = useState(null);

    const { resId } = useParams();

    useEffect(() => {
        fetchMenu();
    }, [])

    const fetchMenu = async () => {
        // const data = await fetch(MENU_API + resId);
        // const data = await fetch(`http://localhost:5000/api/menu/${resId}`)


        // Menu
        const data = await fetch(`https://food-app-backend-cq8d.onrender.com/api/menu/${resId}`);
        const json = await data.json();
        console.log(json);
        setresinfo(json);
    }

    if (resinfo === null) {
        return <ShimmerMenu />
    }

    const { name, cuisines, costForTwoMessage, avgRating, cloudinaryImageId, sla } = resinfo?.data?.cards?.find((c) => c.card?.card?.info)?.card?.card?.info;

    const menucards =
        resinfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card;

    let itemCards = [];

    if (menucards?.itemCards) {
        itemCards = menucards.itemCards;
    } else if (menucards?.categories) {
        itemCards = menucards.categories.flatMap((cat) => cat.itemCards);
    }

    return (
        <div className="menu">
            <img className="menu-img" src={CDN_URL + cloudinaryImageId} />
            <h1>{name}</h1>
            <p>{cuisines.join(',')} : {costForTwoMessage}</p>
            <p>{avgRating} stars</p>
            <p>{sla?.deliveryTime} minutes</p>
            <h3 className="menu-heading">Menu of Restaurant</h3>
            <ul>
                {itemCards.map((itemCard) => (
                    <li key={itemCard.card.info.id}>
                        <span>{itemCard?.card?.info?.name}</span>
                        <span className="price">
                            ₹{itemCard?.card?.info?.price / 100 || itemCard?.card?.info?.defaultPrice / 100}
                        </span>
                    </li>
                ))}
            </ul>

        </div>
    )

}

export default RestaurantMenu;




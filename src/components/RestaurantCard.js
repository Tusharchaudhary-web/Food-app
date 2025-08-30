import {CDN_URL} from "../utils/constants";

const RestaurantCard = (props) => {

    const { name, cloudinaryImageId, cuisines, avgRating, costForTwo,sla } = props?.res?.info;

    return (
        <div className="res-card">
            <img src={CDN_URL + cloudinaryImageId} />
            <h3>{name}</h3>
            <p>{cuisines.join(',')}</p>
            <p>{costForTwo}</p>
            <p>{avgRating} stars</p>
            <p>{sla.deliveryTime} mins</p>
        </div>
    )
}

export default RestaurantCard;
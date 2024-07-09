import React from 'react';

import { Link } from 'react-router-dom';

import hotel_card_classes from "./HotelCard.module.scss";

export default function CarCard(props) {

    return (

        <>

            <Link to={props.selected_hotel_link}>

                <div className={hotel_card_classes.hotel_card}>
                    
                    <img src={props.hotel_image} alt={props.hotel_name} />
                    <h1> {props.hotel_name} </h1>

                    <div>
                        <div> {props.rating} <span> <img src="./car_rating_png.png" alt={props.rating} /> </span>  </div> 
                        <div> ( {props.trips} trips ) </div>
                        <div> <img src="start_png.png" alt="" /> {props.star} </div>
                    </div>

                    <h2> ₹ {props.rent} </h2>

                </div>

            </Link>
            
        </>
    )
}

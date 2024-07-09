import React from 'react'
import { ConfigFile } from '../service/ConfigFile';
import ExtraSmallHedaing from './ExtraSmallHedaing'
import RedRating from './RedRating';
import review_card_classes from "./ReviewCard.module.scss";

export default function ReviewCard(props) {

    return (

        <>
        
            <div className={review_card_classes.review_card}>

                <div> <img src={ConfigFile.LocalUrl+'host_png.png'} alt="user" /> </div>

                <div className={review_card_classes.review_container}> 
                    <RedRating rating={props.rating}/>
                    <ExtraSmallHedaing heading={props.user_name}/>  <br/>
                    <ExtraSmallHedaing heading={props.review}/>
                </div>

            </div>

        </>

    )
}

import React from 'react';

import { Link } from "react-router-dom"

import experience_card_classes from "./BrowseByExperienceCard.module.scss";

export default function BrowseByExperienceCard(props) {

    return (
        <>

           <Link to={props.experinece_link}>

                <div className={experience_card_classes.experience_card}>

                    <img className={experience_card_classes.experience_big_img} src={props.experience_big_img} alt={props.experience_name} />

                    <div>
                        <img className={experience_card_classes.experience_small_img} src={props.experinece_small_img} alt={props.experience_name} />  
                        <h1> {props.experience_name} </h1>
                    </div>

                </div>

           </Link>
            
        </>
    )
}

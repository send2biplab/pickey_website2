import React from 'react';

import { AiFillBell } from "react-icons/ai";

import notification_card_classes from "./NotificationCard.module.scss";

export default function NotificationCard(props) {

    return (
        <>  

            <div>

                <div className={notification_card_classes.notification_card}>
                    <h1> {props.notification_heading} <span> <AiFillBell/> </span> </h1>
                    <p> {props.notification} </p>
                    <h2> {props.notification_time} </h2>
                    <h6> {props.notification_date}  </h6>
                </div>

            </div>
            
        </>
    )
}

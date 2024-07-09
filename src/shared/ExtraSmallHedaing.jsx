import React from 'react';

import extra_small_heading_classes from "./ExtraSmallHedaing.module.scss";

export default function ExtraSmallHedaing(props) {

    return (

        <>
            <small className={extra_small_heading_classes.extra_small_heading}> {props.heading} </small>
        </>

    )
}

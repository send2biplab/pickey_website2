import React from 'react';

import small_heading_classes from "./SmallHeading.module.scss";

export default function SmallHeading(props) {

    return (

        <>

            <h6 className={small_heading_classes.small_heading}> {props.small_heading} </h6>
    
        </>

    )
}

import React from 'react';

import left_heading_classes from "./LeftHeading.module.scss"

export default function LeftHeading(props) {

    return (

        <>

            <h2 className={left_heading_classes.left_heading}> {props.left_heading} </h2>

        </>

    )
}

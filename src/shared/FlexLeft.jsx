import React from 'react';

import flex_left_classes from "./FlexLeft.module.scss"

export default function FlexLeft(props) {

    return (

        <>

            <div className={flex_left_classes.flex_left_container}>

                {props.children}

            </div>

        </>

    )
}

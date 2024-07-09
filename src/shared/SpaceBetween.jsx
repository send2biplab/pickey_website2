import React from 'react';

import space_between from "./SpaceBetween.module.scss"

export default function SpaceBetween(props) {

    return (

        <>
            <div className={space_between.space_between}>

                {props.children}

            </div>

        </>

    )
}

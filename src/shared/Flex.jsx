import React from 'react';

import flex_classes from "./Flex.module.scss";

export default function Flex(props) {

    return (

        <>

            <div className={flex_classes.flex_container}>

                {props.children}

            </div>
            
        </>

    )
}

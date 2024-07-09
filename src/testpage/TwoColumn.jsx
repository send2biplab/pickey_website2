import React from 'react';

import two_column_classes from "./TwoColumn.module.scss"

export default function TwoColumn(props) {

    return (

        <>

            <div className={two_column_classes.two_column}>
                {props.children}
            </div>
            
        </>

    )
}

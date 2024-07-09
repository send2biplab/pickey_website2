import React from 'react';

import advertisement_classes from "./Advertisement.module.scss";

export default function Advertisement (props) {

    return (

        <>  

            <section className={advertisement_classes.advertisement_grid}>

                <div> <img src={props.advertisement_img} alt="" /> </div>

                <div> <p> {props.advertisement_description} </p> </div>

            </section>
            
        </>

    )
}

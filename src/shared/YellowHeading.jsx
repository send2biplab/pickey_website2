import React from 'react'

import heading_classes from "./YellowHeading.module.scss";

// import { Container } from 'react-bootstrap';

export default function YellowHeading(props) {
    
    return (
        <>

            {/* <Container> */}

                <section className={heading_classes.yellow_heading_conrainer}>
                    
                    <div>
                        <h1> {props.heading} </h1>
                    </div>

                    <img src="./Polygon _png.png" alt="" />

                </section>

            {/* </Container> */}

            
        </>
    )
}

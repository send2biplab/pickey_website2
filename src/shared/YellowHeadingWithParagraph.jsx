import React from 'react'

import yellow_heading_classes from "./YellowHeadingWithParagraph.module.scss"

export default function YellowHeadingWithParagraph(props) {

    return (

        <>

                <section className={yellow_heading_classes.yellow_heading_conrainer}>
                    
                    <div>
                        <h1> {props.heading} </h1>
                        <p> {props.paragraph} </p>
                    </div>

                    <img src="./Polygon _png.png" alt="" />

                </section>
            
        </>

    )
}

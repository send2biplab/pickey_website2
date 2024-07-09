import React from 'react';

import { Link } from 'react-router-dom';

import main_heading_classes from "./MainHeading.module.scss"

export default function MainHeading(props) {

    return (

        <>

           <Link to={props.destination_link}>

                <h1 className={main_heading_classes.main_heading}  style={{ textTransform: 'capitalize'}}> { props.main_heading } </h1>
           
           </Link>

        </>

    )
}

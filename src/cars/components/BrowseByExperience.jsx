import React from 'react';
import { Container } from 'react-bootstrap';
import experience_classes from "./BrowseByExperience.module.scss";
import { ConfigFile } from "../../service/ConfigFile";
import cars_header_classes from "../../cars/components/CarHeader.module.scss";
import Slider from "react-slick";

export default function BrowseByExperience() {

    var settings = {
        dots: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        arrows: false,
      };

    const ImageSlider=[
        { url: "assets/Car rental.png" },
        { url: "assets/Car rental.png" },
        { url: "assets/Car rental.png" },
      ]

    return (
        <>

            <Container>

                    <div className={experience_classes.experiences_heading_container}>
                      
                    </div>

                       
                    <div className={experience_classes.experience_carousel}>

                        <Slider {...settings}>
                       {ImageSlider.map((item, index) => (
                <div key={index}>
                  <img
                    src={ConfigFile.ImageBaseUrl + item}
                    alt=""
                    className={cars_header_classes.slick_image}
                  />
                </div>
              ))}
            </Slider>

                    </div>
                    
                   
            </Container>
            
        </>
    )
}

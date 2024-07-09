import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import WebService from "../../service/WebService";

import car_details_header from "./CarDetailsHeader.module.scss";

import { ConfigFile } from "../../service/ConfigFile";

import Slider from "react-slick";

export default function CarDetailsHeader(props) {
  const [image, setImage] = useState(props);

  const imageCount = image.data.uploadedImage.length;

  return (
    <>
      <section className={car_details_header.car_details_container}>
        {imageCount === 1 ? (
          <div>
            {image.data.uploadedImage.map((item, index) => (
              <div key={index}>
                <img src={ConfigFile.BaseUrl + item.path} alt="" />
              </div>
            ))}

            {props.data.cat_type === "EXP" ? (
              <h1 className={car_details_header.bookingTitle}>
                {props.data.currency.icon}
                {props.data.perhour}/hour
              </h1>
            ) : (
              <h1 className={car_details_header.bookingTitle}>
                {props.data.product_model} {props.data.currency.icon}
                {props.data.price_perday}/ day
              </h1>
            )}

            {/* <h1> <span> <Link to=""> <img src={ConfigFile.LocalUrl + 'check_availability_btn_png.png'} alt=" check availibility " /> </Link>  </span> ₹{props.data.price_perday} <small> /day </small> </h1>   */}
          </div>
        ) : (
          <div>
            <Slider className="sleek_carouel">
              {image.data.uploadedImage.map((item, index) => (
                <div key={index}>
                  <img src={ConfigFile.BaseUrl + item.path} alt="" />
                </div>
              ))}

              {/* <h1> <span> <Link to=""> <img src={ConfigFile.LocalUrl + 'check_availability_btn_png.png'} alt=" check availibility " /> </Link>  </span> ₹{props.data.price_perday} <small> /day </small> </h1>   */}
            </Slider>
            {props.data.cat_type === "car" || props.data.cat_type === "home" ? (
              <h2 className={car_details_header.bookingTitle}>
                {props.data.product_model} ₹{props.data.price_perday}/ day
              </h2>
            ) : null}
            {props.data.cat_type === "EXP" ? (
              <h2 className={car_details_header.bookingTitle}>
                {props.data.title} {props.data.currency.icon}
                {props.data.perhour}/ Hour
              </h2>
            ) : null}
          </div>
        )}

        {/* <nav>
          <ul>
            <a href="#car_features">
              {" "}
              <li> Feature </li>{" "}
            </a>
            <a href="#car_review">
              {" "}
              <li> Review </li>{" "}
            </a>
            <a href="#car_location">
              {" "}
              <li> Location </li>{" "}
            </a>
            <a href="#cars_you_may_also_like">
              {" "}
              <li> You May Also Like </li>{" "}
            </a>
          </ul>
        </nav> */}
      </section>
    </>
  );
}

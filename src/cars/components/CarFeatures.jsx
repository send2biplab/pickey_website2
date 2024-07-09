import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { dummyFeaturesData } from "../dummyData/dummyFeaturesData";
import FeaturesCard from "../../shared/FeaturesCard";
import { ConfigFile } from "../../service/ConfigFile";
import car_features_classes from "./CarFeatures.module.scss";
import SpaceBetween from "../../shared/SpaceBetween";
import WebService from "../../service/WebService";
import { width } from "@mui/system";
import { IconName } from "react-icons/vsc";

export default function CarFeatures(props) {
  const [image, setImage] = useState(props.data);

  const [data, setData] = useState(props);

  const dataHandler = (data) => {};
  let storeData = localStorage.getItem("bookingDetails");

  let getstoreData = JSON.parse(storeData);

  const [carFeatures, setCarFeatures] = useState(props.data.car_features);

  // const [carFeatures, setCarFeatures] = useState('car');
  // console.log("carFeatures........", carFeatures);

  //  if(getstoreData.bookingDetails.service_name === 'car')
  //   {
  //     setCarFeatures(props.data.car_features)
  //   }
  //   else if( getstoreData.bookingDetails.service_name === 'home')
  //   {
  //     setCarFeatures(props.data.features)
  //   }

  return (
    <>
      <section
        className={car_features_classes.car_features_container}
        id="car_features"
      >
        <SpaceBetween>
          <div>
            <h1 style={{ width: "100%" }}>{data.data.title}</h1>
            <h2 style={{ width: "100%" }}>{data.data.desc}</h2>
            <h2>
              4.5{" "}
              <span>
                {" "}
                <img src={ConfigFile.LocalUrl + "car_rating_png.png"} alt="" />
              </span>
              <span> ( 2,101 Trip ) </span>
            </h2>

            {carFeatures != undefined ? <h2> Features </h2> : null}
          </div>

          <div>
            {/* {getstoreData.bookingDetails.trip.length  === 0 ?

              <img
              className={car_features_classes.book_btn}
                            
              src={ConfigFile.LocalUrl+'booking_btn_png.png'}
                            
              alt="book this car"
                            
              // onClick={(e)=>dataHandler(props.data)}
                            
              />

              : */}

            <Link to={"/car_filter/" + props.data._id}>
              <img
                className={car_features_classes.book_btn}
                src={ConfigFile.LocalUrl + "booking_btn_png.png"}
                alt="book this car"

                // onClick={(e)=>dataHandler(props.data)}
              />
            </Link>

            {/* }    */}
          </div>
        </SpaceBetween>
      </section>

      {carFeatures != undefined || null ? (
        <section className={car_features_classes.car_fetures_grid}>
          {carFeatures.length === 0 ? null : (
            <React.Fragment>
              {carFeatures.map((item, index) => (
                <FeaturesCard
                  key={index}
                  id={item._id}
                  feature_name={item.name}
                  // icon={item.icon.path}
                  status={item.status}
                />
              ))}
            </React.Fragment>
          )}
        </section>
      ) : null}
    </>
  );
}

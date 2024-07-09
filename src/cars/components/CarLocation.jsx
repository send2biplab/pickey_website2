import React, { useEffect, useState } from "react";

import MainHeading from "../../shared/MainHeading";

import WebService from "../../service/WebService";

import GoogleMapReact from "google-map-react";

import RoomIcon from "@mui/icons-material/Room";

export default function CarLocation(props) {
  const [carLocation, SetcarLocation] = useState(props);
  // console.log("carLocation.......", carLocation.data[0].lat);

  const AnyReactComponent = ({ text }) => <div>{text}</div>;
  const defaultProps = {
    center: {
      lat: carLocation.data[0].lat,
      lng: carLocation.data[1].lng,
    },
    zoom: 11,
  };

  return (
    <>
      <section id="car_location">
        <MainHeading main_heading=" Car Location " destination_link="/" />

        {/* {props.data.map((item,index) => (

            <div className="d-inline-flex p-2">
            
            <button type="button" className="btn btn-outline-info">{item.address}-{item.pincode}</button>

            </div>

        ))} */}

        {/* <iframe  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d7366.140725088095!2d88.40238901607056!3d22.613847517214833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1639640118777!5m2!1sen!2sin" width="100%" height="300"  allowfullscreen="true"  title="car location" />               */}

        <div style={{ height: "60vh", width: "100%" }}>
          <GoogleMapReact
            bootstrapURLKeys={{
              key: "AIzaSyBCszp5-Zs8ICl6hczTUjJ6CVbjwj581-Q",
            }}
            defaultCenter={defaultProps.center}
            defaultZoom={defaultProps.zoom}
          >
            <RoomIcon
              style={{ color: "red", width: "3rem", height: "3rem" }}
              lat={carLocation.data[0].lat}
              lng={carLocation.data[0].lng}
              text="My Marker"
            />
          </GoogleMapReact>
        </div>
      </section>
    </>
  );
}

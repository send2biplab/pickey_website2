import React, { useState } from "react";

import { Link } from "react-router-dom";

import destination_card_classes from "./BrowseByDestinationCard.module.scss";
import { ConfigFile } from "../service/ConfigFile";
import Autocomplete from "react-google-autocomplete";

import Popup from "reactjs-popup";

import "reactjs-popup/dist/index.css";

import { useHistory } from "react-router-dom";

export default function BrowseByDestinationCard(props) {
  const seviceId = props.data.catId;
  const catName = props.data.catName;
  window.sessionStorage.setItem("categoryData", JSON.stringify(props.data));
  const [location, setLocation] = useState([]);
  const oldlocation = window.sessionStorage.getItem("selectedAddress");
  const oldLocationData = JSON.parse(oldlocation);
  const oldbookingDetails = window.sessionStorage.getItem("bookingDetails");
  const brandId = props.id;
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  // console.log("props_data", brandId);
  const current = new Date();
  const mpnthh = current.getMonth() + 1;
  const defaultValue = {
    from: {
      year: current.getFullYear(),
      month: mpnthh,
      day: current.getDate(),
    },
    to: { year: current.getFullYear(), month: mpnthh, day: current.getDate() },
  };
  const [date, setDate] = useState(defaultValue);
  const history = useHistory();

  const setbrandLocation1 = () => {
    const oldData = JSON.parse(oldbookingDetails);

    oldData["brandId"] = props.id;
    window.sessionStorage.setItem("bookingDetails", JSON.stringify(oldData));
    window.sessionStorage.setItem("selectedAddress", JSON.stringify(location));

    history.push({
      pathname:
        "/car_list/" + seviceId + "/" + catName + "/" + props.id + "/" + "Make",
    });
  };
  // + props.id
  const setbrandLocation = () => {
    const oldData = JSON.parse(oldbookingDetails);
    oldData["brandId"] = props.id;
    oldData["catId"] = props.catId;
    oldData["catName"] = props.catName;
    window.sessionStorage.setItem("bookingDetails", JSON.stringify(oldData));
    ///window.sessionStorage.setItem("selectedAddress", JSON.stringify(locationInput))
    {
      /* <Link to={()} */
    }
    history.push({
      pathname:
        "/car_list/" + seviceId + "/" + catName + "/" + props.id + "/" + "Make",
      state: {
        subCatData: props.data.subCatData,
      },
    });

    // console.log("=======brandLocation====");

    // history.push({
    //   pathname: "/car_list",
    // });
    // const bookingData = {
    //   bookingDetails: {
    //     trip: date,
    //     location: location,
    //     seviceId: props.data.catId,
    //     service_name: props.data.catName,
    //     brandId: props.id,
    //   },
    // };

    // // console.log("brandData............", bookingData);

    // let carBooking = localStorage.setItem(
    //   "bookingDetails",
    //   JSON.stringify(bookingData)
    // );
  };

  return (
    <>
      {/* <Link to={{pathname:'/car_list/type=No/brand='+data+'/datetime=NO'}}> */}

      {oldlocation ? (
        //  <div className="m-4 text-center">
        <div
          className={destination_card_classes.destination_card}
          onClick={(e) => setbrandLocation(e)}
        >
          <div>
            {" "}
            <img src={props.detination_img} alt={props.destination_name} />{" "}
            <button className="p-2 border-0">{props.destination_name}</button>
          </div>
        </div>
      ) : (
        <Popup
          contentStyle={{ width: "auto" }}
          trigger={
            <div className={destination_card_classes.destination_card}>
              <div>
                {" "}
                <img
                  src={props.detination_img}
                  alt={props.destination_name}
                />{" "}
                <button className="p-2 border-0">
                  {props.destination_name}
                </button>
              </div>
            </div>
          }
          modal
          nested
        >
          <div className="m-4 text-center">
            <div className="header m-4"> Search Location </div>
            <Autocomplete
              apiKey={ConfigFile.GoogleAuto}
              style={{ width: "90%", height: 45 }}
              onPlaceSelected={(place) => {
                setLocation(place);
              }}
              options={{
                types: ["(regions)"],
                componentRestrictions: { country: "in" },
              }}
            />
            <button
              className="m-4 btn btn-warning"
              onClick={(e) => setbrandLocation1(e)}
            >
              Submit
            </button>
          </div>
        </Popup>
      )}
    </>
  );
}

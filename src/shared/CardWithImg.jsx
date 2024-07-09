import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useHistory } from "react-router-dom";
import card_classes from "./CardWithImg.module.scss";
import { ConfigFile } from "../service/ConfigFile";
import { useGeolocated } from "react-geolocated";
import Geocode from "react-geocode";
import swal from "sweetalert";
import Autocomplete from "react-google-autocomplete";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import GlobalState from "../service/GlobalState";
import { useHookstate, useState as useHookState } from "@hookstate/core";
export default function CardWithImg(props) {
  const catName = props.main_cat_name;
  const seviceId = props.main_cat_id;
  const { latlng } = useHookstate(GlobalState);
  // const [location, setLocation] = useState([]);
  // const [status, setStatus] = useState(false);
  const [locationInput, setLocationInput] = useState([]);
  Geocode.setApiKey(ConfigFile.GoogleAuto);
  //Geocode.setApiKey("AIzaSyBCszp5-Zs8ICl6hczTUjJ6CVbjwj581-Q");
  Geocode.setRegion("in");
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
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [date, setDate] = useState(defaultValue);
  const {
    coords,
    isGeolocationAvailable,
    isGeolocationEnabled,
    positionError,
  } = useGeolocated({
    positionOptions: {
      enableHighAccuracy: false,
    },
    userDecisionTimeout: 5000,
  });
  const history = useHistory();
  const oldlocation = window.sessionStorage.getItem("selectedAddress");
  const oldbookingDetails = window.sessionStorage.getItem("bookingDetails");
  const onSubClickAddLocation = () => {
    const oldData = JSON.parse(oldbookingDetails);
    oldData["subCatid"] = props.car_id;
    window.sessionStorage.setItem("bookingDetails", JSON.stringify(oldData));
    window.sessionStorage.setItem(
      "selectedAddress",
      JSON.stringify(locationInput)
    );

    history.push({
      pathname:
        "/car_list/" +
        seviceId +
        "/" +
        catName +
        "/" +
        props.car_id +
        "/" +
        "Subcat",
      state: {
        subCatData: props.subCatData,
      },
    });

  };

  const onSubClick = (e) => {
    const oldData = JSON.parse(oldbookingDetails);
    oldData["subCatid"] = props.car_id;
    window.sessionStorage.setItem("bookingDetails", JSON.stringify(oldData));
    history.push({
      pathname:
        "/car_list/" +
        seviceId +
        "/" +
        catName +
        "/" +
        props.car_id +
        "/" +
        "Subcat",
      state: {
        subCatData: props.subCatData,
      },
    });
  };

  return (
    <>
      {oldlocation ? (
        <div className={card_classes.cars_card} onClick={(e) => onSubClick(e)}>
          <img
            src={props.car_img.uri}
            alt=""
            onError={({ currentTarget }) => {
              currentTarget.onerror = null;
            }}
          />
          <div className=" p-2 border-0"> {props.car_name}</div>
        </div>
      ) : (
        <Popup
          contentStyle={{ width: "auto" }}
          trigger={
            <div className={card_classes.cars_card}>
              <img
                src={props.car_img.uri}
                alt=""
                onError={({ currentTarget }) => {
                  currentTarget.onerror = null;
                }}
              />
              <button className=" p-2 border-0"> {props.car_name}</button>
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
                setLocationInput(place);
              }}
              options={{
                types: ["(regions)"],
                componentRestrictions: { country: "in" },
              }}
            />

            <button
              className="m-4 btn btn-warning"
              onClick={() => onSubClickAddLocation()}
            >
              Submit
            </button>
          </div>
        </Popup>
      )}
    </>
  );
}

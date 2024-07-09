import React, { useEffect } from "react";

import { Link } from "react-router-dom";

import cars_card_classes from "./CarCard.module.scss";

import { ConfigFile } from "../service/ConfigFile";
import CardMedia from "@material-ui/core/CardMedia";
import PaymentsIcon from "@mui/icons-material/Payments";
import FavoriteIcon from "@mui/icons-material/Favorite";
import WebService from "../service/WebService";
import { useState } from "react";
export default function CarCard(props) {
  console.log("propsData...", props);
  const [status, setStatus] = useState(false);

  const [checkId, setCheckId] = useState("");
  const onDetails = (id) => {};
  const userId = localStorage.getItem("useid");
  const isAuthenticated = localStorage.getItem("Authorization");
  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    try {
      const requestData = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: isAuthenticated,
        },
        body: JSON.stringify({
          userId: userId,
          productId: props.id,
        }),
      };

      const favResponse = await WebService.PostData(
        "users/favoritecheck",
        requestData
      );
      const getfavResponse = await favResponse.json();
      if (getfavResponse.status) {
        setStatus(getfavResponse.status);
        setCheckId(getfavResponse.data._id);
      }
    } catch (e) {
      console.log(e);
    }
  };
  const onFavoutiteClick = async (e) => {
    try {
      e.preventDefault();
      if (status == false) {
        const requestOptions = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: isAuthenticated,
          },
          body: JSON.stringify({
            userId: userId,
            productId: props.id,
          }),
        };
        const checkFav = await WebService.PostData(
          "users/addfavorite",
          requestOptions
        );
        const getcheckFav = await checkFav.json();
        if (getcheckFav.status === "success") {
          _load();
        }
      }
      if (status == true) {
        const requestData = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: isAuthenticated,
          },
          body: JSON.stringify({
            id: checkId,
          }),
        };
        WebService.PostData("users/removefavorite", requestData)
          .then((response) => response.json())
          .then((resJson) => {
            if (resJson.status === "success") {
              setStatus(false);
              _load();
            }
          });
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <>
      <Link
        to={{
          pathname: "/car_details/" + props.id,
          productId: props.id,
          cat_type: props.cat_type,
        }}
      >
        <div className={cars_card_classes.cars_card}>
        

          <CardMedia
            component="img"
            alt="Contemplative Reptile"
            height="150"
            image={props.src}
            title="Contemplative Reptile"
            onClick={() => onDetails(props.id)}
          />
          <div className={cars_card_classes.favourite_section}>
            <h1>
              {" "}
              {props?.title?.length > 20
                ? props?.title.substring(0, 20) + "..."
                : props?.title}{" "}
              {props?.car_name?.length > 20
                ? props?.car_name.substring(0, 20) + "..."
                : props?.car_name}{" "}
            </h1>
            {isAuthenticated ? (
              <button
                className={cars_card_classes.cards_button}
                onClick={(e) => onFavoutiteClick(e)}
              >
                <FavoriteIcon
                  style={{
                    color: status === true ? "red" : "black",
                  }}
                />
              </button>
            ) : null}
          </div>
          <div>
            <div>
              {" "}
              {props.rating}{" "}
              <span>
                {" "}
                <img
                  src={ConfigFile.LocalUrl + "car_rating_png.png"}
                  alt={props.rating}
                />{" "}
              </span>{" "}
            </div>

            <div> ( {props.trips} trips ) </div>
            <div>
              {" "}
              <img src={ConfigFile.LocalUrl + "start_png.png"} alt="" />{" "}
              {props.star}{" "}
            </div>
          </div>
          <div className={cars_card_classes.currency_content}>
            <PaymentsIcon style={{ color: "#ccc100" }} />
            <h2>
              {" "}
              {props.currencyIcon}
              {props.cat_type === "car" || props.cat_type === "home"
                ? props.rent
                : null}
              {props.cat_type === "EXP" ? props.rentHour : null}
            </h2>
          </div>
        </div>
      </Link>
    </>
  );
}

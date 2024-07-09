import React from "react";

import RedRating from "./RedRating";

import host_card_classes from "./HostCard.module.scss";

import { ConfigFile } from "../service/ConfigFile";

export default function HostCard(props) {
  return (
    <>
      <div className={host_card_classes.host_card}>
        <div className={host_card_classes.host_card_upper_section}>
          <div className={host_card_classes.host_name_grid}>
            <h1> {props.host_name} </h1>
            <div>
              <div>
                {" "}
                <img
                  src={ConfigFile.LocalUrl + "start_png.png"}
                  alt="  "
                />{" "}
              </div>
              <div>
                {" "}
                <span>{props.star}</span>{" "}
              </div>
            </div>
          </div>
          <div>
            <img
              className={host_card_classes.quote}
              src={ConfigFile.LocalUrl + "quote_png.png"}
              alt=" host description "
            />
            <p>{props.host_description}</p>
          </div>
        </div>

        <div className={host_card_classes.host_card_lower_section}>
          <div>
            {" "}
            <RedRating rating={props.star} />{" "}
          </div>
          <div>
            {" "}
            <img
              src={ConfigFile.LocalUrl + "/host_png.png"}
              alt={props.host_name}
            />{" "}
          </div>
          <div>
            {" "}
            <h6>
              {" "}
              {props.joined_date} <br /> <span> {props.total_trip} </span>{" "}
            </h6>{" "}
          </div>
        </div>
      </div>
    </>
  );
}

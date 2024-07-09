import React from "react";

import feature_card_classes from "./FeaturesCard.module.scss";

import { ConfigFile } from "../service/ConfigFile";

export default function FeaturesCard(props) {
  return (
    <>
      <div className={feature_card_classes.feature_card}>
        {/* {props.icon == undefined ? null : (
          
        )} */}
        <div>
          <img src={ConfigFile.BaseUrl + props.icon} alt="" />
        </div>
        <div>
          <span>{props.feature_name}</span>{" "}
        </div>
      </div>
    </>
  );
}

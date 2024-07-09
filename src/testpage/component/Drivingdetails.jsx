import React from "react";

import { Container } from "react-bootstrap";

import Payment_classes from "../Payment.module.scss";

import RedRating from "../../shared/RedRating";

import { ConfigFile } from "../../service/ConfigFile";

export default function Drivingdetails() {
  return (
    <Container>
      <div className="row justify-content-center border-bottom">
        <div className={Payment_classes.host}>
          <img
            src={ConfigFile.LocalUrl + "host_png.png"}
            className="m-4 mx-2"
            alt="host_image"
          />
          <div className="flex flex-column">
            <p className="mt-5">
              <small>John doe</small>
            </p>
            <RedRating />
          </div>
        </div>
      </div>

      <div className="row justify-content-center border-bottom">
        <div className={Payment_classes.host}>
          <img src="./oil-gauge.png" className="m-4 mx-2" alt="host_image" />
          <div className="flex flex-column">
            <p className="mt-5">
              <small>100km 5hrs</small>
            </p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center border-bottom">
        <div className={Payment_classes.host}>
          <img src="./car_png.png" className="rounded m-4" alt="host_image" />
          <div className="flex flex-column">
            <p className="mt-5">
              <small>XUVs</small>
            </p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center border-bottom">
        <div className={Payment_classes.host}>
          <img src="./car_png.png" className="rounded m-4" alt="host_image" />
          <div className="flex flex-column">
            <p className="mt-5">
              <small>XUVs</small>
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
<div className="row g-2 ">
  <p className="col justify-content-center p-2">
    <small>You rated</small>
  </p>
  <RedRating />
</div>;

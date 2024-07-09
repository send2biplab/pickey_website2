import React from "react";

import { Container } from "react-bootstrap";

import Payment_classNamees from "../Payment.module.scss";

export default function Ordercard() {
  return (
    <Container>
      <div>
        <div classNameName="container row g-2 border border-2 mb-4">
          <div classNameName="row justify-content-center  p-2">
            <p classNameName="col">
              <small>Invoice no: #123456789 12345</small>
            </p>
            <h4 className="col text-center">Total fare</h4>
            <p className="col text-end">
              <small> 20 dec, 2021</small>
            </p>
          </div>
          <div classNameName="row justify-content-center">
            <h1 className="col text-center text-dark">$50</h1>
            <p className="text-center gap-0">
              <small> Total distance: 100km</small>
            </p>
            <p className="text-center gap-0">
              <small> Total ride time: 5hrs</small>
            </p>
          </div>
        </div>
        <div classNameName="container row  my-2 ">
          <div classNameName="col-6 ">
            <button type="button" className="p-2 col-12  bg-black">
              <h5 classNameName={Payment_classNamees.text}>Driving details</h5>
            </button>
          </div>
          <div classNameName="col-6  ">
            <button type="button" className="p-2  col-12 bg-black">
              <h5 classNameName={Payment_classNamees.text}>Bill details</h5>
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
}

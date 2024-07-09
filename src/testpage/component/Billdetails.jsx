import React from "react";

import { Container } from "react-bootstrap";

import Payment_classes from "../Payment.module.scss";

export default function Billdetails() {
  return (
    <Container>
      <div className="">
        <div className="row justify-content-between m-2">
          <p className="col-8">
            <small> Base fare for 10km </small>
          </p>
          <h6 className="col-4">$ 30</h6>
        </div>
        <div className="row justify-content-between m-2">
          <p className="col-8">
            <small> Distance fare for 100km </small>
          </p>
          <h6 className="col-4">$ 05</h6>
        </div>
        {/* Total fare */}
        <div className={Payment_classes.totalcart}>
          <p className="col-5">
            <small> Total fare </small>
          </p>
          <h6 className="col-4">$ 35</h6>
        </div>

        {/* Service tax(5%) */}
        <div className="row justify-content-between m-2">
          <p className="col-8">
            <small>Service tax(5%) </small>
          </p>
          <h6 className="col-4">$ 1.75</h6>
        </div>

        {/*Sub total */}
        <div className={Payment_classes.totalcart}>
          <p className="col-5">
            <small> Sub total </small>
          </p>
          <h6 className="col-4">$ 36.75</h6>
        </div>

        {/* Parking fee */}
        <div className="row justify-content-between m-2">
          <p className="col-8">
            <small> Parking fee </small>
          </p>
          <h6 className="col-4">$ 10</h6>
        </div>

        {/* Late fine    */}
        <div className="row justify-content-between m-2">
          <p className="col-8">
            <small> Late fine </small>
          </p>
          <h6 className="col-4">$ 3.25</h6>
        </div>

        {/* total */}
        <div className={Payment_classes.totalcart}>
          <p className="col-5">
            <small> Total fare </small>
          </p>
          <h6 className="col-4">$ 50</h6>
        </div>

        {/* PAID BY */}
        <div className="m-4">
          <p>PAID BY: CASH</p>
        </div>

        {/* download */}

        <div className="mr-2 d-flex flex-row-reverse">
          <button type="button" className={Payment_classes.ovalebtn}>
            <small>Download invoice</small>
            <img src="./download.png" className="w-25" alt="host_image" />
          </button>
        </div>
      </div>
    </Container>
  );
}

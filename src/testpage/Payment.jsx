import React from "react";

import { Card, Container } from "react-bootstrap";

import Footer from "../shared/Footer";

import FilterNavigation from "./FilterNavigation";

import Payment_classes from "./Payment.module.scss";

import Ordercard from "./component/Ordercard";

import Drivingdetails from "./component/Drivingdetails";

import Billdetails from "./component/Billdetails";

export default function Payment() {
  return (
    <Container>
      <FilterNavigation />

      <div className={Payment_classes.content}>
        <Ordercard />

        <div className={Payment_classes.container}>

         <Drivingdetails/>   

        <Billdetails/>

        </div>

      </div>

      <Footer />
    </Container>
  );
}

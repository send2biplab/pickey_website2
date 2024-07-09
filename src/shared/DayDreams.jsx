import React, { useState } from "react";

import { Link } from "react-router-dom";

import YellowHeadingWithParagraph from "./YellowHeadingWithParagraph";

import day_dreams_classes from "./DayDreams.module.scss";

import { Container } from "react-bootstrap";

export default function DayDreams(props) {
  return (
    <section className={day_dreams_classes.day_dreams_container}>
      <YellowHeadingWithParagraph
        heading={props.day_dreams_heading}
        paragraph={props.day_dreams_para}
      />

      <Container>
        <div className={day_dreams_classes.travalogues_container}>
          <div>
            <h3> FEATURED TRAVELOGUE </h3>

            <h1> {props.heading} </h1>

            <h2> {props.place} </h2>

            <p>{props.para}</p>

            {/* <Link to={props.read_more_link}> <span> READ MORE  </span> </Link> */}
          </div>

          {/* <Link to={props.explore_link}> <button> Explore Travelogues </button> </Link> */}
        </div>
      </Container>
    </section>
  );
}

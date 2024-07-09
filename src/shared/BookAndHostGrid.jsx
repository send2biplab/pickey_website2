import React, { useEffect, useState } from "react";

import book_and_host_classes from "./BookAndHostGrid.module.scss";

import { Container } from "react-bootstrap";

import WebService from "../service/WebService";

export default function BookAndHostGrid(props) {
  return (
    <>
      <Container>
        <section className={book_and_host_classes.book_and_host_grid}>
          <div>
            <img src={props.host_img} alt={props.host_heading} />
            <h1> {props.host_heading} </h1>
            <p> {props.host_paragraph} </p>
          </div>

          <div>
            <h1> {props.book_heading} </h1>
            <p> {props.book_paragraph} </p>
            <img
              className={book_and_host_classes.book_img}
              src={props.book_img}
              alt={props.book_heading}
            />
          </div>
        </section>
      </Container>
    </>
  );
}

// {data.map((item, key) => (

//     <div>

//         <div>

//             <img src={item.image.path} alt={item.title} />

//             <h1> {item.title}  </h1>

//             <p> {item.description}  </p>

//         </div>

//             <div >

//                      <h1> {item.title}  </h1>

//                      <p> {item.description} </p>

//                      <img className={book_and_host_classes.book_img} src={item.image.path} alt={item.title} />

//             </div>

//     </div>

//    ))}

import React from "react";
import { dummyReviewData } from "../dummyData/dummyReviewData";
import { Container } from "react-bootstrap";
import ExtraSmallHedaing from "../../shared/ExtraSmallHedaing";
import ReviewCard from "../../shared/ReviewCard";

import car_review_classes from "./CarReview.module.scss";

import RedRating from "../../shared/RedRating";

export default function CarReview(props) {
  return (
    <>
      <Container>
        <section
          className={car_review_classes.car_review_container}
          id="car_review"
        >
          <h1> Rating and reviews </h1>

          {/* <div className={car_review_classes.car_review_grid}>

                        <div> <strong> 4.0 </strong> </div>

                        <div> 
                            
                            <RedRating/>

                            <ExtraSmallHedaing heading="(348 rating)" />
                        
                        </div>
                       
                       

                    </div> */}

          {props.data.map((data) => {
            return (
              <ReviewCard
                key={data._id}
                // user_img = {data.user_img}
                rating={data.rating}
                user_name={`${data.Userfirstname} ${data.Userlastname} `}
                //review_date = {data.review_date}
                review={data.review}
              />
            );
          })}
        </section>
      </Container>
    </>
  );
}

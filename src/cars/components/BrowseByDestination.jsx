import React, { useEffect, useState } from "react";

import MainHeading from "../../shared/MainHeading";
import Slider from "react-slick";
import { Container } from "react-bootstrap";
import BrowseByDestinationCard from "../../shared/BrowseByDestinationCard";
import WebService from "../../service/WebService";
import { ConfigFile } from "../../service/ConfigFile";
import Skeleton from "react-loading-skeleton";

export default function BrowseByDestination(props) {
  const [data, setData] = useState([]);

  const [status, setStatus] = useState(false);
  const token = localStorage.getItem("Authorization");

  useEffect(() => {
    setStatus(true);
    async function fetchMyAPI() {
      try {
        const requestOptions = {
          method: "GET",
          headers: { "Content-Type": "application/json", Authorization: token },
        };
        WebService.PostData(
          "products/get_brandType?type=" + props.catName,
          requestOptions
        )
          .then((res) => res.json())
          .then((resJson) => {
            setData(resJson.data);
            setStatus(false);

            // console.log("=====22323=2===", resJson.data);
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, [props.catName]);

  var settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    // centerPadding: "60px",
    slidesToShow: 5,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 1.5,
        },
      },
    ],
  };
  return (
    <>
      <Container>
        {props.catName === "home" && status === false ? (
          <MainHeading main_heading="Browse by Property" destination_link="/" />
        ) : null}
        {props.catName === "car" && status === false ? (
          <MainHeading main_heading="Browse by Brand" destination_link="/" />
        ) : null}

        {props.catName === "EXP" ? null : (
          <React.Fragment>
            {data.length === 0 || status ? (
              <div className="d-flex justify-content-center m-4">
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              </div>
            ) : (
              <React.Fragment>
                {/* {props.catName === "EXP" ? null : ( */}
                <Slider {...settings} className="sleek_carouel">
                  {data.map((item, index) =>
                    item.image ? (
                      <BrowseByDestinationCard
                        data={props}
                        key={index}
                        id={item._id}
                        detination_img={ConfigFile.BaseUrl + item.image.path}
                        destination_name={item.name}
                      />
                    ) : (
                      <BrowseByDestinationCard
                        data={props}
                        key={index}
                        id={item._id}
                        destination_name={item.name}
                      />
                    )
                  )}
                </Slider>
                {/* )} */}
              </React.Fragment>
            )}
          </React.Fragment>
        )}
      </Container>
    </>
  );
}

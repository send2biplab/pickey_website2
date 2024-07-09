import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import YellowHeadingWithParagraph from "../../shared/YellowHeadingWithParagraph";
import your_drive_classes from "./FindYourDrive.module.scss";
import Slider from "react-slick";
import { Container } from "react-bootstrap";
import CardWithImg from "../../shared/CardWithImg";
import WebService from "../../../src/service/WebService";
import { ConfigFile } from "../../service/ConfigFile";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
export default function FindYourDrive(props) {
  // console.log("=====323232=====",""+JSON.stringify(props));
  const [status, setStatus] = useState(false);
  const [carName, setCarName] = useState([]);
  const [subCatData, setSubCatData] = useState({});
  const token = localStorage.getItem("Authorization");
  var bannerArray = props.bannerData.filter(
    (item) => item.catType === props.catId
  );
  var imagepath;
  if (bannerArray[0]) {
    imagepath = bannerArray[0].image[0].path;
  }
  //  else{
  //   imagepath="11";
  //  }

  const [data, setData] = useState(5);
  // const [getBanneer,setBanner]= useState(bannerArray);

  var settings = {
    className: "center",
    centerMode: true,
    infinite: true,

    slidesToShow: data,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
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
  useEffect(() => {
    setStatus(true);
    async function fetchMyAPI() {
      try {
        let requestOptions = {
          method: "GET",
          headers: { "Content-Type": "application/json", Authorization: token },
        };
        WebService.PostData(
          "products/getSubcategoryByid?fkCatId=" + props.catId,
          requestOptions
        )
          .then((res) => res.json())
          .then((resJson) => {
            let sliderdata = resJson.data.length;
            if (sliderdata < 5) {
              setData(sliderdata);
              setStatus(false);
            } else {
              setData(5);
              setStatus(false);
            }
            setCarName(resJson.data);
            setSubCatData(resJson.data[0]);
            setStatus(false);
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, [props.catId]);
  return (
    <>
      <Container>
        <section className={your_drive_classes.find_your_drive_container}>
          {props.catName === "car" && status === false ? (
            <YellowHeadingWithParagraph
              heading={props.catName === "car" ? "Find Your Drive" : null}
              paragraph="Explore the world's largest Car sharing marketplace"
            />
          ) : null}
          {props.catName === "home" && status === false ? (
            <YellowHeadingWithParagraph
              heading={props.catName === "home" ? "Find Your Home" : null}
              paragraph="Explore the world's largest Home sharing marketplace"
            />
          ) : null}
          {props.catName === "EXP" && status === false ? (
            <YellowHeadingWithParagraph
              heading={props.catName === "EXP" ? "Find Your Exprience" : null}
              paragraph="Explore the world's largest Exprience sharing marketplace"
            />
          ) : null}
          {carName.length === 0 || status ? (
            <div className="d-flex justify-content-center m-4">
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
            </div>
          ) : (
            <Slider {...settings} className="sleek_carouel">
              {carName.map((item, key) => (
                <CardWithImg
                  key={key}
                  // card_link={data.card_link}
                  car_img={{
                    uri: ConfigFile.BaseUrl + item.image.path,
                  }}
                  car_name={item.name}
                  car_id={item._id}
                  main_cat_id={props.catId}
                  main_cat_name={props.catName}
                  subCatData={subCatData}
                />
              ))}
            </Slider>
          )}

          <Link to="/">
            {carName.length === 0 ? (
              <Skeleton style={{ width: "100%", height: 300 }} />
            ) : (
              <img
                className={your_drive_classes.browse_car_img}
                //src="./browse_cars_png.png"
                src={ConfigFile.BaseUrl + imagepath}
                alt="browse_car"
              />
            )}
          </Link>
        </section>
      </Container>
    </>
  );
}

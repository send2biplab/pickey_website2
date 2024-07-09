import React, { useEffect, useState } from "react";
import Footer from "../../shared/Footer";
import BrowseByExperience from "../components/BrowseByExperience";
import FrequentlyAskedQuestions from "../../shared/FrequentlyAskedQuestions";

import { Container } from "react-bootstrap";
import DayDreams from "../../shared/DayDreams";
import BrowseByDestination from "../components/BrowseByDestination";
import FindYOurDrive from "../components/FindYourDrive";
import CarsHeader from "../../cars/components/CarHeader";
import cars_header_classes from "../components/CarHeader.module.scss";
import BookAndHostGrid from "../../shared/BookAndHostGrid";
import WebService from "../../service/WebService";
import { useHistory } from "react-router-dom";
import { ConfigFile } from "../../service/ConfigFile";
import LoadingPage from "../../shared/LoadingPage";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import book_and_host_classes from "../../shared/BookAndHostGrid.module.scss";
export default function CarsHome() {
  const [getData, setData] = useState([]);
  const [banner, setBanner] = useState([]);
  const [status, setStatus] = useState(false);
  const [selectionId, setSelection] = useState("");
  const history = useHistory();
  const [catName, setCatName] = useState();
  const [selectionName, setSelectionName] = useState("cars_home_bg");
  const [categoryData, setCategoryData] = useState([]);
  const [subCat, setSubcat] = useState("");
  const [subCatData, setSubCatData] = useState({});
  const sendDataToParent = (index) => {
    const catId = index._id;
    const catValue = index.value;
    setSelection(index._id);
    setCatName(index.value);
    if (index.value == "car") {
      setSelectionName("cars_home_bg");
    } else if (index.value == "home") {
      setSelectionName("hotel_home_bg");
    } else if (index.value == "EXP") {
      setSelectionName("experience_home_bg");
    } else {
      setSelectionName("cars_home_bg");
    }
    // }
  };
  useEffect(() => {
    async function fetchMyAPI() {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageName: "Home" }),
      };
      WebService.PostData("homepage/cmslist", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          let markers = [];
          for (var i = 0; i < response.data.length; i++) {
            if (selectionId === response.data[i].catId) {
              markers.push({
                title: response.data[i].title,
                description: response.data[i].description,
                image: response.data[i].image,
                catId: response.data[i].catId,
              });
            }
          }
          WebService.GetData(
            `products/getSubcategoryByid?fkCatId=${selectionId}`
          )
            .then((res) => res.json())
            .then((resJson) => {
              console.log("resJsonData", JSON.stringify(resJson));
              if (resJson.status === "success") {
                window.sessionStorage.setItem(
                  "categoryDataValue",
                  JSON.stringify(resJson.data)
                );
                setCategoryData(resJson.data);
                setSubCatData(resJson.data[0]);
                setSubcat(resJson.data[0]._id);
              }
            });
          setData(markers);
          setStatus(true);
        });
    }
    async function fetchMyAPI2() {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "staticBanner" }),
      };
      WebService.PostData("products/common_getdata", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("responseDataVAL", JSON.stringify(response));
          setBanner(response.data);
          fetchMyAPI();
          setStatus(true);
        });
    }
    fetchMyAPI2();
  }, [selectionId]);
  return (
    <>
      {status ? (
        <Container className={selectionName}>
          {/* <Container></Container> */}
          <section className="white_bg">
            <CarsHeader
              sendDataToParent={sendDataToParent}
              categoryData={categoryData}
              subCat={subCat}
              subCatData={subCatData}
            />
            <FindYOurDrive
              catId={selectionId}
              catName={catName}
              bannerData={banner}
            />
            <BrowseByDestination
              catId={selectionId}
              catName={catName}
              categoryData={categoryData}
              subCatData={subCatData}
            />
          </section>

          {getData.length > 0 ? (
            <DayDreams
              day_dreams_heading="Fuel your daydreams"
              day_dreams_para=" Stoke your wanderlust with some dreamy photo chronicles of road trip adventures. "
              heading={getData.title}
              place=" India"
              para={getData.description}
              explore_link="/"
            />
          ) : null}

          <section className="white_bg">
            <BrowseByExperience />
     

            {getData.length === 0 || null ? null : (
              <BookAndHostGrid
                host_img={ConfigFile.BaseUrl + getData[0].image.path}
                host_heading={getData[0].title}
                host_paragraph={getData[0].description}
                book_heading={getData[1].title}
                book_paragraph={getData[1].description}
                book_img={ConfigFile.BaseUrl + getData[1].image.path}
              />
            )}
            <FrequentlyAskedQuestions />
            <Footer />
          </section>
        </Container>
      ) : (
        <Container>
          <section>
            <SkeletonTheme>
              <section className={cars_header_classes.header_container}>
                <Skeleton
                  width={1150}
                  height={300}
                  style={{ marginBottom: "4rem" }}
                ></Skeleton>
              </section>
            </SkeletonTheme>

            <Skeleton
              width={1150}
              height={80}
              style={{ marginBottom: "0.5rem" }}
            />

            {banner.length === 0 ? (
              <div className="d-flex justify-content-center m-4">
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              </div>
            ) : (
              <div className="d-flex justify-content-center">
                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />
              </div>
            )}

            <SkeletonTheme>
              <Skeleton
                width={1150}
                height={300}
                style={{ marginBottom: "1rem" }}
              />
              <div>
                <Skeleton width={1150} height={80} />

                <Skeleton width={1150} height={200} />
              </div>
            </SkeletonTheme>

            <SkeletonTheme>
              <section className={book_and_host_classes.book_and_host_grid}>
                <div>
                  <Skeleton
                    width={400}
                    height={350}
                    style={{ margin: "0.5rem" }}
                  />
                </div>

                <div>
                  <Skeleton
                    width={400}
                    height={350}
                    style={{ margin: "0.5rem" }}
                  />
                </div>
              </section>
            </SkeletonTheme>

            <Skeleton
              width={1150}
              height={300}
              style={{ marginBottom: "0.5rem" }}
            />
          </section>
        </Container>
      )}
    </>
  );
}

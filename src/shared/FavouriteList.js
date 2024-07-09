import React, { useEffect, useState } from "react";
import { Container, Card } from "react-bootstrap";
import SearchNavigation from "./SearchNavigation";
import favourite_class from "../../src/shared/Favouritelist.module.scss";
import { ConfigFile } from "../service/ConfigFile";
import WebService from "../service/WebService";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import moment from "moment";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import FavoriteIcon from "@mui/icons-material/Favorite";
const FavouriteList = () => {
  const isAuthenticated = localStorage.getItem("Authorization");
  const userId = localStorage.getItem("useid");
  const [listData, setListData] = useState([]);
  const [status, setStatus] = useState(false);
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [bookDetails, setBookDetails] = useState({
    startdate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    service_name: "",
    seviceId: "",
    startDateTime: "",
    endDateTime: "",
  });
  const [startDate1, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const stdate = moment(startDate1).format("HH:mm").split(":");
  const enddate = moment(endDate).format("HH:mm").split(":");
  const current = new Date();
  const mpnthh = current.getMonth() + 1;
  const defaultValue = {
    from: {
      year: current.getFullYear(),
      month: mpnthh,
      day: current.getDate(),
      hour: stdate[0],
      minute: stdate[1],
    },
    to: {
      year: current.getFullYear(),
      month: mpnthh,
      day: current.getDate() + 1,
      hour: enddate[0],
      minute: enddate[1],
    },
  };

  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    try {
      const requestData = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: isAuthenticated,
        },
        body: JSON.stringify({
          userId: userId,
        }),
      };
      WebService.PostData("users/favorteList", requestData)
        .then((response) => response.json())
        .then((resJson) => {
          if (resJson.status === "success") {
            setListData(resJson.data);
            setStatus(true);
          }
        });
    } catch (e) {
      console.log(e);
    }
  };
  const onDetailsPage = (e, item) => {
    setBookDetails({
      ...bookDetails,
      service_name: item.type,
      seviceId: "",
      // startdate: defaultValue.from,
      // endDate: defaultValue.to,
      startdate: defaultValue.from,
      endDate: defaultValue.to,
    });
    const bookingData1 = {
      startdate: defaultValue.from,
      endDate: defaultValue.to,
      // startdate: defaultValue.from,
      // endDate: defaultValue.to,
      startTime: "",
      endTime: "",
      service_name: item.type,
      seviceId: "",
    };
    window.sessionStorage.setItem(
      "bookingDetails",
      JSON.stringify(bookingData1)
    );
    // <Link
    //   to={{
    //     pathname: "/car_details/" + item.productID,
    //     productId: item.productID,
    //     cat_type: item.type,
    //   }}
    // />;
  };
  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation profileData={getuserProfile} />
          {listData.length > 0 ? (
            <div className={favourite_class.container_minheight}>
              {listData.map((item, key) => (
                <React.Fragment key={key}>
                  <Link
                    to={{
                      pathname: "/car_details/" + item.productID,
                      productId: item.productID,
                      cat_type: item.type,
                    }}
                  >
                    <div
                      className={favourite_class.gridcontainer}
                      onClick={(e) => onDetailsPage(e, item)}
                    >
                      <div className={favourite_class.imageContainer}>
                        <img
                          src={
                            ConfigFile.ImageBaseUrl + item.uploadedImage[0].path
                          }
                          className={favourite_class.image}
                        />
                      </div>
                      <div className={favourite_class.textcontainer}>
                        <h1>{item.title}</h1>
                        <p>{item.desc}</p>
                      </div>
                      <div className={favourite_class.favourite_container}>
                      <FavoriteIcon
                        style={{
                          color: "red"
                        }}
                      />
                      </div>
                    </div>
                  </Link>
                </React.Fragment>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <img
                src={ConfigFile.LocalUrl+"fablist.png"}
                style={{width:350}}
                className={favourite_class.no_data_found}
              />
              <h3 className="py-4 text-center">No Data Found</h3>
            </div>
          )}
          <Footer />
        </Container>
      ) : (
        <Container>
          <Skeleton width={1150} height={80} style={{ marginBottom: "2rem" }} />

          <SkeletonTheme>
            <Skeleton
              width={1150}
              height={150}
              style={{ marginBottom: "0.5rem" }}
            />

            <Skeleton
              width={1150}
              height={150}
              style={{ marginBottom: "0.5rem" }}
            />

            <Skeleton
              width={1150}
              height={150}
              style={{ marginBottom: "0.5rem" }}
            />

            <Skeleton
              width={1150}
              height={150}
              style={{ marginBottom: "0.5rem" }}
            />
          </SkeletonTheme>
        </Container>
      )}
    </>
  );
};
export default FavouriteList;

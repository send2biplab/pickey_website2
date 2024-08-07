import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Footer from "../../shared/Footer";
import SearchNavigation from "../../shared/SearchNavigation";
import WebService from "../../service/WebService";
import { Tab, Tabs, AppBar } from "@material-ui/core";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import car_features_classes from "../components/CarFeatures.module.scss";
import feature_card_classes from "../../shared/FeaturesCard.module.scss";
import DtPicker from "react-calendar-datetime-picker";
import "react-loading-skeleton/dist/skeleton.css";
import DatePicker from "react-datepicker";
import { Accordion } from "react-bootstrap";
import questions_classes from "../../shared/FrequentlyAskedQuestions";
import VerifiedIcon from "@mui/icons-material/Verified";
import moment from "moment";
import FavoriteIcon from "@mui/icons-material/Favorite";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
} from "@react-google-maps/api";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import { ConfigFile } from "../../service/ConfigFile";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import { useHistory } from "react-router-dom";
import swal from "sweetalert";

export default function CarDetails(props) {
  const [pallData, setAllData] = useState(0);
  const pathname = window.location.pathname;
  const lastItem = pathname.substring(pathname.lastIndexOf("/") + 1);
  localStorage.setItem("productId", lastItem);
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);


  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: ConfigFile.googleMapsApiKey
  })

  const date123 = new Date();
  const defaultDateFormat = date123.toISOString();
  const getdateofBith1 = getuserProfile?.dateOfBirth || defaultDateFormat;

  const isAuthenticated = localStorage.getItem("Authorization");
  const bookingData = JSON.parse(
    window.sessionStorage.getItem("bookingDetails")
  );
  const defaultStartTime = bookingData?.selectedStartTime || false;
  const defaultEndTime = bookingData?.selectedEndTime || false;

  const [startDate, setStartDate] = useState(new Date(defaultStartTime));
  const [endDate, setEndDate] = useState(new Date(defaultEndTime));
  const enddate = moment(endDate).format("HH:mm").split(":");
  const newEdTime = enddate[0] + "." + enddate[1];
  const endnumber = moment(newEdTime, ["HH.mm"]).format("hh:mm a");
  const stdate = moment(startDate).format("HH:mm").split(":");
  const newStTime = stdate[0] + "." + stdate[1];
  const strtnumber = moment(newStTime, ["HH.mm"]).format("hh:mm a");

  const [value, setValue] = React.useState(0);
  const [state, setState] = useState(true);
  const [features, setFeatures] = useState([]);
  const [review, setReview] = useState([]);
  const [location, setLoaction] = useState({});
  const [indexx, setIndexs] = useState(0);
  const [days, setNumberOfDays] = useState(0);
  const [daysMs, setNumberOfDaysMs] = useState(0);
  const [selectCost, setCost] = useState(0);

  const {
  
    price_perday,
    perhour,
    picupLocation,
    insuranceAmount,
    deposit,
    petAllowance,
    cleaningAmount,
  } = pallData;
  const [blockDays, setBlockDays] = useState(0);
  const {
    service_name,
    endDate: oldEnddate,
    startdate: oldStartdate,
  } = JSON.parse(window.sessionStorage.getItem("bookingDetails"));

  const [detailsBill, setBillDetails] = useState({
    tripCost: 0,
    tax: 0,
    serviceFee: 0,
    securityDeposite: 0,
    totalPrice: 0,
    insurence: 0,
    youngDriverFee: 0,
    homeClening: 0,
    petFee: 0,
    totalDays: 0,
    noOfDaysBooking: 0,
    TotalBill: 0,
    perDayPrice: 0,
    newstartDate: oldStartdate,
    newendDate: oldEnddate,
    bookMilisec: 0,
    noOfHoursBooking: 0,
    noOfMinutesBooking: 0,
    bookMilliseconds: 0,
    startTime: strtnumber,
    endTime: endnumber,
  });
 

  const minDate = {
    year: moment().toDate().getFullYear(),
    month: moment().toDate().getMonth() + 1,
    day: moment().toDate().getDate(),
  };


  const history = useHistory();
  const [details, setDetails] = useState({
    currency: {
      _id: "",
      countrycode: "",
      currencyName: "",
      icon: "",
    },
  });

  const defaultValue = {
    from: oldStartdate,
    to: oldEnddate,
  };
  const defaultStart = defaultValue.from;
  const defaultEnd = defaultValue.to;
  const [date, setDate] = useState(defaultValue);
  const [uploadImage, setUploadImage] = useState([]);
  const [type, setType] = useState([]);
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const containerStyle = {
    width: "100%",
    height: 400,
  };
 
  useEffect(() => {
    async function fetchMyAPI() {
      try {
        setState(true);

        const localData = JSON.parse(
          window.sessionStorage.getItem("bookingDetails")
        );

        setType(localData);
        if (localData) {
          const { service_name: type } = localData;
          let requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: lastItem,
              type: type,
            }),
          };
          WebService.PostData("products/productDetails", requestOptions)
            .then((response) => response.json())
            .then((resJson) => {
          
              if (resJson.status === "success") {
                if (type === "car") {
                  setDetails(resJson.data[0]);
                  setUploadImage(resJson.data[0].uploadedImage);
                  setFeatures(resJson.features);
                  setReview(resJson.reviews);
                  let lacation = {
                    lat: resJson.data[0].location.coordinates[0],
                    lng: resJson.data[0].location.coordinates[1],
                  };
                  setLoaction(lacation);

                  console.log("999----------------",lacation)
                }
                if (type === "home") {
                  setDetails(resJson.data[0]);
                  setReview(resJson.reviews ? resJson.reviews : []);
                  setFeatures(resJson.features ? resJson.features : []);
                  setUploadImage(resJson.data[0].uploadedImage);
                  let lacation = {
                    lat: resJson.data[0].location.coordinates[0],
                    lng: resJson.data[0].location.coordinates[1],
                  };
                  setLoaction(lacation);
                }
                if (type === "EXP") {
                  setDetails(resJson.data[0]);
                  setReview(resJson.reviews ? resJson.reviews : []);
                 
                  setUploadImage(resJson.data[0].uploadedImage);
                  let lacation = {
                    lat: resJson.data[0]?.location?.coordinates[0],
                    lng: resJson.data[0]?.location?.coordinates[1],
                  };
                  setLoaction(lacation);
                }
                setState(false);
              }
            });
        }
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
    _load();
  }, []);
  const onBooking = () => {
    swal({
      title: "Login ",
      text: "Please Login Your Account!!!",
      icon: "info",
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        history.push({ pathname: "/LogIn" });
      }
    });
  };
  const handleTabs = (e, val) => {
    setValue(val);
  };
  const defaultProps = {
    center: {
      lat: 22.642,
      lng: 88.4312,
    },
    zoom: 11,
  };
  const getAge = (dateString) => {
    var today = new Date();
    var birthDate = new Date(dateString);
    var age = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };
  const changeSelect = (cose, index) => {
    setCost(cose);
    setIndexs(index);
  };

  const handleCalendarClose = () => {
    const newStartDate = date.from;
    const newEndDate = date.to;
    const stdate = moment(startDate).format("HH:mm").split(":");
    const newStTime = stdate[0] + "." + stdate[1];
    const strtnumber = moment(newStTime, ["HH.mm"]).format("hh:mm a");
    console.log("strtnumberhhh", strtnumber);
    const enddate = moment(endDate).format("HH:mm").split(":");
    const newEdTime = enddate[0] + "." + enddate[1];
    const endnumber = moment(newEdTime, ["HH.mm"]).format("hh:mm a");
    const newDifferenrStart =
      newStartDate.year +
      "-" +
      newStartDate.month +
      "-" +
      newStartDate.day +
      " " +
      stdate[0] +
      ":" +
      stdate[1];
    console.log("newDifferenrStart", newDifferenrStart);

    const modifyStartDate = moment(newDifferenrStart).format();
    const newDifferenrEnd =
      newEndDate.year +
      "-" +
      newEndDate.month +
      "-" +
      newEndDate.day +
      " " +
      enddate[0] +
      ":" +
      enddate[1];
    const modifyEndDate = moment(newDifferenrEnd).format();
    const newUpdatedDate = {
      from: {
        year: newStartDate.year,
        month: newStartDate.month,
        day: newStartDate.day,
        hour: stdate[0],
        minute: stdate[1],
      },
      to: {
        year: newEndDate.year,
        month: newEndDate.month,
        day: newEndDate.day,
        hour: enddate[0],
        minute: enddate[1],
      },
    };
    const BookingData = {
      date: newUpdatedDate,
      start_time: strtnumber,
      end_time: endnumber,
    };
    console.log("BookingData", JSON.stringify(BookingData));
    window.sessionStorage.setItem(
      "SetBookingData",
      JSON.stringify(BookingData)
    );
    setDate(newUpdatedDate);
    const date1 = new Date(modifyStartDate);
    const date2 = new Date(modifyEndDate);
    const startDate1 = moment(date1.getTime());
    const timeEnd1 = moment(date2.getTime());
    const diff = timeEnd1.diff(startDate1);
    const diffDuration = moment.duration(diff);
    var ordercost = 0;
   
    if (service_name === "EXP") {
      const ordercosttime =
        diffDuration.hours() + (diffDuration.minutes() !== 0 ? 1 : 0);
      var dayyy = diffDuration.days() * 24;
      ordercost = (dayyy + ordercosttime) * perhour;
   
      const instt = insuranceAmount ? insuranceAmount : 0;
      const cleaning = cleaningAmount ? cleaningAmount : 0;
      const cpettt = petAllowance ? petAllowance : 0;
      const deposittt = ordercost * 2;
  
      const totalBill = ordercost + instt + deposittt + cleaning + cpettt;
    
      setBillDetails({
        ...detailsBill,
        tripCost: ordercost,
        insurence: insuranceAmount,
        securityDeposite: deposittt,
        tax: (ordercost * 18) / 100,
        serviceFee: (ordercost * 20) / 100,
        TotalBill: totalBill,
        perDayPrice: perhour,
        newstartDate: newDifferenrStart,
        newendDate: newDifferenrEnd,
        noOfDaysBooking: diffDuration.days(),
        noOfHoursBooking: diffDuration.hours(),
        noOfMinutesBooking: diffDuration.minutes(),
        bookMilliseconds: diffDuration.asMilliseconds(),
        homeClening: cleaning,
        petFee: cpettt,
        startTime: strtnumber,
        endTime: endnumber,
      });
    } else {
      const ordercosttime =
        diffDuration.hours() !== 0 || diffDuration.minutes() !== 0 ? 1 : 0;
   
      ordercost = (diffDuration.days() + ordercosttime) * price_perday;
      let youngDriverCost = 0;

      if (getAge(getdateofBith1) < 18 || getAge(getdateofBith1) <= 25) {
        youngDriverCost = (ordercost / 100) * 10;
      } else {
        youngDriverCost = 0;
      }
      const instt = insuranceAmount ? insuranceAmount : 0;
      const cleaning = cleaningAmount ? cleaningAmount : 0;
      const cpettt = petAllowance ? petAllowance : 0;
      const deposittt = ordercost * 2;
      changeSelect(picupLocation ? picupLocation[0].cost : 0, 0);
      const totalBill =
        ordercost +
        instt +
        deposittt +
        cleaning +
        cpettt +
        // Number(selectCost) +
        youngDriverCost +
        (ordercost * 18) / 100 +
        (ordercost * 20) / 100;
    
      setBillDetails({
        ...detailsBill,
        tripCost: ordercost,
        insurence: insuranceAmount,
        securityDeposite: deposittt,
        youngDriverFee: youngDriverCost,
        tax: (ordercost * 18) / 100,
        serviceFee: (ordercost * 20) / 100,
        TotalBill: totalBill,
        perDayPrice: price_perday,
        newstartDate: newDifferenrStart,
        newendDate: newDifferenrEnd,
        noOfDaysBooking: diffDuration.days(),
        noOfHoursBooking: diffDuration.hours(),
        noOfMinutesBooking: diffDuration.minutes(),
        bookMilliseconds: diffDuration.asMilliseconds(),
        homeClening: cleaning,
        petFee: cpettt,
        startTime: strtnumber,
        endTime: endnumber,
      });
    }

    setNumberOfDaysMs(diffDuration);

    setNumberOfDays(diffDuration);
  };
  const filterPassedTime = (time) => {
    const currentDate = new Date();
    const selectedDate = new Date(time);
    const { year, month, day } = detailsBill.newstartDate;
    const compareCurrentDate = moment(currentDate).format("YYYY-MM-DD");
    const selectedstartDate = moment(year + "-" + month + "-" + day).format(
      "YYYY-MM-DD"
    );

    if (compareCurrentDate === selectedstartDate) {
      return currentDate.getTime() < selectedDate.getTime();
    } else {
      return currentDate.getTime();
    }
  };
  const BookingData = {
    date: date,
    start_time: strtnumber,
    end_time: endnumber,
  };

  const storeDate = async () => {
    window.sessionStorage.setItem(
      "SetBookingData",
      JSON.stringify(BookingData)
    );
  };
  const [checkId, setCheckId] = useState("");
  const [status, setStatus] = useState(false);
  const userId = localStorage.getItem("useid");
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
          productId: lastItem,
        }),
      };

      const favResponse = await WebService.PostData(
        "users/favoritecheck",
        requestData
      );
      const getfavResponse = await favResponse.json();
      console.log("getfavResponse", getfavResponse);
      if (getfavResponse.status) {
        setStatus(getfavResponse.status);
        setCheckId(getfavResponse.data._id);
      }
    } catch (e) {
      console.log(e);
    }
  };
  const onFavoriteCheck = async (e) => {
    console.log("onFavoriteCheck");
    try {
      e.preventDefault();
      if (status == false) {
        const requestOptions = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: isAuthenticated,
          },
          body: JSON.stringify({
            userId: userId,
            productId: lastItem,
          }),
        };
        const checkFav = await WebService.PostData(
          "users/addfavorite",
          requestOptions
        );
        const getcheckFav = await checkFav.json();
        if (getcheckFav.status === "success") {
          _load();
        }
      }
      if (status == true) {
        const requestOptions = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: isAuthenticated,
          },
          body: JSON.stringify({
            id: checkId,
          }),
        };
        WebService.PostData("users/removefavorite", requestOptions)
          .then((response) => response.json())
          .then((resJson) => {
            console.log("removefavorite", resJson);
            if (resJson.status === "success") {
              setStatus(false);
              _load();
            }
          });
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <>
      {state ? (
        <Container>
          <SkeletonTheme>
            <Skeleton
              width={1100}
              height={400}
              style={{ marginBottom: "1rem" }}
            />

            <section className="d-inline-flex ">
              <Skeleton width={400} height={60} />
            </section>

            <section className="d-inline-flex ">
              <Skeleton width={150} height={100} style={{ margin: "1rem" }} />

              <Skeleton width={150} height={100} style={{ margin: "1rem" }} />

              <Skeleton width={150} height={100} style={{ margin: "1rem" }} />

              <Skeleton width={150} height={100} style={{ margin: "1rem" }} />
            </section>
          </SkeletonTheme>
        </Container>
      ) : (
        <Container>
          <section className="white_bg">
            <SearchNavigation profileData={getuserProfile} />
            <div>
              <Slider {...settings}>
                {uploadImage?.map((item, index) => (
                  <div key={index}>
                    <img
                      src={ConfigFile.BaseUrl + item?.path}
                      // Changes
                      className={car_features_classes.cardeatils_slider_img}
                      alt="search cars "
                    />
                  </div>
                ))}
              </Slider>
            </div>
            <div class={car_features_classes.container_align}>
              <div className={car_features_classes.cardetails_header}>
                <h1>{details.title}</h1>
                <div style={{ textAlign: "right", width: "100%" }}>
                  <div className={car_features_classes.priceTag}>
                    {details.cat_type === "EXP" ? (
                      <h4
                        style={{
                          width: "100%",
                          fontWeight: "bold",
                          fontSize: "22px",
                          fontFamily: "sans-serif",
                        }}
                      >
                        {details?.currency?.icon}
                        {details?.perhour}/Hour
                      </h4>
                    ) : (
                      <h4
                        style={{
                          width: "100%",
                          marginTop: 10,
                          fontWeight: "bold",
                          fontSize: "25px",
                          fontFamily: "sans-serif",
                        }}
                      >
                        {details?.currency?.icon}
                        {details?.price_perday}/Day
                      </h4>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div class={car_features_classes.tab_grid_view}>
              <div class={car_features_classes.tab_grid_content}>
                <Tabs value={value} onChange={handleTabs}>
                  {/* Changes */}
                  <Tab label="Description" />
                  <Tab label="Features" />
                  <Tab label="Reviews" />
                  <Tab label="Location" />
                </Tabs>

                <TabPanel value={value} index={0}>
                  <Box
                    sx={{
                      minHeight: 324,
                      paddingTop: "1rem",
                      paddingBottom: "1rem",
                    }}
                  >
                    <section
                      className={car_features_classes.car_features_container}
                      id="car_features"
                    >
                      {/* <SpaceBetween> */}
                      <div>
                        <p
                          style={{
                            width: "100%",
                            fontFamily: "Lato",
                            marginTop: 10,
                            // marginLeft: 8,
                            fontStyle: "normal",
                            fontSize: "15px",
                            color: "gray",
                          }}
                        >
                          {details.desc}
                        </p>
                      </div>
                      <div className={car_features_classes.separator_view}>
                        <div className="d-flex align-items-center titleback">
                          <h5
                            class="pt-2 pl-4"
                            style={{
                              fontSize: "15px",
                              fontWeight: "600",
                              paddingLeft: "10px",
                            }}
                          >
                            Details
                          </h5>
                        </div>
                        {type.service_name === "car" ? (
                          <div>
                            <div
                              className={
                                car_features_classes.description_container
                              }
                            >
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Title</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.title}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Make</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.brandName[0]}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Model</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.product_model}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Car type</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.catName}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Car Number</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.carNumber}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Counted Car seat</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.seater}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Transmission</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.transmission}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Odometer</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.odometer}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Offered miles</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.offer}
                                </h6>
                              </div>

                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Pet Charge</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.currency?.icon}
                                  {details.petAmount}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Key Features</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.desc}
                                </h6>
                              </div>
                            </div>
                            <div className="align-items-start ">
                              <div className=" align-items-start titleback">
                              <h5 
                                class="pt-2 pl-4"
                                style={{
                                  fontFamily: "sans-serif",
                                  fontWeight: "600",
                                  fontSize: "15px",
                                  padding: "10px"
                                }}
                              >
                                 Rules
                              </h5>
                              </div>
                              <p
                                className="fst-normal m-2"
                                style={{
                                  fontSize: "14px",
                                  fontFamily: "sans-serif",
                                  color: "gray",
                                }}
                              >
                                {" "}
                                Violation fee will be added to your statement
                              </p>
                            </div>
                            <div
                              className={car_features_classes.host_container}
                            >
                                
                              <h5
                                class="pt-2 pl-4"
                                style={{
                                  fontFamily: "sans-serif",
                                  fontWeight: "600",
                                  fontSize: "15px",
                                }}
                              >
                                Hosted By
                              </h5>
                          
                              <div
                                className={car_features_classes.review_section}
                              >
                                {details.hostdata.hostProfile?
                                
                                <img
                                  src={
                                    ConfigFile.BaseUrl +
                                    details.hostdata.hostProfile?.path
                                  }
                                  alt="host"
                                />:
                                  <img
                                  src={"https://webservice.pickeyapp.com/uploads/noimage.png"}
                                 
                                  alt="host"
                                />
                              }
                              


                                <div className="align-self-center">
                                  <h4
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "600",
                                    }}
                                  >
                                    {details.hostdata.hostfirstname}{" "}
                                    {details.hostdata.hostlastname}
                                  </h4>
                                  <div className="d-flex">
                                    <VerifiedIcon style={{ fill: "#2196f3" }} />
                                    <p
                                      style={{
                                        fontSize: "15px",
                                        paddingLeft: "4px",
                                        margin: "0px",
                                      }}
                                    >
                                      All-Star Host
                                    </p>
                                  </div>

                                  <p
                                    style={{
                                      fontSize: "15px",
                                      paddingLeft: "4px",
                                      margin: "0px",
                                      color: "gray",
                                    }}
                                  >
                                    Joined{" "}
                                    {moment(
                                      details.hostdata.hostJoining != null
                                        ? details.hostdata.hostJoining
                                        : {}
                                    ).format("MMMM DD YYYY")}
                                  </p>
                                </div>
                              </div>
                            </div>
                            {/* <div className="align-items-start">
                              <h5 class="pt-2 pl-4">Ratings & Reviews</h5>
                               <h5 class="m-0">4.89(198 ratings)</h5>
                               <h5 class="pt-2 pl-4" style={{fontSize:'15px',color:"gray"}}>Reviews</h5>   
                               <div className={car_features_classes.review_section}>
                                      <img src={ConfigFile.LocalUrl + "host_png.png"} alt="" />
                                      <div className="align-self-center">
                                        <p>Vehicle will be delivered in-person to curbside
                                     of your selected flight for arrivals and</p>
                                      </div>
                                </div>   
                            </div> */}
                            {/* <div className="align-items-start">
                              <h5 class="pt-2 pl-4">Parking Details</h5>
                              <p className="fst-normal m-0">
                                {" "}
                                Vehicle will be delivered in-person to curbside
                                of your selected flight for arrivals and
                                departures. In the event we can’t deliver
                                curbside, self check-in will be utilized,
                                vehicle will be parked in airport parking
                                nearest your terminal. Further details will be
                                provided closer to your reservation date.
                              </p>
                            </div> */}
                          </div>
                        ) : null}
                        {type.service_name === "home" ? (
                          <div className="">
                            <div
                              className={
                                car_features_classes.description_container
                              }
                            >
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Home Title</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.title}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Home Type</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.cat_type}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Place Type</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.place_type}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>No.of Beds</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.no_beds}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>No. of Guests</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.no_guset}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>No.of Swimming Pool</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.noofSwimmingPool}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Place Type</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.place_type}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Bathroom Type</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.bathroom_type}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>No.of Bathrooms</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.totalno_bathrooms}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Is there Pet Fee?</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.petFee}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Key Features</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.desc}
                                </h6>
                              </div>
                            </div>
                            <div className=" align-items-start">
                              <h5
                                class="pt-2 pl-4"
                                style={{
                                  fontSize: "15px",
                                  fontWeight: "600",
                                  paddingLeft: "10px",
                                }}
                              >
                                Rules
                              </h5>
                              <p className="fst-normal m-2">
                                {" "}
                                Violation fee will be added to your statement
                              </p>
                            </div>
                            <div
                              className={car_features_classes.host_container}
                            >
                              <h5
                                class="pt-2 pl-4"
                                style={{
                                  fontSize: "15px",
                                  fontWeight: "600",
                                  paddingLeft: "10px",
                                }}
                              >
                                Hosted By
                              </h5>
                              <div
                                className={car_features_classes.review_section}
                              >
                                {details.hostdata.hostProfile?
                                
                                <img
                                  src={
                                    ConfigFile.BaseUrl +
                                    details.hostdata.hostProfile?.path
                                  }
                                  alt="host"
                                />:
                                  <img
                                  src={"https://webservice.pickeyapp.com/uploads/noimage.png"}
                                 
                                  alt="host"
                                />
                              }
                                <div className="align-self-center">
                                  <h4>
                                    {details.hostdata.hostfirstname}{" "}
                                    {details.hostdata.hostlastname}
                                  </h4>
                                  <div className="d-flex">
                                    <VerifiedIcon />
                                    <p class="m-0 fts-normal">All-Star Host</p>
                                  </div>

                                  <p class="m-0 fts-normal">
                                    Join{" "}
                                    {moment(
                                      details.hostdata.hostJoining != null
                                        ? details.hostdata.hostJoining
                                        : {}
                                    ).format("MMMM DD YYYY")}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : null}
                        {type.service_name === "EXP" ? (
                          <div className="">
                            <div
                              className={
                                car_features_classes.description_container
                              }
                            >
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6> Title</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.title}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Experience Type</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.cat_type}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Name</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.name}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Age</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.age}
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Work Experience</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.workExp} years
                                </h6>
                              </div>
                              <div
                                className={car_features_classes.description_row}
                              >
                                <h6>Description</h6>
                                <h6 className={car_features_classes.details}>
                                  {details.desc}
                                </h6>
                              </div>
                            </div>
                            <div className=" align-items-start">
                              <h5
                                class="pt-2 pl-4"
                                style={{
                                  fontSize: "15px",
                                  fontWeight: "600",
                                  paddingLeft: "10px",
                                }}
                              >
                                Rules
                              </h5>
                              <p className="fst-normal m-2">
                                {" "}
                                Violation fee will be added to your statement
                              </p>
                            </div>
                          </div>
                        ) : null}
                      </div>

                      {/* </SpaceBetween> */}
                    </section>
                  </Box>
                </TabPanel>
                <TabPanel value={value} index={1}>
                  <Box
                    sx={{
                      minHeight: 324,
                      paddingTop: "1rem",
                      paddingBottom: "1rem",
                    }}
                  >
                    {" "}
                    {features.length === 0 ||
                    features === undefined ||
                    features === null ? (
                      <div style={{ padding: 10 }}>
                        <h5 style={{ fontFamily: "Lato", paddingLeft: "1rem" }}>
                          No features found
                        </h5>
                      </div>
                    ) : (
                      <section
                        className={car_features_classes.car_fetures_grid}
                      >
                        <div style={{ display: "contents" }}>
                          {features.map((item, index) => (
                            <div
                              key={index}
                              className={feature_card_classes.feature_card}
                            >
                              <div>
                                <img
                                  src={ConfigFile.BaseUrl + item?.icon?.path}
                                  alt=""
                                />
                              </div>
                              <div>
                                <span>{item.name}</span>{" "}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </Box>
                </TabPanel>
                <TabPanel value={value} index={2}>
                  <Box
                    sx={{
                      minHeight: 324,
                      paddingTop: "1rem",
                      paddingBottom: "1rem",
                    }}
                  >
                    {review.length === 0 ? (
                      <div className={feature_card_classes.blank_review}>
                        <img
                          src={ConfigFile.LocalUrl + "no_review.png"}
                          alt="no_review"
                        />
                        <h5
                          style={{
                            fontFamily: "sans-serif",
                            paddingLeft: "1rem",
                            fontSize: "20px",
                            color: "gray",
                            textAlign: "center",
                          }}
                        >
                          No review found
                        </h5>
                      </div>
                    ) : (
                      <div className="">
                        <div className="align-items-start">
                          <h5 class="pt-2 pl-4">Ratings & Reviews</h5>
                          <h5 class="m-0">4.89(198 ratings)</h5>
                          <h5
                            class="pt-2 pl-4"
                            style={{ fontSize: "15px", color: "gray" }}
                          >
                            Reviews
                          </h5>
                        </div>
                        {review.map((item, key) => (
                          <div style={{ flexdirection: "row" }} key={key}>
                            <div
                              style={{
                                display: "flex",
                                flexdirection: "row",
                                // flex: 0.3,
                                borderBottom: "1px solid",
                                borderBottomColor: "#dbdbdb",
                                alignItems: "center",
                              }}
                            >
                              <img
                                src={ConfigFile.BaseUrl + item.profilePic?.path}
                                // src={item.user_img}
                                style={{
                                  height: 40,
                                  width: 40,
                                  borderRadius: 50,
                                  margin: 5,
                                }}
                                alt=""
                              />
                              <div>
                                <Box
                                  sx={{
                                    "& > legend": { mt: 2 },
                                  }}
                                >
                                  <Rating
                                    name="simple-controlled"
                                    value={item.rating}
                                  />
                                </Box>
                                <h4 style={{ fontSize: 14 }}>
                                  {item.Userfirstname} {item.Userlastname}
                                </h4>
                                <h4 style={{ fontSize: 14 }}>{item.review}</h4>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Box>
                </TabPanel>
                <TabPanel value={value} index={3}>
                  {props.location.cat_type === "car" ? (
                    <div>
                      <h3
                        style={{
                          fontSize: 18,
                          // marginLeft: 40,
                          borderBottom: "1px solid",
                          display: "inline",
                        }}
                      >
                        Pickup Location
                      </h3>
                    </div>
                  ) : null}
                  {props.location.cat_type === "car" ? (
                    <div>
                      <div
                        style={{
                          border: "2px solid rgba(0, 0, 0, 0.05)",
                          paddingLeft: 10,
                          paddingRight: 10,
                          marginBottom: 10,
                          // marginLeft: 40,
                          height: 70,
                          // cursor: "pointer",
                        }}
                      >
                        <h3 style={{ fontSize: 18, marginTop: 10 }}>
                          {details.city} {details.zip}
                        </h3>
                      </div>
                    </div>
                  ) : null}
                  {props.location.cat_type === "EXP" ? (
                    <div>
                      <h3
                        style={{
                          fontSize: 18,
                          marginLeft: 15,
                          borderBottom: "1px solid",
                          display: "inline",
                        }}
                      >
                        Service Location
                      </h3>
                    </div>
                  ) : null}
                  {props.location.cat_type === "EXP" ? (
                    <div>
                      <div
                        style={{
                          border: "2px solid rgba(0, 0, 0, 0.05)",
                          paddingLeft: 10,
                          paddingRight: 10,
                          marginBottom: 10,
                          height: 70,
                          cursor: "pointer",
                        }}
                      >
                        <h3 style={{ fontSize: 18, marginTop: 10 }}>
                          {details.city} {details.zip}
                        </h3>
                        <br></br>
                      </div>
                    </div>
                  ) : null}
                  <div>
                    {Object.keys(location).length === undefined ||
                    Object.keys(location).length === 0 ||
                    Object.keys(location).length === null ? (
                      <div style={{ padding: 10 }}>
                        <h5 style={{ fontFamily: "Lato", paddingLeft: "3rem" }}>
                          No location found
                        </h5>
                      </div>
                    ) : (
                      <div
                        style={{
                          // marginLeft: 40,
                          // marginRight: 10,
                          marginBottom: 40,
                        }}
                      >

                        
                        <GoogleMap
                        mapContainerStyle={containerStyle}
                        zoom={10}
                        center={location}
                        >
                        <Marker
                          position={location}
                          icon={{
                            url: ConfigFile.LocalUrl + "favicon.png",
                            scale: 0.5,
                          }}
                        />
                      </GoogleMap>
                      
                      
                    
                      
                      </div>
                    )}
                  </div>
                </TabPanel>
              </div>
              <div className={car_features_classes.card_view}>
                <div className={car_features_classes.date_view}>
                  <label htmlFor="trip_start" className="pt-2 pb-2">
                    {" "}
                    Select Date{" "}
                  </label>
                  <DtPicker
                    initValue={defaultValue}
                    type="range"
                    fromLabel="Start"
                    toLabel="End"
                    minDate={minDate}
                    disabledDates={blockDays}
                    autoClose={false}
                    onChange={setDate}
                    onCalenderHide={handleCalendarClose}
                  />
                </div>
                <div className={car_features_classes.time_field_view}>
                  <div>
                    <label htmlFor="trip_start" className="pt-2 pb-2">
                      {" "}
                      Start time
                    </label>
                    <DatePicker
                      selected={startDate}
                      onChange={(date) => setStartDate(date)}
                      placeholderText="Click to select a Start date"
                      showTimeSelect
                      filterTime={filterPassedTime}
                      showTimeSelectOnly
                      timeIntervals={30}
                      timeCaption="Start Time"
                      dateFormat="h:mm aa"
                      onCalendarClose={handleCalendarClose}
                    />
                  </div>
                  <div>
                    <label htmlFor="trip_start" className="pt-2 pb-2">
                      {" "}
                      End time{" "}
                    </label>
                    <DatePicker
                      selected={endDate}
                      onChange={(date) => setEndDate(date)}
                      placeholderText="Click to select a End date"
                      showTimeSelect
                      showTimeSelectOnly
                      timeIntervals={30}
                      timeCaption="End Time"
                      dateFormat="h:mm aa"
                      onCalendarClose={handleCalendarClose}
                    />
                  </div>
                </div>
                <div className={car_features_classes.date_view}>
                  <label htmlFor="trip_start" className="pt-2 pb-2">
                    {" "}
                    Location
                  </label>
                  <Accordion className={questions_classes.accordian_container}>
                    {service_name === "car" ? (
                      <Accordion.Item
                        className={questions_classes.accordian_items}
                      >
                        <Accordion.Header>Service location</Accordion.Header>

                        <Accordion.Body>
                          {details.city} {details.zip}
                          <br></br>
                          {/* {data.cost == 0 ? (
                              data.pickuptype
                            ) : (
                              <div>Pickup Cost:{data.cost}</div>
                            )} */}
                        </Accordion.Body>
                      </Accordion.Item>
                    ) : null}
                    {service_name === "home" ? (
                      <Accordion.Item
                        className={questions_classes.accordian_items}
                      >
                        <Accordion.Header>Home location</Accordion.Header>

                        <Accordion.Body>
                          {details.city} {details.zip}
                          <br></br>
                          {/* {data.cost == 0 ? (
                              data.pickuptype
                            ) : (
                              <div>Pickup Cost:{data.cost}</div>
                            )} */}
                        </Accordion.Body>
                      </Accordion.Item>
                    ) : null}
                    {service_name === "EXP" ? (
                      <Accordion.Item
                        className={questions_classes.accordian_items}
                      >
                        <Accordion.Header>Service location</Accordion.Header>

                        <Accordion.Body>
                          {details.city} {details.zip}
                          <br></br>
                          {/* {data.cost == 0 ? (
                              data.pickuptype
                            ) : (
                              <div>Pickup Cost:{data.cost}</div>
                            )} */}
                        </Accordion.Body>
                      </Accordion.Item>
                    ) : null}
                  </Accordion>
                </div>
                <div className={car_features_classes.note_box}>
                  <h5 style={{ fontFamily: "sans-serif", fontSize: "14px" }}>
                    {" "}
                    Notes:
                  </h5>
                  <p>
                    Security deposite will refund.
                    <br />
                    *Terms and condition apply
                  </p>
                </div>
                <div className={car_features_classes.separator_view}>
                  <p
                    style={{
                      marginLeft: "0px",
                      fontStyle: "normal",
                      fontWeight: "600",
                      fontFamily: "sans-serif",
                    }}
                  >
                    Insurance & Protection
                  </p>
                  <div>
                    <p
                      style={{
                        fontFamily: "sans-serif",
                        color: "gray",
                        marginTop: "0px",
                        marginLeft: "0px",
                        fontStyle: "normal",
                      }}
                    >
                      Insurance via Travelers
                    </p>
                  </div>
                </div>
                {isAuthenticated ? (
                  <Link
                    to={{
                      pathname: "/booking_page",
                      id: props.location.productId,
                      type: props.location.cat_type,
                    }}
                  >
                    <button
                      type="button"
                      // Change
                      className={car_features_classes.cardeatils_button}
                      style={{
                        background: "yellow",
                        marginLeft: "1rem",
                        padding: "0.5rem",
                        borderRadius: "5px",
                        width: "95%",
                        fontWeight: "600",
                        fontFamily: "sans-serif",
                      }}
                      onClick={() => storeDate()}
                    >
                      Continue
                    </button>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={car_features_classes.cardeatils_button}
                    onClick={() => onBooking()}
                    style={{
                      background: "yellow",
                      marginLeft: "1rem",
                      padding: "0.5rem",
                      borderRadius: "5px",
                      width: "95%",
                      fontWeight: "600",
                      fontFamily: "sans-serif",
                    }}
                  >
                    Continue
                  </button>
                )}
                <div className={car_features_classes.separator_view}></div>
                {isAuthenticated ? (
                  <button
                    className={car_features_classes.favourite_box}
                    onClick={(e) => onFavoriteCheck(e)}
                  >
                    <div style={{ margin: "auto", display: "flex" }}>
                      <FavoriteIcon
                        style={{
                          color: status === true ? "red" : "black",
                        }}
                      />
                      <h6 style={{ fontStyle: "normal" }}>Add to favourites</h6>
                    </div>
                  </button>
                ) : null}
              </div>
              {type.service_name === "EXP" ? null : (
                <div className={car_features_classes.host_responsive_container}>
                  <h5
                    class="pt-2 pl-4"
                    style={{
                      fontFamily: "sans-serif",
                      fontWeight: "600",
                      fontSize: "15px",
                    }}
                  >
                    Hosted By
                  </h5>
                  <div className={car_features_classes.review_section}>
                  {details.hostdata.hostProfile?
                                
                                <img
                                  src={
                                    ConfigFile.BaseUrl +
                                    details.hostdata.hostProfile?.path
                                  }
                                  alt="host"
                                />:
                                  <img
                                  src={"https://webservice.pickeyapp.com/uploads/noimage.png"}
                                 
                                  alt="host"
                                />
                              }
                    <div className="align-self-center">
                      <h4 style={{ fontSize: "20px", fontWeight: "600" }}>
                        {details.hostdata.hostfirstname}{" "}
                        {details.hostdata.hostlastname}
                      </h4>
                      <div className="d-flex">
                        <VerifiedIcon style={{ fill: "#2196f3" }} />
                        <p
                          style={{
                            fontSize: "15px",
                            paddingLeft: "4px",
                            margin: "0px",
                          }}
                        >
                          All-Star Host
                        </p>
                      </div>

                      <p
                        style={{
                          fontSize: "15px",
                          paddingLeft: "4px",
                          margin: "0px",
                          color: "gray",
                        }}
                      >
                        Joined{" "}
                        {moment(
                          details.hostdata.hostJoining != null
                            ? details.hostdata.hostJoining
                            : {}
                        ).format("MMMM DD YYYY")}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className={car_features_classes.footer_fixbtn}>
              <div style={{ width: "50%", textAlign: "center" }}>
                {details.cat_type === "EXP" ? (
                  <h4 style={{ width: "100%", marginTop: 10, marginLeft: 10 }}>
                    {details.currency?.icon}
                    {details.perhour}/Hour
                  </h4>
                ) : (
                  <h4 style={{ width: "100%", marginTop: 10, marginLeft: 10 }}>
                    {details.currency?.icon}
                    {details.price_perday}/Day
                  </h4>
                )}
              </div>
              {isAuthenticated ? (
                <Link
                  to={{
                    pathname: "/booking_page",
                    id: props.location.productId,
                    type: props.location.cat_type,
                  }}
                >
                  <button
                    className={car_features_classes.feedback}
                    onClick={() => storeDate()}
                  >
                    Continue
                  </button>
                </Link>
              ) : (
                <button
                  className={car_features_classes.feedback}
                  onClick={() => onBooking()}
                >
                  Continue
                </button>
              )}
            </div>
            <div className={car_features_classes.cardata_footer}>
              <Footer />
            </div>
          </section>
        </Container>
      )}
    </>
  );
}

function TabPanel(props) {
  const { children, value, index } = props;
  return <div>{value === index && <h1>{children}</h1>}</div>;
}

import React, { useEffect, useState, useContext, useRef } from "react";
import WebService from "../service/WebService";
import { ConfigFile } from "../service/ConfigFile";
import SearchNavigation from "../shared/SearchNavigation";
import Footer from "./Footer";
import booking_page_classes from "./BookingPage.module.scss";
import { Container } from "react-bootstrap";
import SpaceBetween from "./SpaceBetween";
import SmallHeading from "./SmallHeading";
import LeftHeading from "./LeftHeading";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import { Link } from "react-router-dom";
import moment from "moment";
import DtPicker from "react-calendar-datetime-picker";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "./range_datepicker.css";
import ErrorIcon from "@mui/icons-material/Error";
import { useHistory } from "react-router-dom";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import DatePicker from 'react-datepicker';

import {setMinutes, setHours} from "date-fns";
// import 'react-datepicker/dist/react-datepicker.css';
// import 'bootstrap/dist/css/bootstrap.min.css';


import { getDurationTime } from "../service/MainFunction";

export default function BookingPage(props) {
  const pathname = window.location.pathname;
  const productId = localStorage.getItem("productId");
  const [productData, setProductData] = useState([]);
  console.log('productData',productData)
  const [status, setStatus] = useState(false);
  const [days, setNumberOfDays] = useState(0);
  const [indexx, setIndexs] = useState(0);
  const [selectCost, setCost] = useState(0);
  const [perDayPrice, setPerDayPrice] = useState(0);
  const [daysValue, setDaysValue] = useState(0);

  const [details, setDetails] = useState({
    tripCost: 0,
    tax: 0,
    serviceFee: 0,
    securityDeposite: 0,
    totalPrice: 0,
    insurence: 100,
    youngDriverFee: 100,
    homeClening: 100,
    petFee: 100,
    totalDays: 0,
  });

  const history = useHistory();

  let currency = localStorage.getItem("profileData");
  let geticon = JSON.parse(currency);
  let serviceType = localStorage.getItem("bookingDetails");
  let getserviceData = JSON.parse(serviceType);
  const token = localStorage.getItem("Authorization");
  let userId = localStorage.getItem("useid");
  let detailsPageData = localStorage.getItem("bookingDetails");
  let getdetailsPageData = JSON.parse(detailsPageData);
  console.log("getdetailsPageData", getdetailsPageData);
  const isAuthenticated = localStorage.getItem("isAuthenticated");
  const defaultValue = {
    from: getdetailsPageData.bookingDetails.trip.from,
    to: getdetailsPageData.bookingDetails.trip.to,
  };

  const [date, setDate] = useState(defaultValue);
  console.log("date", date);

  // const totalPayment =
  //   productData.price_perday * days +
  //   productData.price_perday * days * 2 +
  //   (productData.price_perday * days * 18) / 100 +
  //   (productData.price_perday * days * 20) / 100;

  const totalHostPay =
    (productData.price_perday * days * 95) / 100 +
    details.insurence +
    parseInt(selectCost) +
    details.youngDriverFee;
  const totalHomeHostPay =
    (productData.price_perday * days * 95) / 100 +
    details.insurence +
    parseInt(selectCost);
    
  const totalExpHostPay = parseInt((days * perDayPrice * 95) / 100);
  // (parseInt(daysValue * 24 + hourValue) * perDayPrice * 95) / 100;
  const adminCommission =
    (productData.price_perday * days * 18) / 100 +
    (productData.price_perday * days * 20) / 100 +
    (productData.price_perday * days * 5) / 100;

  const adminHomeCommission =
    (productData.price_perday * days * 95) / 100 +
    details.homeClening +
    details.petFee;

  const adminExpCommission =
    parseInt((days * perDayPrice * 18) / 100) +
    parseInt((days * perDayPrice * 20) / 100) +
    parseInt((days * perDayPrice * 5) / 100);
  const carOrderAmount =
         Number(
         Number(perDayPrice * days) +
         Number((perDayPrice * days * 18) / 100) +
         Number((perDayPrice * days * 20) / 100) +
         Number(details.insurence) +
         Number(selectCost) +
         Number(details.youngDriverFee) +
         Number(perDayPrice * days * 2)
    );
  const homeOrderAmount = parseInt(
    Number(
      Number(perDayPrice * days) +
        Number((perDayPrice * days * 18) / 100) +
        Number(details.insurence) +
        Number(details.homeClening) +
        Number((perDayPrice * days * 20) / 100) +
        Number(details.petFee) +
        Number(perDayPrice * days * 2)
    )
  );
  const expOrderAmount =
    Number(
      Number(perDayPrice * days) +
        Number((perDayPrice * days * 18) / 100) +
        Number((perDayPrice * days * 20) / 100) +
        Number(perDayPrice * days * 2)
    );
  const homedata = {
    orderDetails: {
      totalCost:
        Number(
          Number(perDayPrice * days) +
            Number((perDayPrice * days * 18) / 100) +
            Number(details.insurence) +
            Number(details.homeClening) +
            Number((perDayPrice * days * 20) / 100) +
            Number(details.petFee) +
            Number(perDayPrice * days * 2)
        ),
      deposit: productData.price_perday * days * 2,
      daysBookingPrice: productData.price_perday * days,
      noOfDaysBooking: days,
      perDayPrice: productData.price_perday,
      startDate: date.from,
      endDate: date.to,
    },
  };
  const orderHomeData = [];
  orderHomeData.push(homedata);
  let adminHomeData = {
    adminPayment: {
      Tax: (productData.price_perday * days * 18) / 100,
      serviceFee: (productData.price_perday * days * 20) / 100,
      adminPay: (productData.price_perday * days * 5) / 100,
    },
  };
  orderHomeData.push(adminHomeData);
  let hostHomeData = {
    hostPayment: {
      hostPay: (productData.price_perday * days * 95) / 100,
      homeCleaning: details.homeClening,
      petFee: details.petFee,
      totalHostPay:
        (productData.price_perday * days * 95) / 100 +
        details.homeClening +
        details.petFee,
    },
  };
  orderHomeData.push(hostHomeData);
  let uploadedHomeImage = {
    upload: productData.uploadedImage,
  };
  orderHomeData.push(uploadedHomeImage);
  const data = {
    orderDetails: {
      totalCost:
        Number(
          Number(perDayPrice * days) +
            Number((perDayPrice * days * 18) / 100) +
            Number((perDayPrice * days * 20) / 100) +
            Number(details.insurence) +
            Number(selectCost) +
            Number(details.youngDriverFee) +
            Number(perDayPrice * days * 2)
        ),
      deposit: productData.price_perday * days * 2,
      daysBookingPrice: productData.price_perday * days,
      noOfDaysBooking: days,
      perDayPrice: productData.price_perday,
      startDate: date.from,
      endDate: date.to,
    },
  };
  const orderData = [];
  orderData.push(data);
  let adminData = {
    adminPayment: {
      Tax: (productData.price_perday * days * 18) / 100,
      serviceFee: (productData.price_perday * days * 20) / 100,
      adminPay: (productData.price_perday * days * 5) / 100,
    },
  };
  orderData.push(adminData);
  let hostData = {
    hostPayment: {
      hostPay: (productData.price_perday * days * 95) / 100,
      insurence: details.insurence,
      delivery: parseInt(selectCost),
      youngDriverFee: details.youngDriverFee,
      totalHostPay:
        (productData.price_perday * days * 95) / 100 +
        details.insurence +
        parseInt(selectCost) +
        details.youngDriverFee,
    },
  };
  orderData.push(hostData);
  let uploadedImage = {
    upload: productData.uploadedImage,
  };
  orderData.push(uploadedImage);
  const orderExpData = [];
  const Expdata = {
    orderDetails: {
      totalCost:
        Number(
          Number(perDayPrice * days) +
            Number((perDayPrice * days * 18) / 100) +
            Number((perDayPrice * days * 20) / 100) +
            Number(perDayPrice * days * 2)
        ),
      deposit: parseInt(days * perDayPrice * 2),
      daysBookingPrice: parseInt(days * perDayPrice),
      noOfDaysBooking: days,
      perDayPrice: productData.perhour,
      startDate: date.from,
      endDate: date.to,
    },
  };

  orderExpData.push(Expdata);
  let adminExpData = {
    adminPayment: {
      Tax: parseInt((days * perDayPrice * 18) / 100),
      serviceFee: parseInt(days * perDayPrice * 20) / 100,
      adminPay: parseInt(days * perDayPrice * 5) / 100,
    },
  };
  orderExpData.push(adminExpData);

  let hostExpData = {
    hostPayment: {
      hostPay: parseInt(days * perDayPrice * 95) / 100,
      totalHostPay: parseInt(days * perDayPrice * 95) / 100,
    },
  };
  orderExpData.push(hostExpData);
  
  let uploadedExpImage = {
    upload: productData.uploadedImage,
  };
  orderExpData.push(uploadedExpImage);

  const OnBookingConfirm = () => {
    if (days === 0) {
      alert("please select your trip date");
    } else {
      let url = [];
      let admin = 0;
      let host = 0;
      let orderAmount = 0;
      switch (getserviceData.bookingDetails.service_name) {
        case "car":
          url = orderData;
          admin = adminCommission;
          host = totalHostPay;
          orderAmount = carOrderAmount;
          break;
        case "home":
          url = orderHomeData;
          admin = adminHomeCommission;
          host = totalHomeHostPay;
          orderAmount = homeOrderAmount;
          break;
        case "EXP":
          url = orderExpData;
          admin = adminExpCommission;
          host = totalExpHostPay;
          orderAmount = expOrderAmount;
          break;
        default:
          url = [];
          admin = 0;
          host = 0;
          orderAmount = 0;
      }
      const startyearValue = date.from.year;
      const startdayValue = date.from.day;
      const startmonthValue = date.from.month - 1;
      const starthourValue = date.from.hour;
      const startminuteValue = date.from.minute;
      const newStartDate = new Date(
        startyearValue,
        startmonthValue,
        startdayValue,
        starthourValue,
        startminuteValue
      );
      const formatedStartDate = moment(newStartDate).format();
      const endyearValue = date.to.year;
      const enddayValue = date.to.day;
      const endmonthValue = date.to.month - 1;
      const endhourValue = date.to.hour;
      const endminuteValue = date.to.minute;
      const newEndDate = new Date(
        endyearValue,
        endmonthValue,
        enddayValue,
        endhourValue,
        endminuteValue
      );
      const formatedEndDate = moment(newEndDate).format();
      let requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId,
          hostId: productData.user_id,
          productId: productId,
          orderData: url,
          orderAmount: orderAmount,
          payToHost: host,
          adminCommission: admin,
          type: getserviceData.bookingDetails.service_name,
          startDate: formatedStartDate,
          endDate: formatedEndDate,
          currency: productData.currency,
        }),
      };
      WebService.PostData("products/confirmOrder", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          let confirmData = localStorage.setItem(
            "confirmData",
            JSON.stringify(response.data)
          );
          localStorage.setItem(
            "currencyData",
            JSON.stringify(productData.currency)
          );

          history.push({ pathname: "/success_page" });
        });
    }
  };
  useEffect(() => {
    async function fetchMyAPI() {

      const startDate = moment(defaultValue.from).format();
      const endDate = moment(defaultValue.to).format();
      const diffInMs = new Date(endDate) - new Date(startDate);
      const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
      
      setNumberOfDays(diffInDays);

      try {
        let requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: productId,
            type: getserviceData.bookingDetails.service_name,
          }),
        };
        WebService.PostData("products/productDetails", requestOptions)
          .then((response) => response.json())
          .then((resJson) => {
            if (getserviceData.bookingDetails.service_name === "car") {
              setPerDayPrice(resJson.data[0].price_perday);
 
            }
            if (getserviceData.bookingDetails.service_name === "car") {
              setProductData(resJson.data[0]);
              changeSelect(resJson.data[0].picupLocation[0].cost, 0);
            } else if (getserviceData.bookingDetails.service_name === "home") {
              setProductData(resJson.data);
              setPerDayPrice(resJson.data.price_perday);
              changeSelect(resJson.data.price_perday, 0);
            } else if (getserviceData.bookingDetails.service_name === "EXP") {
              setProductData(resJson.data);
              let perHour = resJson.data.perhour * 24;
              setPerDayPrice(resJson.data.perhour);
              changeSelect(resJson.data.perhour, 0);
            }
            setStatus(true);

          });

      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, []);

  const disabledDays = [
    {
      year: 2022,
      month: 6,
      day: 24,
    },
    {
      year: 2022,
      month: 6,
      day: 27,
    },
  ];


  const [startDate, setStartDate] = useState(
      
    new Date()
  );
  
  const [endDate, setEndDate] = useState(
      
    new Date()
  );

  const filterPassedTime = (time) => {
    const currentDate = new Date();
    const selectedDate = new Date(time);

    return currentDate.getTime() < selectedDate.getTime();
  };
  // const [startDate, setStartDate] = useState(
  //   setHours(setMinutes(new Date(), 30), 17)
  // );


  const now = moment();
  console.log('======2323--2323====',now.hours(now.hour()).minutes(now.minutes()))
  console.log('======2323--2323====',now)
   
     // setHours(setMinutes(new Date(), 30), 17)

  const handleCalendarClose = () => {
    const newstartDate = moment(date.from).format();
    const newendDate = moment(date.to).format();
    console.log("newstartDate...", newstartDate);
    console.log("newendDate...", newendDate);
    const diffInMs = new Date(newendDate) - new Date(newstartDate);
    const newdiffInDays = diffInMs / (1000 * 60 * 60 * 24);
    console.log("newdiffInDays...", newdiffInDays);
    setNumberOfDays(newdiffInDays);
   

  };
  const changeSelect = (cose, index) => {
    setCost(cose);
    setIndexs(index);
  };
  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation />
          <section className={booking_page_classes.new_suv_container}>
            <div>
              <img
                src={ConfigFile.BaseUrl + productData.uploadedImage[0].path}
                alt=" new suv "
              />{" "}
              <h1 className={booking_page_classes.bookingTitle}>
                {productData.title}
              </h1>
            </div>
            <div className={booking_page_classes.new_suv_descriptiona}>
              {getserviceData.bookingDetails.service_name == "car" ||
              getserviceData.bookingDetails.service_name == "home" ? (
                <h1>
                  {" "}
                  <sup>{productData.currency.icon}</sup>{" "}
                  {productData.price_perday} <sub> Per day </sub>{" "}
                </h1>
              ) : null}
              {getserviceData.bookingDetails.service_name == "EXP" ? (
                <h1>
                  {" "}
                  <sup>$</sup> {productData.perhour} <sub> Per Hour </sub>{" "}
                </h1>
              ) : null}
            </div>
          </section>
          <div className={booking_page_classes.booking_form_container}>
            <div>
              <label htmlFor="trip_start"> Select Date </label>
              <DtPicker
                // onChange={setDate}
                initValue={defaultValue}
                type="range"
                // withTime
                // showTimeInput
                fromLabel="Start"
                toLabel="End"
                // clockFromLabel="Start"
                // clockToLabel="End"
                // timeClass="time_input"
                disabledDates={disabledDays}
                autoClose={false}
                onChange={setDate}
                // onCalenderChange={handleCalendarChange}
                onCalenderHide={handleCalendarClose}
              />

              <div className={booking_page_classes.displayfles}>
                <div
                  className={[
                    booking_page_classes.startTime,
                    booking_page_classes.fiftydisplay,
                  ].join(" ")}
                >
                  <label>Select Date : </label>
                  <DatePicker
                    selected={startDate}
                    onChange={setStartDate}
                    // showTimeSelect
                    // timeFormat="haa"
                    // timeIntervals={60}
                    // minDate={now}
                    // minTime={setMinutes(now, 0)}
                    // maxTime={setHours(setMinutes(now, 45), 23)}
                    // maxDate={now}
                    // dateFormat="MM/d/yyyy hhaa"
                    // timeCaption="Hour"
                    placeholderText="Click to select a Start date"
                    showTimeSelect
                    filterTime={filterPassedTime}
                    showTimeSelectOnly
                    timeIntervals={30}
                    timeCaption="Start Time"
                    dateFormat="h:mm aa"
                  />
                </div>
                <div
                  className={[
                    booking_page_classes.startTime,
                    booking_page_classes.fiftydisplay,
                  ].join(" ")}
                >
                  <label>Select Date: </label>
                  <DatePicker
                    selected={endDate}
                    onChange={setEndDate}
                    placeholderText="Click to select a End date"
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={30}
                    timeCaption="Start Time"
                    dateFormat="h:mm aa"
                  />
                </div>
              </div>
              <div className={booking_page_classes.displayfles}>
                <div
                  className={[
                    booking_page_classes.startTime,
                    booking_page_classes.fiftydisplay,
                  ].join(" ")}
                >
                  <select className={booking_page_classes.dropdown}>
                    <option value=""> Select Start Time </option>
                    {getDurationTime.map((item, key) => (
                      <option value={item.time} key={key}>
                        {" "}
                        {item.time}{" "}
                      </option>
                    ))}
                  </select>
                </div>
                <div></div>

                <div
                  className={[
                    booking_page_classes.startTime,
                    booking_page_classes.fiftydisplay,
                  ].join(" ")}
                >
                  <select className={booking_page_classes.dropdown}>
                    <option value=""> Select Start Time </option>
                    {getDurationTime.map((item, key) => (
                      <option value={item.time} key={key}>
                        {" "}
                        {item.time}{" "}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {getserviceData.bookingDetails.service_name === "car" ? (
                <label htmlFor="pickup_location">
                  {" "}
                  Pickup and return location{" "}
                </label>
              ) : null}
              {getserviceData.bookingDetails.service_name === "EXP" ? (
                <label htmlFor="pickup_location"> Service location </label>
              ) : null}
              {getserviceData.bookingDetails.service_name === "car"
                ? productData.picupLocation.map((data, index) => (
                    <div
                      key={index}
                      className="d-inline-flex "
                      onClick={(e) => changeSelect(data.cost, index)}
                    >
                      <div
                        type="button"
                        className={`btn m-2 ${
                          index === indexx
                            ? booking_page_classes.selecttt
                            : booking_page_classes.unselect
                        }`}
                      >
                        {data.formatedAddress}
                        <br></br>

                        {productData.currency.icon}
                        {data.cost}
                      </div>
                    </div>
                  ))
                : null}
              {getserviceData.bookingDetails.service_name === "EXP"
                ? productData.picupLocation.map((data, index) => (
                    <div
                      key={index}
                      className="d-inline-flex "
                      onClick={(e) => changeSelect(data.cost, index)}
                    >
                      <div
                        type="button"
                        className={`btn m-2 ${
                          index === indexx
                            ? booking_page_classes.selecttt
                            : booking_page_classes.unselect
                        }`}
                      >
                        {data.formatedAddress}
                      </div>
                    </div>
                  ))
                : null}
              <h1>
                {" "}
                Notes: <br /> Security deposite will refund. <br />{" "}
                <small> *Terms and condition apply </small>{" "}
              </h1>
            </div>
            {days === 0 ? null : (
              <div className={booking_page_classes.booking_card}>
                <div className={booking_page_classes.trip_container}>
                  <div>
                    <React.Fragment>
                      <SmallHeading small_heading="Your trip:" />
                      <LeftHeading
                        left_heading={
                          // Boolean(dateDuration) == false ? null : dateDuration
                          days + "  Days " + 0 + " Hour " + 0 + " Min "
                        }
                      />
                    </React.Fragment>
                  </div>
                </div>
                <hr />
                <SpaceBetween>
                  <div>
                    {" "}
                    <SmallHeading
                      small_heading={
                        days + "  Days " + 0 + " Hour " + 0 + " Min "
                      }
                    />{" "}
                  </div>
                  <div>
                    {getserviceData.bookingDetails.service_name === "car" ||
                    getserviceData.bookingDetails.service_name === "home" ? (
                      <React.Fragment>
                        <SmallHeading
                          small_heading={
                            productData.currency.icon + perDayPrice * days
                          }
                        />
                      </React.Fragment>
                    ) : null}
                    {getserviceData.bookingDetails.service_name === "EXP" ? (
                      <React.Fragment>
                        <SmallHeading
                          small_heading={
                            `${productData.currency.icon}` + perDayPrice * days
                          }
                        />
                      </React.Fragment>
                    ) : null}
                  </div>
                </SpaceBetween>
                {getserviceData.bookingDetails.service_name === "car" ||
                getserviceData.bookingDetails.service_name === "home" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Taxes (18%)" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon +
                          (perDayPrice * days * 18) / 100
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "EXP" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Taxes (18%)" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          `${productData.currency.icon}` +
                          (perDayPrice * days * 18) / 100
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "car" ||
                getserviceData.bookingDetails.service_name === "home" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Service fee (20%)" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon +
                          (perDayPrice * days * 20) / 100
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "EXP" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Service fee (20%)" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          `${productData.currency.icon}` +
                          (perDayPrice * days * 20) / 100
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "car" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Insurance" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon + details.insurence
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "car" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Delivery Cost" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={productData.currency.icon + selectCost}
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "car" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Young Driver Fee" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon + details.youngDriverFee
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "home" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Home Cleaning" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon + details.homeClening
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "home" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Pet Fee" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon + details.petFee
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "home" ||
                getserviceData.bookingDetails.service_name === "car" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Security Deposite" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon + perDayPrice * days * 2
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "EXP" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Security Deposite" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          productData.currency.icon + perDayPrice * days * 2
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                <hr />
                {getserviceData.bookingDetails.service_name === "car" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <LeftHeading left_heading="Total Price" />{" "}
                    </div>
                    <div>
                      <LeftHeading
                        left_heading={
                          productData.currency.icon +
                          Number(
                            Number(perDayPrice * days) +
                              Number((perDayPrice * days * 18) / 100) +
                              Number((perDayPrice * days * 20) / 100) +
                              Number(details.insurence) +
                              Number(selectCost) +
                              Number(details.youngDriverFee) +
                              Number(perDayPrice * days * 2),
                          )
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}
                {getserviceData.bookingDetails.service_name === "home" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <LeftHeading left_heading="Total Price" />{" "}
                    </div>
                    <div>
                      <LeftHeading
                        left_heading={
                          productData.currency.icon +
                          Number(
                            Number(perDayPrice * days) +
                              Number((perDayPrice * days * 18) / 100) +
                              Number(details.insurence) +
                              Number(details.homeClening) +
                              Number((perDayPrice * days * 20) / 100) +
                              Number(details.petFee) +
                              Number(perDayPrice * days * 2),
                          )
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}

                {getserviceData.bookingDetails.service_name === "EXP" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <LeftHeading left_heading="Total Price" />{" "}
                    </div>
                    <div>
                      <LeftHeading
                        left_heading={
                          // {geticon.currency.icon}
                          productData.currency.icon +
                          Number(
                            Number(perDayPrice * days) +
                              Number((perDayPrice * days * 18) / 100) +
                              Number((perDayPrice * days * 20) / 100) +
                              Number(perDayPrice * days * 2),
                          )
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null}

                <div className={booking_page_classes.button}>
                  {token === null ? (
                    <Popup
                      contentStyle={{ width: "90%" }}
                      trigger={
                        <button className="w-50 btn btn-primary">Book</button>
                      }
                      modal
                      nested
                    >
                      <div className="text-center">
                        <ErrorIcon
                          style={{
                            color: "red",
                            width: "20rem",
                            height: "7rem",
                          }}
                        />
                        <h5>Oops!", "Something went wrong!</h5>
                        <Link to="/LogIn">
                          <button
                            type="button"
                            className="btn btn-warning m-4 w-25 p-2"
                          >
                            Ok
                          </button>
                        </Link>
                      </div>
                    </Popup>
                  ) : (
                    <button
                      type="button"
                      className="w-50 btn btn-warning"
                      onClick={() => OnBookingConfirm()}
                    >
                      Book
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
          <Footer />
        </Container>
      ) : (
        <SkeletonTheme>
          <section className="d-inline-flex ">
            <Skeleton width={800} height={400} style={{ margin: "1rem" }} />

            <Skeleton width={400} height={400} style={{ margin: "1rem" }} />
          </section>

          <section className="d-inline-flex ">
            <div>
              <Skeleton width={600} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={400} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={300} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={50} style={{ margin: "1rem" }} />
            </div>

            <div>
              <Skeleton width={600} height={400} style={{ margin: "1rem" }} />
            </div>
          </section>
        </SkeletonTheme>
      )}
    </>
  );
}

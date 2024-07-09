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
import DatePicker from "react-datepicker";
import swal from "sweetalert";
//import { setMinutes, setHours } from "date-fns";
// import 'react-datepicker/dist/react-datepicker.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
//import { getDurationTime } from "../service/MainFunction";
export default function BookingPage(props) {
  const [pallData, setAllData] = useState(0);
  console.log("pallData", JSON.stringify(pallData));
  const history = useHistory();
  const productId = localStorage.getItem("productId");
  const { dateOfBirth } = JSON.parse(localStorage.getItem("profileData"));
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [loader, setLoader] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const stdate = moment(startDate).format("HH:mm").split(":");
  const newStTime = stdate[0] + "." + stdate[1];
  const strtnumber = moment(newStTime, ["HH.mm"]).format("hh:mm a");
  const enddate = moment(endDate).format("HH:mm").split(":");
  const newEdTime = enddate[0] + "." + enddate[1];
  const endnumber = moment(newEdTime, ["HH.mm"]).format("hh:mm a");
  //const serviceType = localStorage.getItem("bookingDetails");
  //const { service_name ,trip } = JSON.parse(serviceType).bookingDetails;
  const {
    service_name,
    endDate: oldEnddate,
    startdate: oldStartdate,
  } = JSON.parse(window.sessionStorage.getItem("bookingDetails"));
  const {
    uploadedImage,
    title,
    user_id,
    currency,
    price_perday,
    perhour,
    picupLocation,
    insuranceAmount,
    deposit,
    petAllowance,
    cleaningAmount,
  } = pallData;
  const [blockDays, setBlockDays] = useState(0);
  const pathname = window.location.pathname;
  const [productData, setProductData] = useState([]);
  const [status, setStatus] = useState(false);
  const [days, setNumberOfDays] = useState(0);
  const [daysMs, setNumberOfDaysMs] = useState(0);
  const [indexx, setIndexs] = useState(0);
  const [selectCost, setCost] = useState(0);
  console.log("selectCost", selectCost);
  const [perDayPrice, setPerDayPrice] = useState(0);
  const [daysValue, setDaysValue] = useState(0);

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
  console.log("detailsBill", JSON.stringify(detailsBill));
  const token = localStorage.getItem("Authorization");
  let userId = localStorage.getItem("useid");
  let detailsPageData = localStorage.getItem("bookingDetails");
  // let getdetailsPageData = JSON.parse(detailsPageData);
  // console.log("getdetailsPageData", getdetailsPageData);
  //const isAuthenticated = localStorage.getItem("isAuthenticated");
  ///console.log("======3333333===",olddate,startdate)
  // const defaultValue = {
  //   from: '',
  //   to: '',
  // };
  const defaultValue = {
    from: oldStartdate,
    to: oldEnddate,
  };
  const defaultStart = defaultValue.from;
  const defaultEnd = defaultValue.to;
  console.log("defaultStart", defaultStart);
  console.log("defaultEnd", defaultEnd);
  // const gghssghhgas = new Date(newDifferenrStart);
  const [date, setDate] = useState(defaultValue);
  console.log("date", date);
  const minDate = {
    year: moment().toDate().getFullYear(),
    month: moment().toDate().getMonth() + 1,
    day: moment().toDate().getDate(),
  };
  const OnBookingConfirm = () => {
    if (days === 0) {
      swal({
        text: " Wrong Input!, Please Select Your Trip Date. ",
      });
      // alert("please select your trip date");
    } else {
      const data = {
        orderDetails: {
          totalCost: detailsBill.TotalBill + Number(selectCost),
          deposit: detailsBill.securityDeposite,
          daysBookingPrice: detailsBill.tripCost,
          noOfDaysBooking: detailsBill.noOfDaysBooking,
          noOfHoursBooking: detailsBill.noOfHoursBooking,
          noOfMinutesBooking: detailsBill.noOfMinutesBooking,
          bookMilliseconds: detailsBill.bookMilliseconds,
          perDayPrice: price_perday ? price_perday : perhour,
          startDate: detailsBill.newstartDate,
          endDate: detailsBill.newendDate,
          homeClening: detailsBill.cleaningAmount
            ? detailsBill.cleaningAmount
            : 0,
          petFee: detailsBill.petFee ? detailsBill.petFee : 0,
          startTime: detailsBill.startTime,
          endTime: detailsBill.endTime,
        },
      };
      let adminData = {
        adminPayment: {
          Tax: detailsBill.tax,
          serviceFee: detailsBill.serviceFee,
          adminPay: (detailsBill.tripCost * 5) / 100,
        },
      };
      let hostData = {
        hostPayment: {
          hostPay: (detailsBill.tripCost * 95) / 100,
          insurence: detailsBill.insurence,
          delivery: parseInt(selectCost),
          youngDriver: detailsBill.youngDriverFee,
          petFee: detailsBill.petFee,
          totalHostPay:
            (detailsBill.tripCost * 95) / 100 +
            detailsBill.insurence +
            parseInt(selectCost) +
            detailsBill.youngDriverFee,
        },
      };
      let hostHomeData = {
        hostPayment: {
          hostPay: (detailsBill.tripCost * 95) / 100,
          homeCleaning: detailsBill.homeClening,
          petFee: detailsBill.petFee,
          totalHostPay:
            (detailsBill.tripCost * 95) / 100 +
            detailsBill.homeClening +
            detailsBill.petFee,
        },
      };
      let hostExpData = {
        hostPayment: {
          hostPay: (detailsBill.tripCost * 95) / 100,
          totalHostPay: (detailsBill.tripCost * 95) / 100,
        },
      };
      let uploadedImage1 = {
        upload: uploadedImage,
      };
      const orderData = [];
      const orderDataHome = [];
      const orderExpData = [];
      //car
      orderData.push(data);
      orderData.push(adminData);
      orderData.push(hostData);
      orderData.push(uploadedImage1);
      /// home
      orderDataHome.push(data);
      orderDataHome.push(adminData);
      orderDataHome.push(hostHomeData);
      orderDataHome.push(uploadedImage1);
      /// Experiance
      orderExpData.push(data);
      orderExpData.push(adminData);
      orderExpData.push(hostExpData);
      orderExpData.push(uploadedImage1);
      //// console.log("========orderData=====",orderData)
      const adminCommission = (detailsBill.tripCost * 43) / 100;
      const totalExpHostPay = (detailsBill.tripCost * 95) / 100;
      const totalHostPay =
        (detailsBill.tripCost * 95) / 100 +
        detailsBill.insurence +
        detailsBill.youngDriverFee;
      const totalHomeHostPay =
        (detailsBill.tripCost * 95) / 100 +
        detailsBill.homeClening +
        detailsBill.petFee;
      let url = [];
      let admin = 0;
      let host = 0;
      let orderAmount = 0;
      switch (service_name) {
        case "car":
          url = orderData;
          admin = adminCommission;
          host = totalHostPay;
          orderAmount = detailsBill.TotalBill;
          break;
        case "home":
          url = orderDataHome;
          admin = adminCommission;
          host = totalHomeHostPay;
          orderAmount = detailsBill.TotalBill;
          break;
        case "EXP":
          url = orderExpData;
          admin = adminCommission;
          host = totalExpHostPay;
          orderAmount = detailsBill.TotalBill;
          break;
        default:
          url = [];
          admin = 0;
          host = 0;
          orderAmount = 0;
      }
      // console.log("======0000=====",detailsBill)
      // console.log("======1======",userId)
      // console.log("======2======",user_id)
      // console.log("======3======",productId)
      // console.log("======4orderAmount======",detailsBill.TotalBill )
      // // const totalHostPay =(detailsBill.tripCost *95)/100 + detailsBill.insurence + detailsBill.youngDriverFee;
      // // console.log("======payToHost======",totalHostPay)
      // console.log("======adminCommission======",adminCommission)
      // console.log("======type======",service_name)
      // console.log("======formatedStartDate======",detailsBill.newstartDate)
      // console.log("======newendDate======",detailsBill.newendDate)
      // console.log("======currency======",currency)
      /// 2022-10-23T15:41:00+05:30
      setLoader(true);
      let requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId,
          hostId: user_id,
          productId: productId,
          orderData: url,
          orderAmount: orderAmount + Number(selectCost),
          payToHost: host,
          //  payToHost: totalHostPay,
          adminCommission: admin,
          // adminCommission: adminCommission,
          type: service_name,
          startDate: detailsBill.newstartDate,
          endDate: detailsBill.newendDate,
          currency: currency,
          // startTime: detailsBill.startTime,
          // endTime: detailsBill.endTime,
        }),
      };
      console.log("requestOptions", requestOptions.body);
      WebService.PostData("products/confirmOrder", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("==========22222==========", response);
          if (response.status === "success") {
            console.log(
              "==========22222=23232=========",
              response.data.insertedId
            );
            //63592f946259ac1798dd8bb3
            setLoader(false);
            history.push({
              pathname: "/success_page/" + response.data.insertedId,
            });
          } else {
            swal({
              text: response.message,
            });
          }
          // let confirmData = localStorage.setItem(
          //   "confirmData",
          //   JSON.stringify(response.data)
          // );
          // localStorage.setItem(
          //   "currencyData",
          //   JSON.stringify(productData.currency)
          // );

          //
        });

      //   console.log("======requestOptions===",requestOptions)
    }
  };
  useEffect(() => {
    async function fetchMyAPI() {
      // const startDate = moment(oldStartdate).format();
      // const endDate = moment(oldEnddate).format();
      // const diffInMs = new Date(endDate) - new Date(startDate);
      // const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
      // console.log("==3333====", diffInDays);
      // setNumberOfDays(diffInDays);
      try {
        let requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: productId,
            type: service_name,
          }),
        };
        WebService.PostData("products/productDetails", requestOptions)
          .then((response) => response.json())
          .then((resJson) => {
            if (service_name === "car") {
              const picklocation =
                resJson?.data?.[0]?.picupLocation?.[0].cost || 0;
              console.log("picklocation", picklocation);
              const newDifferenrStart =
                defaultStart.year +
                "-" +
                defaultStart.month +
                "-" +
                defaultStart.day +
                " " +
                defaultStart.hour +
                ":" +
                defaultStart.minute;
              const defaultStartDate = moment(newDifferenrStart).format();
              const newDifferenrEnd =
                defaultEnd.year +
                "-" +
                defaultEnd.month +
                "-" +
                defaultEnd.day +
                " " +
                defaultEnd.hour +
                ":" +
                defaultEnd.minute;
              const defaultEndDate = moment(newDifferenrEnd).format();
              const date1 = new Date(defaultStartDate);
              const date2 = new Date(defaultEndDate);
              const startDate1 = moment(date1.getTime());
              const timeEnd1 = moment(date2.getTime());
              const diff = timeEnd1.diff(startDate1);
              const diffDuration = moment.duration(diff);
              const diffInMs = new Date(date2) - new Date(date1);
              const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
              console.log(
                "Total Duration in millis:",
                diffDuration.asMilliseconds()
              );
              console.log("Days:", diffDuration.days());
              console.log("Hours:", diffDuration.hours());
              console.log("Minutes:", diffDuration.minutes());
              var ordercost = 0;
              const ordercosttime =
                diffDuration.hours() !== 0 || diffDuration.minutes() !== 0
                  ? 1
                  : 0;
              const orderPrice = diffDuration.days() + ordercosttime;
              ordercost = orderPrice * resJson.data[0].price_perday;
              // }
              let youngDriverCost = 0;
              if (getAge(dateOfBirth) < 18 || getAge(dateOfBirth) <= 25) {
                youngDriverCost = (ordercost / 100) * 10;
              } else {
                youngDriverCost = 0;
              }
              const instt = resJson.data[0].insuranceAmount
                ? resJson.data[0].insuranceAmount
                : 0;
              const cleaning = resJson.data[0].cleaningAmount
                ? resJson.data[0].cleaningAmount
                : 0;
              const cpettt = resJson.data[0].petAllowance
                ? resJson.data[0].petAllowance
                : 0;
              const deposittt = ordercost * 2;
              changeSelect(
                resJson.data[0].picupLocation
                  ? resJson.data[0].picupLocation[0].cost
                  : 0,
                0
              );
              const totalBill =
                ordercost +
                instt +
                deposittt +
                cleaning +
                cpettt +
                youngDriverCost +
                (ordercost * 18) / 100 +
                (ordercost * 20) / 100;
              console.log("totalBill", totalBill);
              setBillDetails({
                ...detailsBill,
                tripCost: ordercost,
                insurence: instt,
                securityDeposite: deposittt,
                youngDriverFee: youngDriverCost,
                tax: (ordercost * 18) / 100,
                serviceFee: (ordercost * 20) / 100,
                TotalBill: totalBill,
                perDayPrice: resJson.data[0].price_perday
                  ? resJson.data[0].price_perday
                  : resJson.data.perhour,
                newstartDate: defaultStartDate,
                newendDate: defaultEndDate,
                noOfDaysBooking: diffDuration.days(),
                noOfHoursBooking: diffDuration.hours(),
                noOfMinutesBooking: diffDuration.minutes(),
                bookMilliseconds: diffDuration.asMilliseconds(),
                homeClening: cleaning,
                petFee: cpettt,
                startTime: strtnumber,
                endTime: endnumber,
              });
              setNumberOfDays(diffInDays);
              setNumberOfDaysMs(diffDuration);
              setAllData(resJson.data[0] ? resJson.data[0] : resJson.data);
              setBlockDays(resJson.allBlockDates);
              setStatus(true);
            }
            if (service_name === "home") {
              const newDifferenrStart =
                defaultStart.year +
                "-" +
                defaultStart.month +
                "-" +
                defaultStart.day +
                " " +
                defaultStart.hour +
                ":" +
                defaultStart.minute;
              const defaultStartDate = moment(newDifferenrStart).format();
              const newDifferenrEnd =
                defaultEnd.year +
                "-" +
                defaultEnd.month +
                "-" +
                defaultEnd.day +
                " " +
                defaultEnd.hour +
                ":" +
                defaultEnd.minute;
              const defaultEndDate = moment(newDifferenrEnd).format();
              const date1 = new Date(defaultStartDate);
              const date2 = new Date(defaultEndDate);
              const startDate1 = moment(date1.getTime());
              const timeEnd1 = moment(date2.getTime());
              const diff = timeEnd1.diff(startDate1);
              const diffDuration = moment.duration(diff);
              const diffInMs = new Date(date2) - new Date(date1);
              const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
              console.log(
                "Total Duration in millis:",
                diffDuration.asMilliseconds()
              );
              console.log("Days:", diffDuration.days());
              console.log("Hours:", diffDuration.hours());
              console.log("Minutes:", diffDuration.minutes());
              var ordercost = 0;
              // if (service_name === "EXP") {
              //   const ordercosttime =
              //     diffDuration.hours() + (diffDuration.minutes() !== 0 ? 1 : 0);
              //   var dayyy = diffDuration.days() * 24;
              //   ordercost = (dayyy + ordercosttime) * resJson.data.perhour;
              // } else {
              const ordercosttime =
                diffDuration.hours() !== 0 || diffDuration.minutes() !== 0
                  ? 1
                  : 0;
              const orderPrice = diffDuration.days() + ordercosttime;
              ordercost = orderPrice * resJson.data.price_perday;
              // }
              let youngDriverCost = 0;
              if (getAge(dateOfBirth) < 18 || getAge(dateOfBirth) <= 25) {
                youngDriverCost = (ordercost / 100) * 10;
              } else {
                youngDriverCost = 0;
              }
              const instt = resJson.data.insuranceAmount
                ? resJson.data.insuranceAmount
                : 0;
              const cleaning = resJson.data.cleaningAmount
                ? resJson.data.cleaningAmount
                : 0;
              const cpettt = resJson.data.petAllowance
                ? resJson.data.petAllowance
                : 0;
              const deposittt = ordercost * 2;
              const totalBill =
                ordercost +
                instt +
                deposittt +
                cleaning +
                cpettt +
                youngDriverCost +
                (ordercost * 18) / 100 +
                (ordercost * 20) / 100;
              console.log("totalBill", totalBill);
              setBillDetails({
                ...detailsBill,
                tripCost: ordercost,
                insurence: instt,
                securityDeposite: deposittt,
                youngDriverFee: youngDriverCost,
                tax: (ordercost * 18) / 100,
                serviceFee: (ordercost * 20) / 100,
                TotalBill: totalBill,
                perDayPrice: resJson.data.price_perday
                  ? resJson.data.price_perday
                  : 0,
                newstartDate: defaultStartDate,
                newendDate: defaultEndDate,
                noOfDaysBooking: diffDuration.days(),
                noOfHoursBooking: diffDuration.hours(),
                noOfMinutesBooking: diffDuration.minutes(),
                bookMilliseconds: diffDuration.asMilliseconds(),
                homeClening: cleaning,
                petFee: cpettt,
                startTime: strtnumber,
                endTime: endnumber,
              });
              setNumberOfDays(diffInDays);
              setNumberOfDaysMs(diffDuration);
              setAllData(resJson.data[0] ? resJson.data[0] : resJson.data);
              setBlockDays(resJson.allBlockDates);
              setStatus(true);
            }
            if (service_name === "EXP") {
              const newDifferenrStart =
                defaultStart.year +
                "-" +
                defaultStart.month +
                "-" +
                defaultStart.day +
                " " +
                defaultStart.hour +
                ":" +
                defaultStart.minute;
              const defaultStartDate = moment(newDifferenrStart).format();
              const newDifferenrEnd =
                defaultEnd.year +
                "-" +
                defaultEnd.month +
                "-" +
                defaultEnd.day +
                " " +
                defaultEnd.hour +
                ":" +
                defaultEnd.minute;
              const defaultEndDate = moment(newDifferenrEnd).format();
              const date1 = new Date(defaultStartDate);
              const date2 = new Date(defaultEndDate);
              const startDate1 = moment(date1.getTime());
              const timeEnd1 = moment(date2.getTime());
              const diff = timeEnd1.diff(startDate1);
              const diffDuration = moment.duration(diff);
              const diffInMs = new Date(date2) - new Date(date1);
              const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
              console.log(
                "Total Duration in millis:",
                diffDuration.asMilliseconds()
              );
              console.log("Days:", diffDuration.days());
              console.log("Hours:", diffDuration.hours());
              console.log("Minutes:", diffDuration.minutes());
              var ordercost = 0;

              const ordercosttime =
                diffDuration.hours() + (diffDuration.minutes() !== 0 ? 1 : 0);
              var dayyy = diffDuration.days() * 24;
              ordercost = (dayyy + ordercosttime) * resJson.data.perhour;

              // const ordercosttime =
              //   diffDuration.hours() !== 0 || diffDuration.minutes() !== 0
              //     ? 1
              //     : 0;
              // const orderPrice = diffDuration.days() + ordercosttime;
              // ordercost = orderPrice * resJson.data.price_perday;
              // }
              let youngDriverCost = 0;
              if (getAge(dateOfBirth) < 18 || getAge(dateOfBirth) <= 25) {
                youngDriverCost = (ordercost / 100) * 10;
              } else {
                youngDriverCost = 0;
              }
              const instt = resJson.data.insuranceAmount
                ? resJson.data.insuranceAmount
                : 0;
              const cleaning = resJson.data.cleaningAmount
                ? resJson.data.cleaningAmount
                : 0;
              const cpettt = resJson.data.petAllowance
                ? resJson.data.petAllowance
                : 0;
              const deposittt = ordercost * 2;
              const totalBill =
                ordercost +
                instt +
                deposittt +
                cleaning +
                cpettt +
                youngDriverCost +
                (ordercost * 18) / 100 +
                (ordercost * 20) / 100;
              console.log("totalBill", totalBill);
              setBillDetails({
                ...detailsBill,
                tripCost: ordercost,
                insurence: instt,
                securityDeposite: deposittt,
                youngDriverFee: youngDriverCost,
                tax: (ordercost * 18) / 100,
                serviceFee: (ordercost * 20) / 100,
                TotalBill: totalBill,
                perDayPrice: resJson.data.perhour ? resJson.data.perhour : 0,
                newstartDate: defaultStartDate,
                newendDate: defaultEndDate,
                noOfDaysBooking: diffDuration.days(),
                noOfHoursBooking: diffDuration.hours(),
                noOfMinutesBooking: diffDuration.minutes(),
                bookMilliseconds: diffDuration.asMilliseconds(),
                homeClening: cleaning,
                petFee: cpettt,
                startTime: strtnumber,
                endTime: endnumber,
              });
              setNumberOfDays(diffInDays);
              setNumberOfDaysMs(diffDuration);
              setAllData(resJson.data[0] ? resJson.data[0] : resJson.data);
              setBlockDays(resJson.allBlockDates);
              setStatus(true);
            }
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, []);

  const filterPassedTime = (time) => {
    const currentDate = new Date();
    const selectedDate = new Date(time);
    return currentDate.getTime() < selectedDate.getTime();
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
  const handleCalendarClose = () => {
    const newStartDate = date.from;
    const newEndDate = date.to;
    const stdate = moment(startDate).format("HH:mm").split(":");
    const newStTime = stdate[0] + "." + stdate[1];
    const strtnumber = moment(newStTime, ["HH.mm"]).format("hh:mm a");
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
    // const stdate = moment(startDate).format("HH:mm").split(":");
    // const enddate = moment(endDate).format("HH:mm").split(":");
    // date.from["hour"] = stdate[0];
    // date.from["minute"] = stdate[1];
    // date.to["hour"] = enddate[0];
    // date.to["minute"] = enddate[1];
    // const newstartDate = moment(date.from).subtract(1, "months").format();
    // const newendDate = moment(date.to).subtract(1, "months").format();
    // const newstartDate = moment(date.from).subtract(1, "months").format();
    // const newendDate = moment(date.to).subtract(1, "months").format();
    // console.log("============newstartDate====1======", newstartDate);
    // console.log("============newendDate====1======", newendDate);
    const date1 = new Date(modifyStartDate);
    // var date1 = new Date(newstartDate);
    //console.log("============newstartDate===2=======",date1.toISOString());
    /// console.log("============newstartDate==========",date1.to);
    // var date2 = new Date(newendDate);
    const date2 = new Date(modifyEndDate);
    const startDate1 = moment(date1.getTime());
    const timeEnd1 = moment(date2.getTime());
    const diff = timeEnd1.diff(startDate1);
    const diffDuration = moment.duration(diff);
    //setdateDuration(diffDuration.days() + ' Day ' + diffDuration.hours() + ' Hours ' + diffDuration.minutes() + ' Minutes')
    // console.log("Total Duration in millis:", diffDuration.asMilliseconds());
    // console.log("Days:", diffDuration.days());
    // console.log("Hours:", diffDuration.hours());
    // console.log("Minutes:", diffDuration.minutes());

    // console.log("bpppp...", stdate[0]);
    // console.log("bpppp...", stdate[1]);

    // setData({
    //   ...data,
    //   username: val,
    //   check_textInputChange: true,
    //   SinupValidate: true,
    // });
    var ordercost = 0;
    // console.log("=======12121======", service_name);
    if (service_name === "EXP") {
      const ordercosttime =
        diffDuration.hours() + (diffDuration.minutes() !== 0 ? 1 : 0);
      //   console.log("bpppp22221...", diffDuration.hours());
      //  console.log("bpppp2222...", ordercosttime);
      var dayyy = diffDuration.days() * 24;
      ordercost = (dayyy + ordercosttime) * perhour;
      // console.log("bpppp2222.44..", ordercost);
      //  console.log("bpppp2222.44..",perhour );
      const instt = insuranceAmount ? insuranceAmount : 0;
      const cleaning = cleaningAmount ? cleaningAmount : 0;
      const cpettt = petAllowance ? petAllowance : 0;
      const deposittt = ordercost * 2;
      // changeSelect(picupLocation ? picupLocation[0].cost : 0, 0);
      const totalBill = ordercost + instt + deposittt + cleaning + cpettt;
      //  +
      // selectCost;
      console.log("totalBill", totalBill);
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
      console.log("bpppp...", ordercosttime);
      ordercost = (diffDuration.days() + ordercosttime) * price_perday;
      let youngDriverCost = 0;
      if (getAge(dateOfBirth) < 18 || getAge(dateOfBirth) <= 25) {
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
      console.log("totalBill", totalBill);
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

    //   var msDiff = new Date(newendDate).getTime() - new Date(newstartDate).getTime();    //Future date - current date
    //   console.log("bpppp...", msDiff);
    //   var daysTill = Math.floor(msDiff / (1000 * 60 * 60 * 24));

    //  console.log("bpppp...", daysTill);

    //   console.log("newendDate...", newendDate);
    //   const diffInMs = new Date(newendDate) - new Date(newstartDate);
    //   const newdiffInDays = diffInMs / (1000 * 60 * 60 * 24);
    //   console.log("newdiffInDays...", newdiffInDays);

    //   const diffTime = new Date(stdate) - new Date(enddate);
    //   const newdiffInTime= diffTime / (1000 * 60 * 60);
    //   console.log("newdiffInDays...", newdiffInTime);

    setNumberOfDays(diffDuration);

    //   console.log("newstartDate..bpp.", date);
    //   console.log("newstartDate.2.bpp.", startDate);
    //   console.log("newstartDate.2322323.bpp. h:mm aa", moment(endDate).format("HH:mm"));
    //   console.log("newstartDate.2322323.bpp. h:mm aa", moment(startDate).format("HH:mm"));
    //   console.log("newstartDate.3.bpp.", endDate);

    //   const stdate= moment(startDate).format("HH:mm");
    //   const enddate= moment(endDate).format("HH:mm");

    //   const timeAndDate = moment(date.from + ' ' + stdate);

    //  /// {"hour": 15, "minute": 32}
    //  console.log("========33232323--.", timeAndDate);

    //   const newstartDate = moment(date.from).format();
    //   const newendDate = moment(date.to).format();

    //  // const newendDate = moment(date.to).format(moment(endDate).format("HH:mm"));
    //   console.log("newstartDate...", newstartDate);
    //   console.log("newendDate...", newendDate);
    //   const diffInMs = new Date(newendDate) - new Date(newstartDate);
    //   const newdiffInDays = diffInMs / (1000 * 60 * 60 * 24);
    //   console.log("newdiffInDays...", newdiffInDays);

    //    setNumberOfDays(newdiffInDays);
  };

  const changeSelect = (cose, index) => {
    setCost(cose);
    setIndexs(index);
  };

  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation profileData={getuserProfile} />
          <div>
            {loader ? (
              <div className={booking_page_classes.spinner_div}>
                <img
                  src={ConfigFile.LocalUrl + "./4.gif"}
                  className={booking_page_classes.gifImage}
                  // style={{ width: "3rem" }}
                  // alt="search cars "
                />
              </div>
            ) : (
              <React.Fragment>
                <section className={booking_page_classes.new_suv_container}>
                  <div>
                    <img
                      src={
                        uploadedImage
                          ? ConfigFile.BaseUrl + uploadedImage[0].path
                          : ""
                      }
                      alt=" new suv "
                    />{" "}
                    <h1 className={booking_page_classes.bookingTitle}>
                      {title}
                    </h1>
                  </div>
                  <div className={booking_page_classes.new_suv_descriptiona}>
                    {service_name == "car" || service_name == "home" ? (
                      <h1>
                        {" "}
                        <sup>{currency.icon}</sup> {price_perday}{" "}
                        <sub> Per day </sub>{" "}
                      </h1>
                    ) : null}
                    {service_name == "EXP" ? (
                      <h1>
                        {" "}
                        <sup>{currency.icon}</sup> {perhour}{" "}
                        <sub> Per Hour </sub>{" "}
                      </h1>
                    ) : null}
                  </div>
                </section>
                <div className={booking_page_classes.booking_form_container}>
                  <div>
                    <label htmlFor="trip_start"> Select Date </label>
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

                    <div className={booking_page_classes.displayfles}>
                      <div
                        className={[
                          booking_page_classes.startTime,
                          booking_page_classes.fiftydisplay,
                        ].join(" ")}
                      >
                        <label>Start Time</label>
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
                      <div
                        className={[
                          booking_page_classes.startTime,
                          booking_page_classes.fiftydisplay,
                        ].join(" ")}
                      >
                        <label>End Time</label>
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

                    {service_name === "car" ? (
                      <label htmlFor="pickup_location">
                        {" "}
                        Pickup and return location{" "}
                      </label>
                    ) : null}
                    {service_name === "EXP" ? (
                      <label htmlFor="pickup_location">
                        {" "}
                        Service location{" "}
                      </label>
                    ) : null}

                    {service_name === "car"
                      ? picupLocation.map((data, index) => (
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
                              {data.cost == 0 ? (
                                data.pickuptype
                              ) : (
                                <div>
                                  {currency.icon}
                                  {data.cost}
                                </div>
                              )}
                            </div>
                          </div>
                        ))
                      : null}

                    {service_name === "EXP"
                      ? picupLocation.map((data, index) => (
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
                    <h1 className={booking_page_classes.notes_responsive}>
                      {" "}
                      Notes: <br /> Security deposite will refund. <br />{" "}
                      <small> *Terms and condition apply </small>{" "}
                    </h1>
                  </div>

                  {daysMs === 0 ? null : (
                    <div className={booking_page_classes.booking_card}>
                      <div className={booking_page_classes.trip_container}>
                        <div>
                          <React.Fragment>
                            <SmallHeading small_heading="Your trip:" />
                            <LeftHeading
                              left_heading={
                                // Boolean(dateDuration) == false ? null : dateDuration
                                daysMs.days() +
                                "  Days " +
                                daysMs.hours() +
                                " Hour " +
                                daysMs.minutes() +
                                " Min "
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
                              daysMs.days() +
                              "  Days " +
                              daysMs.hours() +
                              " Hour " +
                              daysMs.minutes() +
                              " Min "
                            }
                          />{" "}
                        </div>
                        <div>
                          {service_name === "car" || service_name === "home" ? (
                            <React.Fragment>
                              <SmallHeading
                                small_heading={
                                  currency.icon + detailsBill.tripCost
                                }
                              />
                            </React.Fragment>
                          ) : null}
                          {service_name === "EXP" ? (
                            <React.Fragment>
                              <SmallHeading
                                small_heading={
                                  `${currency.icon}` + detailsBill.tripCost
                                }
                              />
                            </React.Fragment>
                          ) : null}
                        </div>
                      </SpaceBetween>
                      {service_name === "car" || service_name === "home" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Taxes (18%)" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={currency.icon + detailsBill.tax}
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "EXP" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Taxes (18%)" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                `${currency.icon}` + detailsBill.tax
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "car" || service_name === "home" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Service fee (20%)" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                currency.icon + detailsBill.serviceFee
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "EXP" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Service fee (20%)" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                `${currency.icon}` + detailsBill.serviceFee
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "car" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Insurance" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                currency.icon + detailsBill.insurence
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "car" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Delivery Cost" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={currency.icon + selectCost}
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "car" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Young Driver Fee" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                currency.icon + detailsBill.youngDriverFee
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "home" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Home Cleaning" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                currency.icon + detailsBill.homeClening
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "home" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Pet Fee" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={currency.icon + detailsBill.petFee}
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "home" ||
                      service_name === "car" ||
                      service_name === "EXP" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Security Deposite" />{" "}
                          </div>
                          <div>
                            <SmallHeading
                              small_heading={
                                currency.icon + detailsBill.securityDeposite
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {/* {service_name === "EXP" ? (
                  <SpaceBetween>
                    <div>
                      {" "}
                      <SmallHeading small_heading="Security Deposite" />{" "}
                    </div>
                    <div>
                      <SmallHeading
                        small_heading={
                          currency.icon + detailsBill.securityDeposite
                        }
                      />
                    </div>
                  </SpaceBetween>
                ) : null} */}
                      <hr />
                      {service_name === "car" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <LeftHeading left_heading="Total Price" />{" "}
                          </div>
                          <div>
                            <LeftHeading
                              left_heading={
                                currency.icon +
                                Number(
                                  Number(detailsBill.TotalBill) +
                                    Number(selectCost)
                                )
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}
                      {service_name === "home" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <LeftHeading left_heading="Total Price" />{" "}
                          </div>
                          <div>
                            <LeftHeading
                              left_heading={
                                currency.icon +
                                Number(
                                  Number(detailsBill.TotalBill) +
                                    Number(selectCost)
                                )
                              }
                            />
                          </div>
                        </SpaceBetween>
                      ) : null}

                      {service_name === "EXP" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <LeftHeading left_heading="Total Price" />{" "}
                          </div>
                          <div>
                            <LeftHeading
                              left_heading={
                                // {geticon.currency.icon}
                                currency.icon +
                                Number(Number(detailsBill.TotalBill))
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
                              <button className="w-50 btn btn-primary">
                                Book
                              </button>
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
              </React.Fragment>
            )}
          </div>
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

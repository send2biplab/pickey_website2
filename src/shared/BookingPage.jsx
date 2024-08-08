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

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import car_features_classes from "../cars/components/CarFeatures.module.scss";
import "./range_datepicker.css";
import ErrorIcon from "@mui/icons-material/Error";
import { useHistory } from "react-router-dom";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ThumbDownAltIcon from "@mui/icons-material/ThumbDownAlt";
import swal from "sweetalert";

export default function BookingPage(props) {
  const Bookingdate = JSON.parse(
    window.sessionStorage.getItem("SetBookingData")
  );
 // console.log("Bookingdate", JSON.stringify(Bookingdate));
  const [startDate, setStartDate] = useState(
    Bookingdate ? Bookingdate.date.from : null
  );

  const [endDate, setEndDate] = useState(
    Bookingdate ? Bookingdate.date.to : null
  );
  const strtdate = {
    year: moment(startDate).toDate().getFullYear(),
    month: moment(startDate).toDate().getMonth() - 1,
    day: moment(startDate).toDate().getDate(),
  };
  const stdate = moment(strtdate).format("MMMM Do YYYY");
  const dateformat = moment(strtdate).format("DD-MM-YYYY");
  //console.log("dateformat", dateformat);
  const endate = {
    year: moment(endDate).toDate().getFullYear(),
    month: moment(endDate).toDate().getMonth() - 1,
    day: moment(endDate).toDate().getDate(),
  };
  const enddate = moment(endate).format("MMMM Do YYYY");
  const presentDate = new Date();
  const createdDate = dateformat;
  const date1 = presentDate;
  let edf = moment(date1, ["DD-MM-YYYY hh:mm a"])
    .utcOffset(0, false)
    .format("DD-MM-YYYY hh:mm a");
  const date2 = createdDate;
  const fstf = dateformat + " " + Bookingdate.start_time;
  let TotalSeconds1 = moment(fstf, "DD-MM-YYYY hh:mm a")
    .utcOffset(0, false)
    .diff(moment(edf, "DD-MM-YYYY hh:mm a").utcOffset(0, false), "seconds");
  // console.log('TotalSeconds1', TotalSeconds1);
  let hours12 = Math.floor(TotalSeconds1 / 3600);
  //console.log("hours12", hours12);
  const [cancel, setCancel] = useState(hours12);
  const [pallData, setAllData] = useState(0);
 // console.log("pallData", JSON.stringify(pallData));
  const history = useHistory();
  const productId = localStorage.getItem("productId");
  const { dateOfBirth } = JSON.parse(localStorage.getItem("profileData"));
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [loader, setLoader] = useState(false);
  const date123 = new Date();
  const defaultDateFormat = date123.toISOString();
  const birth = getuserProfile?.dateOfBirth || defaultDateFormat;
  const newStTime = stdate[0] + "." + stdate[1];
  const strtnumber = moment(newStTime, ["HH.mm"]).format("hh:mm a");
  const newEdTime = enddate[0] + "." + enddate[1];
  const endnumber = moment(newEdTime, ["HH.mm"]).format("hh:mm a");

  const [perFeesUserCon, setPerUserCon] = useState(true);
  const [insuranceUserCon, setInsuranceUserCon] = useState(true);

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
  const [taxValue, setTaxValue] = useState(0);
  //console.log("taxValue", taxValue);
  const [blockDays, setBlockDays] = useState(0);
  //const pathname = window.location.pathname;
  //const [productData, setProductData] = useState([]);
  const [status, setStatus] = useState(false);
  const [days, setNumberOfDays] = useState(0);
  const [daysMs, setNumberOfDaysMs] = useState(0);
  const [indexx, setIndexs] = useState(0);
  const [selectCost, setCost] = useState(0);
  //console.log("selectCost", selectCost);
  //const [perDayPrice, setPerDayPrice] = useState(0);
  //const [daysValue, setDaysValue] = useState(0);

  const [detailsBill, setBillDetails] = useState({
    tripCost: 0,
    tax: 0,
    taxPersentage:0,
    serviceFee: 0,
    securityDeposite: 0,
    totalPrice: 0,
    insurence: 0,
    youngDriverFee: 0,
    homeClening: 0,
    petFee: 0,
    bookingDays:0,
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

  const token = localStorage.getItem("Authorization");
  let userId = localStorage.getItem("useid");
  //let detailsPageData = localStorage.getItem("bookingDetails");
  
  // const defaultValue = {
  //   from: oldStartdate,
  //   to: oldEnddate,
  // };

  const defaultStart = startDate;
  const defaultEnd = endDate;

  //const [date, setDate] = useState(defaultValue);
  //console.log("date", date);
  // const minDate = {
  //   year: moment().toDate().getFullYear(),
  //   month: moment().toDate().getMonth() + 1,
  //   day: moment().toDate().getDate(),
  // };

  const checkHandler = () => {
    setPerUserCon(!perFeesUserCon)
   
  }

  const checkInsurance = () => {
    setInsuranceUserCon(!insuranceUserCon)
   
  }

  


  const OnBookingConfirm = () => {
    if (days === 0) {
      swal({
        text: " Wrong Input!, Please Select Your Trip Date. ",
      });
      // alert("please select your trip date");
    } else {
      const data = {
        orderDetails: {
          totalCost: Number(detailsBill.TotalBill) + Number(selectCost),
          deposit: detailsBill.securityDeposite,
          daysBookingPrice: detailsBill.tripCost,
          noOfDaysBooking: detailsBill.noOfDaysBooking,
          noOfHoursBooking: detailsBill.noOfHoursBooking,
          noOfMinutesBooking: detailsBill.noOfMinutesBooking,
          bookMilliseconds: detailsBill.bookMilliseconds,
          perDayPrice: price_perday ? price_perday : perhour,
          startDate: detailsBill.newstartDate,
          endDate: detailsBill.newendDate,
         // homeClening: detailsBill.cleaningAmount
           // ? detailsBill.cleaningAmount
          //  : 0,
         // petFee: detailsBill.petFee ? detailsBill.petFee : 0,
          startTime: Bookingdate.start_time,
          endTime: Bookingdate.end_time,
          taxpercentage:detailsBill.taxPersentage
        },
      };
      let adminData = {
        adminPayment: {
          serviceFee: detailsBill.serviceFee,
          adminPay: (detailsBill.tripCost * 10) / 100,
        },
      };
      let hostData = {
        hostPayment: {
          hostPay: (detailsBill.tripCost * 90) / 100,
          insurence: Number(detailsBill.insurence* detailsBill.bookingDays),
          Tax: detailsBill.tax,
          delivery: parseInt(selectCost),
          youngDriver: detailsBill.youngDriverFee,
          petFee: Number(detailsBill.petFee*detailsBill.bookingDays),
          totalHostPay:
            Number((detailsBill.tripCost * 90) / 100 )+
            Number(detailsBill.insurence*detailsBill.bookingDays) +
            Number(detailsBill.petFee*detailsBill.bookingDays) +
            Number(detailsBill.tax) +
            Number(detailsBill.youngDriverFee),
          petConfirmation:perFeesUserCon,
          insuranceConfirmation:insuranceUserCon,
        },
      };
      let hostHomeData = {
        hostPayment: {
          Tax: detailsBill.tax,
          hostPay: (detailsBill.tripCost * 90) / 100,
          homeCleaning: detailsBill.homeClening,
          petFee: detailsBill.petFee,
          totalHostPay:
            (detailsBill.tripCost * 90) / 100 +
            detailsBill.homeClening +
            detailsBill.petFee,
          petConfirmation:perFeesUserCon,
        },
      };

      let hostExpData = {
        hostPayment: {
          Tax: detailsBill.tax,
          hostPay: (detailsBill.tripCost * 90) / 100,
          totalHostPay: Number((detailsBill.tripCost * 90) / 100) +Number(detailsBill.tax),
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


     console.log("========orderData=====",detailsBill.serviceFee)
     console.log("========orderData2=====",Number((detailsBill.tripCost * 10) / 100))


      const adminCommission = Number(detailsBill.serviceFee)+ Number((detailsBill.tripCost * 10) / 100);
      const totalExpHostPay = (detailsBill.tripCost * 90) / 100;

      const totalHostPay =
        (detailsBill.tripCost * 90) / 100 +
             Number(detailsBill.tax)+
            Number(detailsBill.insurence*detailsBill.bookingDays) +
            Number(detailsBill.petFee*detailsBill.bookingDays) +
        detailsBill.youngDriverFee;
      const totalHomeHostPay =
        (detailsBill.tripCost * 90) / 100 +
       Number(detailsBill.homeClening)  +
       Number(detailsBill.petFee*detailsBill.bookingDays);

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
          adminCommission: admin,
          type: service_name,
          startDate: detailsBill.newstartDate,
          endDate: detailsBill.newendDate,
          currency: currency,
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

        });
    }
  };

  useEffect(() => {
    async function fetchMyAPI() {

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
            console.log("resJsonDattaa", JSON.stringify(resJson));

            if (service_name === "car") {
              const picklocation =
                resJson?.data?.[0]?.picupLocation?.[0].cost || 0;
            
              const newDifferenrStart =
                defaultStart.year +
                "/" +
                defaultStart.month +
                "/" +
                defaultStart.day +
                " " +
                defaultStart.hour +
                ":" +
                defaultStart.minute;
              const defaultStartDate = moment(newDifferenrStart).format();
              const newDifferenrEnd =
                defaultEnd.year +
                "/" +
                defaultEnd.month +
                "/" +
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
          

              var ordercost = 0;
              const ordercosttime =
                diffDuration.hours() !== 0 || diffDuration.minutes() !== 0
                  ? 1
                  : 0;
              const orderPrice = diffDuration.days() + ordercosttime;

              console.log("ubk---1--------",diffInDays);
              console.log("ubk---2--------",orderPrice);



              ordercost = orderPrice * resJson.data[0].price_perday;
              // }
              let youngDriverCost = 0;
              if(getAge(birth)!==0)
              {
                if (getAge(birth) < 18 || getAge(birth) <= 25) {
                  youngDriverCost = (ordercost / 100) * 10;
                } else {
                  youngDriverCost = 0;
                }
  
              }
              else{
                youngDriverCost = 0;
              }
            

           
              const instt = resJson.data[0].insuranceAmount
                ? resJson.data[0].insuranceAmount
                : 0;


              const cleaning = resJson.data[0].cleaningAmount
                ? resJson.data[0].cleaningAmount
                : 0;
              
              const petfees = resJson.data[0].petFee=="yes" 
                ? resJson.data[0].petAmount
                : 0;


              const deposittt = ordercost * 1;
              changeSelect(
                resJson.data[0].picupLocation
                  ? resJson.data[0].picupLocation[0].cost
                  : 0,
                0
              );
              const totalBill =
                 Number(ordercost) +
                 Number(instt*orderPrice) +
                 Number(deposittt) +
                 Number(cleaning) +
                 Number(petfees*orderPrice) +
                 Number(youngDriverCost) +
                (ordercost * Number(resJson.data[0].tax)) / 100 +
                (ordercost * 20) / 100;
             console.log("totalBill", totalBill);
              setBillDetails({
                ...detailsBill,
                tripCost: ordercost,
                insurence: instt,
                securityDeposite: deposittt,
                youngDriverFee: youngDriverCost,
                tax: (ordercost * Number(resJson.data[0].tax)) / 100,
                taxPersentage:resJson.data[0].tax,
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
                bookingDays:orderPrice,
                homeClening: cleaning,
                petFee: petfees,
                startTime: strtnumber,
                endTime: endnumber,
              });
              setTaxValue(resJson.data[0].tax);
              setNumberOfDays(diffInDays);
              setNumberOfDaysMs(diffDuration);
              setAllData(resJson.data[0] ? resJson.data[0] : resJson.data);
              setBlockDays(resJson.allBlockDates);
              setStatus(true);
            }
            if (service_name === "home") {
              const newDifferenrStart =
                defaultStart.year +
                "/" +
                defaultStart.month +
                "/" +
                defaultStart.day +
                " " +
                defaultStart.hour +
                ":" +
                defaultStart.minute;
              const defaultStartDate = moment(newDifferenrStart).format();
              const newDifferenrEnd =
                defaultEnd.year +
                "/" +
                defaultEnd.month +
                "/" +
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
          
              var ordercost = 0;
           
              const ordercosttime =
                diffDuration.hours() !== 0 || diffDuration.minutes() !== 0
                  ? 1
                  : 0;
            //  console.log("ordercosttime", ordercosttime);
              const orderPrice = diffDuration.days() + ordercosttime;
            //  console.log("orderPrice", orderPrice);
              ordercost = orderPrice * resJson.data[0].price_perday;
              // }
              // console.log("ordercost", resJson.data[0].price_perday);
              let youngDriverCost = 0;
              if(getAge(birth)!==0)
              {
                if (getAge(birth) < 18 || getAge(birth) <= 25) {
                  youngDriverCost = (ordercost / 100) * 10;
                } else {
                  youngDriverCost = 0;
                }
  
              }
              else{
                youngDriverCost = 0;
              }

              const instt = resJson.data.insuranceAmount
                ? resJson.data.insuranceAmount
                : 0;
              const cleaning = resJson.data[0].cleaningAmount
                ? resJson.data[0].cleaningAmount
                : 0;
              const cpettt = resJson.data[0].petAllowance
                ? resJson.data[0].petAllowance
                : 0;
              const deposittt = ordercost * 1;
              const totalBill =
                Number(ordercost) +
                Number(deposittt) +
                Number(cpettt*orderPrice)+
                Number(cleaning *orderPrice)+
                Number(instt*orderPrice)+
                Number(youngDriverCost) +
                (ordercost * Number(resJson.data[0].tax)) / 100 +
                (ordercost * 20) / 100;
             console.log("totalBill", orderPrice);
             console.log("totalBill", totalBill);
             console.log("totalBill", totalBill);
              setBillDetails({
                ...detailsBill,
                tripCost: ordercost,
                insurence: instt,
                securityDeposite: deposittt,
                youngDriverFee: youngDriverCost,
                tax: (ordercost * Number(resJson?.data?.[0]?.tax)) / 100,
                taxPersentage:resJson.data[0].tax,
                serviceFee: (ordercost * 20) / 100,
                TotalBill: totalBill,
                perDayPrice: resJson.data[0].price_perday
                  ? resJson.data[0].price_perday
                  : 0,
                newstartDate: defaultStartDate,
                newendDate: defaultEndDate,
                noOfDaysBooking: diffDuration.days(),
                noOfHoursBooking: diffDuration.hours(),
                noOfMinutesBooking: diffDuration.minutes(),
                bookMilliseconds: diffDuration.asMilliseconds(),
                homeClening: cleaning,
                bookingDays:orderPrice,
                petFee: cpettt,
                startTime: strtnumber,
                endTime: endnumber,
              });
              setTaxValue(resJson?.data?.[0]?.tax);
              setNumberOfDays(diffInDays);
              setNumberOfDaysMs(diffDuration);
              setAllData(resJson.data[0] ? resJson.data[0] : resJson.data);
              setBlockDays(resJson.allBlockDates);
              setStatus(true);
            }
            if (service_name === "EXP") {
              const newDifferenrStart =
                defaultStart.year +
                "/" +
                defaultStart.month +
                "/" +
                defaultStart.day +
                " " +
                defaultStart.hour +
                ":" +
                defaultStart.minute;
              const defaultStartDate = moment(newDifferenrStart).format();
              const newDifferenrEnd =
                defaultEnd.year +
                "/" +
                defaultEnd.month +
                "/" +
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
         
              var ordercost = 0;

              const ordercosttime =
                diffDuration.hours() + (diffDuration.minutes() !== 0 ? 1 : 0);
              var dayyy = diffDuration.days() * 24;
              ordercost = (dayyy + ordercosttime) * resJson.data[0].perhour;

             
              let youngDriverCost = 0;
              if(getAge(birth)!==0)
              {
                if (getAge(birth) < 18 || getAge(birth) <= 25) {
                  youngDriverCost = (ordercost / 100) * 10;
                } else {
                  youngDriverCost = 0;
                }
  
              }
              else{
                youngDriverCost = 0;
              }
            

     
              const instt = resJson.data[0].insuranceAmount
                ? resJson.data.insuranceAmount
                : 0;
              const cleaning = resJson.data[0].cleaningAmount
                ? resJson.data.cleaningAmount
                : 0;
              const cpettt = resJson.data[0].petAllowance
                ? resJson.data.petAllowance
                : 0;
              const deposittt = ordercost * 1;
              const totalBill =
                ordercost +
                instt +
                deposittt +
                cleaning +
                cpettt +
                youngDriverCost +
                (ordercost * Number(resJson.data[0].tax)) / 100 +
                (ordercost * 20) / 100;
              console.log("totalBill", totalBill);
              console.log("tax------------------",resJson.data[0].tax)
              console.log("tax------------------",ordercost)
              setBillDetails({
                ...detailsBill,
                tripCost: ordercost,
                insurence: instt,
                securityDeposite: deposittt,
                youngDriverFee: youngDriverCost,
                tax: (ordercost * Number(resJson.data[0].tax)) / 100,
                taxPersentage:resJson.data[0].tax,
                serviceFee: (ordercost * 20) / 100,
                TotalBill: totalBill,
                perDayPrice: resJson.data[0].perhour ? resJson.data[0].perhour : 0,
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
              setTaxValue(resJson.data[0].tax);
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
                    <h5 className="pt-2 pb-2"> Your Trip </h5>
                    <div className={booking_page_classes.show_date}>
                      <label htmlFor="trip_start" class="mb-0">
                        Booking Date
                      </label>
                      <h5>
                        {stdate} - {enddate}
                      </h5>
                    </div>
                    <div className={booking_page_classes.trip_view_section}>
                      <div className={booking_page_classes.trip_view}>
                        <label class="mb-0"> Trip Start Time</label>
                        <h5>{Bookingdate.start_time}</h5>
                      </div>

                      <div className={booking_page_classes.trip_view_only}>
                        <label class="mb-0"> Trip End Time</label>
                        <h5>{Bookingdate.end_time}</h5>
                      </div>
                    </div>
                    {cancel > 24 ? (
                      <div className="">
                        <div className={car_features_classes.cancellation_box}>
                          <div>
                            <ThumbUpAltIcon />
                          </div>

                          <div>
                            <h6>Free cancellation</h6>
                            <p className="pt-0">
                              {/* Full refund before 24 Jan, 10:00 AM */}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={car_features_classes.cancellation_box}>
                        <div>
                          <ThumbDownAltIcon />
                        </div>

                        <div>
                          <h6>Cancellation not available for this booking</h6>
                        </div>
                      </div>
                    )}
                  </div>

                  {daysMs === 0 ? null : (
                    <div className={booking_page_classes.booking_card}>
                      <div >
                        <div style={{ textAlignLast: "left" ,width:"100%"}}>
                          <React.Fragment>
                            {/* <SmallHeading small_heading="Your trip:" /> */}
                            <h5 className="pt-2 pb-2"> Your Trip: </h5>
                            {service_name=="car"?
                            
                            <div>
                                  
                            <div style={{ display:"flex"}}>
                              <input style={{width:"20px", marginRight:"10px"}} type="checkbox"
                              
                              checked={perFeesUserCon}
                              onChange={checkHandler}

                              id="petfee" name="petfee" />
                              <>Do you have Pet : Pet Fee ({currency?.icon} {detailsBill?.petFee})</>
                            </div>
                            
                            <div style={{ display:"flex" }}>
                              <input style={{width:"20px", marginRight:"10px"}} type="checkbox" 
                              checked={insuranceUserCon}
                              onChange={checkInsurance}
                              
                              id="insurance" name="insurance" />
                            
                              <>Do you have a Insurance ? Insurance Fees ({currency?.icon} {detailsBill?.insurence}) </>
                             </div>
                            </div> 
                            :null
                          }

                         {service_name=="home"?
                          <div style={{ display:"flex"}}>
                          <input style={{width:"20px", marginRight:"10px"}} type="checkbox"
                          
                          checked={perFeesUserCon}
                          onChange={checkHandler}

                          id="petfee" name="petfee" />
                          <>Do you have Pet : Pet Fee ({currency?.icon} {detailsBill?.petFee})</>
                          </div>
                         :null}

                          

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
                            <SmallHeading
                              small_heading={
                                "Taxes" + " " + "(" + taxValue + "%" + ")"
                              }
                            />{" "}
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
                            <SmallHeading
                              small_heading={
                                "Taxes" + " " + "(" + taxValue + "%" + ")"
                              }
                            />{" "}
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
                            {insuranceUserCon?
                            <SmallHeading
                            small_heading={
                              currency.icon + (detailsBill.insurence * detailsBill.bookingDays)
                            }
                          />
                          :
                          <SmallHeading
                              small_heading={
                                currency.icon + (0)
                              }
                            />
                          }
                            
                          </div>
                        </SpaceBetween>
                      ) : null}

                        {service_name === "car" || service_name === "home" ? (
                        <SpaceBetween>
                          <div>
                            {" "}
                            <SmallHeading small_heading="Pet Fee" />{" "}
                          </div>
                          <div>
                            {perFeesUserCon?
                            <SmallHeading
                            small_heading={
                              currency.icon + (detailsBill.petFee * detailsBill.bookingDays)
                            }
                          />
                          :<SmallHeading
                          small_heading={
                            currency.icon + (0)
                          }
                        />
                           }
                            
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
                                currency.icon + (detailsBill.homeClening * detailsBill.bookingDays)
                              }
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
                                  (Number(detailsBill.TotalBill)
                                  -(perFeesUserCon?0:(detailsBill.petFee * detailsBill.bookingDays))
                                -(insuranceUserCon?0:(detailsBill.insurence * detailsBill.bookingDays)))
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
                               
                                  (Number(detailsBill.TotalBill)
                                  -(perFeesUserCon?0:(detailsBill.petFee * detailsBill.bookingDays))
                                  
                                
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

                      <div className={booking_page_classes.btn_view}>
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

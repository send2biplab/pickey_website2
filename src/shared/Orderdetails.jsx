import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import SpaceBetween from "./SpaceBetween";
import SmallHeading from "./SmallHeading";
import LeftHeading from "./LeftHeading";
import WebService from "../service/WebService";
import SearchNavigation from "./SearchNavigation";
import Footer from "./Footer";
import orderdetails_classes from "./Orderdetails.module.scss";
import { ConfigFile } from "../service/ConfigFile";
import LoadingPage from "../shared/LoadingPage";
import moment from "moment";
import { Link } from "react-router-dom";
import Popup from "reactjs-popup";
import swal from "sweetalert";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarIcon from "@mui/icons-material/Star";
import orderlist_classes from "./Orderlist.module.scss";
import "reactjs-popup/dist/index.css";
import GetAppIcon from "@mui/icons-material/GetApp";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ReactToPrint from "react-to-print";
import { ComponentToPrint } from "./InvoiceCreate";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import car_features_classes from "../cars/components/CarFeatures.module.scss";
import CancelIcon from "@mui/icons-material/Cancel";

import {
  getOrderStateColor,
  getOrderStateTextForCustomer,
} from "../service/MainFunction";
export default function Orderdetails(props) {
  const [getstatus, setStatus] = useState(false);
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  //const componentRef = useRef();

  const pathname = window.location.pathname;
  const productid = pathname.substring(pathname.lastIndexOf("/") + 1);
  const lastPart = window.location.pathname.split("/");
  var parts = lastPart[2].split("/");
  var partItem = parts[0];

  const [getorderData, setOrderData] = useState({});
  console.log("getorderData", JSON.stringify(getorderData));
  // console.log("getorderData", getorderData.receipt_url);
  const {
    _id,
    productId,
    OrderId,
    img,
    otp,
    title,
    carNumber,
    uploadedImage,
    type,
    status,
    orderData,
    currency,
    paymentStatus,
    receipt_url,
  } = getorderData;

 // console.log("orderDataBBBBABAB", JSON.stringify(orderData));
  const presentDate = new Date();
  const createdDate = orderData?.[0]?.orderDetails?.startDate || false;
  const dateTimeAgo = moment(new Date(createdDate)).fromNow();
  const formatedCreateDate = createdDate;
  const date1 = new Date(presentDate);
  const date2 = new Date(formatedCreateDate);
  let startShiftTime = moment(date2, ["DD-MM-YYYY h:mm:ss A"])
    .utcOffset(0, false)
    .format("DD-MM-YYYY hh:mm:ss A");
  let endShiftTime = moment(date1, ["DD-MM-YYYY h:mm:ss A"])
    .utcOffset(0, false)
    .format("DD-MM-YYYY hh:mm:ss A");
  let startShiftTime1 = date2;
  const stf = startShiftTime1;
  const fstf =
    moment(stf).format("DD-MM-YYYY") +
    " " +
    orderData?.[0]?.orderDetails?.startTime;
  let endShiftTime1 = date1;
  const edf = endShiftTime1;
  let TotalSeconds1 = moment(fstf, "DD-MM-YYYY hh:mm a")
    .utcOffset(0, false)
    .diff(moment(edf, "DD-MM-YYYY hh:mm a").utcOffset(0, false), "seconds");
  let hours12 = Math.floor(TotalSeconds1 / 3600);
  console.log("hours12", hours12);
  var secondBetweenTwoDate = Math.abs(
    (endShiftTime1.getTime() - startShiftTime1.getTime()) / 1000
  );
  let TotalSeconds = moment(startShiftTime, "DD-MM-YYYY hh:mm:ss A")
    .utcOffset(0, false)
    .diff(
      moment(endShiftTime, "DD-MM-YYYY hh:mm:ss A").utcOffset(0, false),
      "seconds"
    );
  let hours = Math.floor(TotalSeconds / 3600);
  let minutes = Math.floor((TotalSeconds / 60) % 60);
  useEffect(() => {
    fetchMyAPI();
  }, []);
  const fetchMyAPI = async () => {
    try {
      WebService.GetData(
        `products/getOrderDetailsID?orderId=${partItem}&productID=${productid}`
      )
        .then((res) => res.json())
        .then((resJson) => {
          console.log("====getOrderDetailsID======", resJson);

          if (resJson.status === "success") {
            console.log("resJson", JSON.stringify(resJson.data));
            setOrderData(resJson.data[0]);
            setStatus(true);
          }
        });
    } catch (e) {
      console.log(e);
    }
  };
  const Oncancel = async (e) => {
    console.log("statusgsgsgsg", e);
    try {
      swal({
        title: "Cancel Booking",
        text: "Are You Want To Cancel This Booking?",
        icon: "info",
        // dangerMode: true,
      }).then((willDelete) => {
        if (willDelete) {
          const requestData = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: _id,
              productId: productid,
              status: e,
              type: "User",
            }),
          };
          WebService.PostData("orders/updatestatus", requestData)
            .then((res) => res.json())
            .then((resJson) => {
              console.log("====getOrderDetailsID======", resJson);

              if (resJson.status === "success") {
                fetchMyAPI();
                swal({
                  text: resJson.userMessage,
                  icon: "success",
                }).then((willDelete) => {
                  if (willDelete) {
                    console.log("======34343434========");
                    props.stateChanger(true);
                  }
                });
              } else {
                swal({
                  text: resJson.userMessage,
                  icon: "warning",
                });
              }
            });
     
        }
      });
    } catch (e) {
      console.log(e);
    }
  };


  console.log("orderData.status..", status);
  return (
    <>
      {getstatus ? (
        <Container>
          <SearchNavigation profileData={getuserProfile} />
          <section className={orderdetails_classes.new_suv_container}>
            <div>
              <div className={orderdetails_classes.image_container}>
                <img
                  src={
                    uploadedImage
                      ? ConfigFile.BaseUrl + uploadedImage[0].path
                      : ""
                  }
                  alt=" new suv "
                  className={orderdetails_classes.car_img}
                />{" "}
              </div>
              <div className={car_features_classes.separator_view}>
                <div>
                  <h5 className="pt-2 pl-4">Things to know</h5>
                </div>

                <div className={car_features_classes.separator_container}>
                  <div className={car_features_classes.check_grid}>
                    <div className={car_features_classes.separator}>
                      <h6 className={car_features_classes.check}>check-in</h6>
                      <h5 className={car_features_classes.check_time}>
                        Fri,
                        {moment(
                          orderData[0].orderDetails.startDate != null
                            ? orderData[0].orderDetails.startDate
                            : "no data found"
                        ).format("MMMM DD")}
                      </h5>
                      <h6 className="fst-normal">
                        {orderData[0].orderDetails.startTime != null
                          ? orderData[0].orderDetails.startTime
                          : null}
                      </h6>
                    </div>

                    <div
                      style={{ borderLeftColor: "gray", borderLeftWidth: 1 }}
                    >
                      <h6 className={car_features_classes.check}>check-out</h6>
                      <h5 className={car_features_classes.check_time}>
                        Fri,
                        {moment(
                          orderData[0].orderDetails.endDate != null
                            ? orderData[0].orderDetails.endDate
                            : "no data found"
                        ).format("MMMM DD")}
                      </h5>
                      <h6 className="fst-normal">
                        {orderData[0].orderDetails.endTime != null
                          ? orderData[0].orderDetails.endTime
                          : null}
                      </h6>
                    </div>
                  </div>
                 
                  <div className={car_features_classes.separator_grid}>
                    <h6 className={car_features_classes.check_time}>
                      Safety & property
                    </h6>
                    <p>
                      Carbon monoxide alarm not reported
                      <br />
                      Smoke alarm not reported
                    </p>
                  </div>
                  <div className={car_features_classes.separator_grid}>
                    <h6 className={car_features_classes.check_time}>
                      Cancellation policy
                    </h6>
                    <p>
                      Free cancellation
                      <br />
                      The online booking amount shall be refunded to the
                      Customer through the same mode that used for making the
                      payment for booking.
                      <br />
                      {moment(orderData[0].orderDetails.endDate)
                        .subtract(1, "days")
                        .calendar()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className={orderdetails_classes.booking_card}>
              <div className={orderdetails_classes.content}>
                <h2 style={{ fontFamily: "Lato", marginLeft: "1rem",fontWeight: "bold" }}>
                  Order Details
                </h2>
                <div className={orderdetails_classes.space}>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>Order Id</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {OrderId}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>Title</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {title}
                    
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    {carNumber != null || 0 ? (
                      <h6 className={orderdetails_classes.text}>Car Number</h6>
                    ) : null}
                    <h6 className={orderdetails_classes.text_view}>
                      {carNumber != null || 0 ? carNumber : null}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>
                      Booking Duration
                    </h6>
                    <h6 className={orderdetails_classes.text_view}>


                       {orderData[0].orderDetails.noOfDaysBooking}
                       &nbsp; Days  &nbsp;
                        {orderData[0].orderDetails.noOfHoursBooking}
                        &nbsp; Hour  &nbsp;
                         {orderData[0].orderDetails.noOfMinutesBooking}
                         &nbsp; Min
                    

                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>Order Amount</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {currency.icon}
                      {orderData[0].orderDetails.totalCost}
                      {/* {carData.orderAmount != null
                       ? currency.icon + carData.orderAmount
                       : "no data found"} */}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>
                      Deposit amount
                    </h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {currency.icon}
                      {orderData[0].orderDetails.deposit  == null ? 
                      0
                      :
                      orderData[0].orderDetails.deposit
                      }
                   
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    {orderData[0].orderDetails.perDayPrice != null ? (
                      <h6 className={orderdetails_classes.text}>
                        Per day Price
                      </h6>
                    ) : (
                      <h6 className={orderdetails_classes.text_view}>
                        Per hour Price
                      </h6>
                    )}
                    <h6 className={orderdetails_classes.text_view}>
                      {orderData[0].orderDetails.perDayPrice != null
                        ? currency.icon + orderData[0].orderDetails.perDayPrice
                        : "no data found"}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>Start Date</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {moment(
                        orderData[0].orderDetails.startDate != null
                          ? orderData[0].orderDetails.startDate
                          : "no data found"
                      ).format("MMMM Do YYYY")}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>End Date</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {moment(
                        orderData[0].orderDetails.endDate != null
                          ? orderData[0].orderDetails.endDate
                          : "no data found"
                      ).format("MMMM Do YYYY")}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>Start Time</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {orderData[0].orderDetails.startTime != null
                        ? orderData[0].orderDetails.startTime
                        : "no data found"}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>End Time</h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {orderData[0].orderDetails.endTime != null
                        ? orderData[0].orderDetails.endTime
                        : "no data found"}
                    </h6>
                  </div>
                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>OTP</h6>
                    <h6 className={orderdetails_classes.text_view}>{otp}</h6>
                  </div>

                  <div className={orderdetails_classes.order_separator}>
                    <h6 className={orderdetails_classes.text}>
                      {" "}
                      Payment Status
                    </h6>
                    <h6 className={orderdetails_classes.text_view}>
                      {paymentStatus}
                    </h6>
                  </div>
                  <SpaceBetween>
                    <h6 className={orderdetails_classes.text}>Order Status</h6>

                    <h6 className={orderdetails_classes.text_view}>
                      {getOrderStateTextForCustomer(status)}
                    </h6>
                  </SpaceBetween>
                </div>
              </div>
              <div className={orderdetails_classes.invoice}>
                {receipt_url === undefined ? null : (
                  <a href={receipt_url} target="_blank" rel="noreferrer">
                    <button type="button" className="btn btn-success m-2">
                      Payment receipt
                      <ReceiptLongIcon />
                    </button>
                  </a>
                )}

                {status === "tripEnded" ? (
                  <Link
                    to={{
                      pathname: "/NewInvoice/" + partItem + "/" + productid,
                    }}
                  >
                    <button type="button" className="btn btn-warning m-2">
                      Download Invoice
                      <GetAppIcon />
                    </button>
                  </Link>
                ) : null}
                {hours12 < 24 ? null : (
                  <button
                    className="btn btn-danger m-2"
                    onClick={() => Oncancel("Cancel")}
                    style={{ fontFamily: "sans-serif" }}
                  >
                    {status === "Cancel" ? "Canceled" : "Cancel"}
                    <CancelIcon style={{ paddingLeft: "5px" }} />
                  </button>
                )}
                {status === "tripEnded" ? (
                  <Link to={"/car_details/" + productid}>
                    <div className="my-2 ">
                      <button className={orderdetails_classes.bookagain_btn}>
                        Book again
                      </button>
                    </div>
                  </Link>
                ) : null}
              </div>
            </div>
          </section>
          <Footer />
        </Container>
      ) : (
        <Container>
          <Skeleton width={1150} height={80} />

          <section className="d-flex justify-content-center">
            <Skeleton
              width={600}
              height={300}
              style={{ marginBottom: "2rem" }}
            />
          </section>

          <section className=" d-flex justify-content-between">
            <div className="">
              <Skeleton
                width={500}
                height={50}
                style={{ marginBottom: "1rem" }}
              />

              <Skeleton
                width={500}
                height={50}
                style={{ marginBottom: "1rem" }}
              />

              <Skeleton
                width={500}
                height={50}
                style={{ marginBottom: "1rem" }}
              />
            </div>

            <div className="">
              <Skeleton
                width={500}
                height={50}
                style={{ marginBottom: "1rem" }}
              />
              <Skeleton
                width={500}
                height={50}
                style={{ marginBottom: "1rem" }}
              />
              <Skeleton
                width={500}
                height={50}
                style={{ marginBottom: "1rem" }}
              />
            </div>
          </section>
        </Container>
      )}
    </>
  );
}

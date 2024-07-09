import React, { useState } from "react";
import { Container } from "react-bootstrap";
import WebService from "../service/WebService";
import orderlist_classes from "./Orderlist.module.scss";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ConfigFile } from "../service/ConfigFile";
import moment from "moment";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarIcon from "@mui/icons-material/Star";
import swal from "sweetalert";

import { FaStar } from "react-icons/fa";
import {
  getOrderStateColor,
  getOrderStateTextForCustomer,
} from "../service/MainFunction";
import { useHistory } from "react-router-dom";

import { fontFamily } from "@mui/system";

export default function Orderlist(props) {
  console.log("orderListData", JSON.stringify(props));
  const presentDate = new Date();
  const createdDate =
    props?.pdata?.orderData?.[0]?.orderDetails?.startDate || false;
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
    props?.pdata?.orderData?.[0]?.orderDetails?.startTime;
  let endShiftTime1 = date1;
  const edf = endShiftTime1;
  let TotalSeconds1 = moment(fstf, "DD-MM-YYYY hh:mm a")
    .utcOffset(0, false)
    .diff(moment(edf, "DD-MM-YYYY hh:mm a").utcOffset(0, false), "seconds");
  let hours12 = Math.floor(TotalSeconds1 / 3600);
  console.log("hours24", hours12);
  const {
    _id,
    OrderId,
    title,
    ProductId,
    uploadedImage,
    carNumber,
    currency,
    startDate,
    endDate,
    status,
    paymentStatus,
    otp,
    type,
    hostId,
    userReview,
    orderAmount,
  } = props.pdata;

  const colors = {
    orange: "#FFBA5A",
    grey: "#a9a9a9",
  };

  const [currentValue, setCurrentValue] = useState(0);
  const [hoverValue, setHoverValue] = useState(undefined);
  const [maxRating, setmaxRating] = useState([1, 2, 3, 4, 5]);
  const [payment, setPayment] = useState("");
  const history = useHistory();
  const userid = localStorage.getItem("useid");
  const [rating, setRating] = useState(3);
  const [reviewStatus, setReviewStatus] = useState("");
  const [text, setText] = useState({
    desc: "",
  });

  const stars = Array(5).fill(0);

  const handleClick = (value) => {
    setCurrentValue(value);
  };

  const handleMouseOver = (newHoverValue) => {
    setHoverValue(newHoverValue);
  };

  const handleMouseLeave = () => {
    setHoverValue(undefined);
  };

  const onChangeDesc = (e) => {
    setText({
      ...text,
      desc: e.target.value,
    });
  };

  const CustomRatingBar = () => {
    return (
      <div className={orderlist_classes.star_rting}>
        <div>
          {stars.map((_, index) => {
            return (
              <FaStar
                key={index}
                size={24}
                onClick={() => handleClick(index + 1)}
                onMouseOver={() => handleMouseOver(index + 1)}
                onMouseLeave={handleMouseLeave}
                color={
                  (hoverValue || currentValue) > index
                    ? colors.orange
                    : colors.grey
                }
                style={{
                  marginRight: 10,
                  cursor: "pointer",
                }}
              />
            );
          })}
        </div>
        <div>
          {rating == 0 ? (
            <h6 className="text-danger">Sorry!,Please give your ratings.</h6>
          ) : null}
        </div>
      </div>
    );
  };

  const ChangeOrderStatus = async (e) => {
    // alert("Are you want to Cancel This Order?");

    try {
      swal({
        title: "Cancel Booking",
        text: "Are You Want To Cancel This Booking?",
        icon: "info",
        // dangerMode: true,
      }).then((willDelete) => {
        if (willDelete) {
          const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: _id,
              productId: ProductId,
              status: e,
            }),
          };
          console.log("requestOptions..onAcceptStatus..", requestOptions);
          WebService.PostData("orders/updatestatus", requestOptions)
            .then((response) => response.json())
            .then((responseJson) => {
              if (responseJson.status === "success") {
                swal({
                  text: responseJson.userMessage,
                  icon: "success",
                }).then((willDelete) => {
                  if (willDelete) {
                    console.log("======34343434========");
                    props.stateChanger(true);
                  }
                });
              } else {
                swal({
                  text: responseJson.userMessage,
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

  const OnSendReview = async () => {
    let requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        review: text.desc,
        rating: currentValue,
        productId: ProductId,
        userId: userid,
        hostId: hostId,
        created_at: "",
        userType: "user",
        OrderId: _id,
      }),
    };

    WebService.PostData("orders/addReviewRating", requestOptions)
      .then((response) => response.json())
      .then((responseJson) => {
        console.log("addReviewRating", responseJson);
        if (responseJson.status === "success") {
          swal({
            text: "Success!",
            icon: "success",
          });
        }
      });
  };

  return (
    <Container>
      <div className={orderlist_classes.container}>
        <Card className={orderlist_classes.list_card_view}>
          <Card.Header className={orderlist_classes.hedaer_txt}>
            <h6 style={{ fontStyle: "normal", fontSize: 15,fontWeight:'600', fontFamily:'sans-serif' }}>
              {" "}
              Booking Id . {OrderId}
            </h6>
            <div style={{background:'#dedede',marginLeft:'1rem'}}>
            <h6
              style={{
                // marginLeft: "4rem",
                fontStyle: "normal",
                fontSize: 15,
                color:'#000',
                fontFamily:'sans-serif'
              }}
            >
              {title} {carNumber ? " - " + carNumber : ""}
            </h6>
            </div>
          </Card.Header>
          <Card.Body className={orderlist_classes.flex}>
            <div className="col-xl-2  col-12 align-self-center mr-0">
              <Link
                to={{
                  pathname: "/order_details/" + _id + "/" + ProductId,
                }}
              >
                <div className="col-xl-2 col-12 ">
                  <img
                    src={
                      uploadedImage
                        ? ConfigFile.BaseUrl + uploadedImage[0].path
                        : ""
                    }
                    className={orderlist_classes.profile_img}
                    alt=" new suv "
                  />
                </div>
              </Link>
            </div>
            <div className="col-xl-6  col-12 align-self-center mx-auto px-4">
              <div className="d-flex">
                <p className="col-6 m-0">Order amount</p>
                <p className="col-6 m-0">
                  {currency.icon}
                  {orderAmount}
                </p>
              </div>
              <div className="d-flex">
                <p className="col-6 m-0">Start date</p>
                <p className="col-6 m-0">
                  {moment(startDate)
                    ///.subtract(1, "months")
                    .format("MMMM Do YYYY")}
                </p>
              </div>
              <div className="d-flex">
                <p className="col-6 m-0">End date</p>
                <p className="col-6 m-0">
                  {moment(endDate)
                    // .subtract(1, "months")
                    .format("MMMM Do YYYY")}
                </p>
              </div>
              <div className="d-flex">
                <p className="col-6 m-0">Status</p>
                <p
                  className="col-6 m-0"
                  style={
                    status != "pending" ? { color: "green" } : { color: "red" }
                  }
                >
                  {getOrderStateTextForCustomer(status)}
                </p>
              </div>
              <div className="d-flex">
                <p className="col-6 m-0">Payment Status</p>
                <p
                  className="col-6 m-0"
                  style={
                    paymentStatus === "DONE"
                      ? { color: "green" }
                      : { color: "red" }
                  }
                >
                  {paymentStatus}
                </p>
              </div>
              {paymentStatus === "DONE" ? (
                <div className="d-flex">
                  <p className="col-6 m-0">Start OTP </p>
                  <p
                    className="col-6 m-0"
                    style={
                      paymentStatus === "DONE"
                        ? { color: "green" }
                        : { color: "red" }
                    }
                  >
                    {otp}
                  </p>
                </div>
              ) : null}
            </div>
            <div className={orderlist_classes.order_list_btn}>
              {status === "accepted" && paymentStatus !== "DONE" ? (
                <Link
                  to={{
                    pathname: "/card_payout",
                    id: _id,
                    productId: ProductId,
                    orderId: OrderId,
                    type: type,
                    img: uploadedImage
                      ? ConfigFile.BaseUrl + uploadedImage[0].path
                      : "",
                    title: title,
                  }}
                >
                  <div className={orderlist_classes.list_payout_btn}>
                    <h5
                    >
                      Payment checkout
                    </h5>
                  </div>
                </Link>
              ) : null}

              {hours12 < 24 ? null : (
                <button
                  className={orderlist_classes.payout_reject}
                  onClick={() => ChangeOrderStatus("Cancel")}
                >
                  {status === "Cancel" ? "Canceled" : "Cancel"}
                </button>
              )}
              <Link
                to={{
                  pathname: "/order_details/" + _id + "/" + ProductId,
                }}
              >
                <button className={orderlist_classes.review_btnview}>
                  View Details
                </button>
              </Link>

              {status === "tripEnded" && userReview !== "DONE" ? (
                <Popup
                  contentStyle={{ width: "45%" }}
                  trigger={
                    <button className={orderlist_classes.review_btn}>
                      Review {userReview}
                    </button>
                  }
                  modal
                >
                  <Container className=" mw-100 ">
                    <div className="card-body text-center">
                      <span className="card-title">What is your rate? </span>
                      <CustomRatingBar />
                      <p className="card-text">
                        Plaese share your opininion about the Product.
                      </p>
                      <textarea
                        rows={5}
                        cols={5}
                        className="form-control Large"
                        value={text.desc}
                        onChange={(e) => onChangeDesc(e)}
                        placeholder="Your Review...."
                      />
                      {text.desc.length == 0 ? (
                        <h6 className="text-danger">
                          Sorry! Please give your valuable reviews.
                        </h6>
                      ) : null}
                      {text.desc.length == 0 || rating == 0 ? null : (
                        <div
                          className="btn btn-warning m-4 "
                          onClick={() => OnSendReview()}
                        >
                          Send Review
                        </div>
                      )}
                    </div>
                  </Container>
                </Popup>
              ) : null}
            </div>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}

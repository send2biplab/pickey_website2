import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Footer from "../shared/Footer";
import SearchNavigation from "../shared/SearchNavigation";
import payoutcard_classes from "./PayOutCard.module.scss";
import { ConfigFile } from "../service/ConfigFile";
import orderlist_classes from "./Orderlist.module.scss";
import WebService from "../service/WebService";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function PayOutCard(props) {
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);

  const [getstatus, setStatus] = useState(false);
  if (!props.location.productId) {
    window.location.replace("/listpage");
  }

  const { id } = props.location;

  // 63453ff12971de1ac0c198d9

  // const [state, setState] = useState(props.location);
  const [getorderData, setOrderData] = useState({});

  //var order_id="63453ff12971de1ac0c198d9";

  const {
    productId,
    orderId,
    img,
    title,
    carNumber,
    uploadedImage,
    type,
    status,
    orderData,
    currency,
  } = getorderData;
  // console.log("======orderDetails=s===",icon);

  ///  const {icon}=orderData.currency;
  ///console.log("======asa=s===",orderData);

  // console.log("======asa=s===",icon);

  const token = localStorage.getItem("Authorization");
  const [payment, setPayment] = useState("");
  let profileData = localStorage.getItem("profileData");
  let getUserData = JSON.parse(profileData);

  //var type="car";
  //var order_id="63453ff12971de1ac0c198d9";

  useEffect(() => {
    async function fetchMyAPI() {
      try {
        const requestOptions = {
          method: "GET",
          headers: { Authorization: token },
        };

        WebService.PostData(
          `products/getOrderDetailsID?orderId=${id}`,
          requestOptions,
        )
          .then((response) => response.json())
          .then((resJson) => {
            console.log(
              "====getOrderDetailsID....",
              JSON.stringify(resJson.data[0]),
            );
            setOrderData(resJson.data[0]);
            setStatus(true);
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, []);

  const payStripeNow = () => {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: orderData[0].orderDetails.totalCost,
        img: ConfigFile.BaseUrl + uploadedImage[0].path,
        currency: currency,
        productName: title,
        orderId: getorderData._id,
        emailId: getUserData.email,
      }),
    };

    WebService.PostData("users/createSession", requestOptions)
      .then((response) => response.json())
      .then((response) => {
        setPayment(response);
        console.log("payment refunded data.....", response);
        window.location.replace(response.url);
      });
  };

  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation profileData={getuserProfile} />
          <section className={payoutcard_classes.card_container}>
            <div>
              <div className={payoutcard_classes.chckout_container}>
                <div className="">
                  <h2
                    style={{
                      fontFamily: "sans-serif",
                      color: "black",
                      marginTop: 20,
                      fontWeight:'600'
                    }}
                  >
                    Checkout
                  </h2>
                  <img
                    src={
                      uploadedImage
                        ? ConfigFile.BaseUrl + uploadedImage[0].path
                        : ""
                    }
                    alt="new suv "
                    className={payoutcard_classes.car_img}
                  />
                </div>
                <div className="mt-4">
                  <div className={payoutcard_classes.border_bottom}>
                    <h2
                      style={{
                        fontFamily: "sans-serif",
                        color: "black",
                        fontSize: 22,
                        fontWeight:'600'
                      }}
                    >
                      {title} {carNumber ? " - " + carNumber : ""}
                    </h2>
                  </div>
                  <div className={payoutcard_classes.breakup_container}>
                    <div className={payoutcard_classes.content}>
                      <h2 className={payoutcard_classes.font}>
                        Subtotal ( {orderData[0].orderDetails.noOfDaysBooking}X{" "}
                        {orderData[0].orderDetails.perDayPrice})
                      </h2>

                      <h2 className={payoutcard_classes.font_data}>
                        {currency.icon}
                        {orderData[0].orderDetails.daysBookingPrice}
                      </h2>
                    </div>
                    <div className={payoutcard_classes.content}>
                      <h2 className={payoutcard_classes.font}>
                        Security Deposite
                      </h2>
                      <h2 className={payoutcard_classes.font_data}>
                        {currency.icon}
                        {orderData[0].orderDetails.deposit}
                      </h2>
                    </div>

                    <div className={payoutcard_classes.content}>
                      <h2 className={payoutcard_classes.font}>Taxes (18%)</h2>
                      <h2 className={payoutcard_classes.font_data}>
                        {currency.icon}
                        {orderData[1].adminPayment.Tax}
                        {/* {state.currency.icon} */}
                        {/* {(state.price * state.bookingDay * 18) / 100} */}
                      </h2>
                    </div>
                    <div className={payoutcard_classes.content}>
                      <h2 className={payoutcard_classes.font}>
                        Service fee (20%)
                      </h2>
                      <h2 className={payoutcard_classes.font_data}>
                        {currency.icon}
                        {orderData[1].adminPayment.serviceFee}
                      </h2>
                    </div>
                    {type === "car" ? (
                      <div className={payoutcard_classes.content}>
                        <h2 className={payoutcard_classes.font}>Insurance</h2>
                        <h2 className={payoutcard_classes.font_data}>
                          {currency.icon}
                          {orderData[2].hostPayment.insurence}
                        </h2>
                      </div>
                    ) : null}
                    {type === "home" ? (
                      <div className={payoutcard_classes.content}>
                        <h2 className={payoutcard_classes.font}>
                          Home Cleaning
                        </h2>
                        <h2 className={payoutcard_classes.font_data}>
                          {/* {state.currency.icon} */}
                          {currency.icon}
                          {orderData[2].hostPayment.homeCleaning
                            ? orderData[2].hostPayment.homeCleaning
                            : 0}
                          {/* {state.orderData[2] ? state.orderData[2].hostPayment.homeCleaning :0 } */}
                        </h2>
                      </div>
                    ) : null}
                    {type === "car" ? (
                      <div className={payoutcard_classes.content}>
                        <h2 className={payoutcard_classes.font}>
                          Delivery Cost
                        </h2>
                        <h2 className={payoutcard_classes.font_data}>
                          {currency.icon}
                          {orderData[2].hostPayment.delivery}
                        </h2>
                      </div>
                    ) : null}
                    {type === "car" ? (
                      <div className={payoutcard_classes.content}>
                        <h2 className={payoutcard_classes.font}>
                          Young Driver Fee
                        </h2>
                        <h2 className={payoutcard_classes.font_data}>
                          {currency.icon}
                          {orderData[2].hostPayment.youngDriverFee}
                        </h2>
                      </div>
                    ) : null}

                    {type === "home" ? (
                      <div className={payoutcard_classes.content}>
                        <h2 className={payoutcard_classes.font}>Pet Fee</h2>
                        <h2 className={payoutcard_classes.font_data}>
                          {currency.icon}
                          {orderData[2].hostPayment.petFee
                            ? orderData[2].hostPayment.petFee
                            : 0}
                        </h2>
                      </div>
                    ) : null}

                    {type === "car" ? (
                      <div className={payoutcard_classes.content}>
                        <h2 className={payoutcard_classes.font}>Pet Fee</h2>
                        <h2 className={payoutcard_classes.font_data}>
                          {currency.icon}
                          {orderData[2].hostPayment.petFee
                            ? orderData[2].hostPayment.petFee
                            : 0}
                        </h2>
                      </div>
                    ) : null}

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        paddingTop: 10,
                      }}
                    >
                      <h2 className={payoutcard_classes.font}>Total</h2>
                      {type === "car" ? (
                        <h2 className={payoutcard_classes.font_data}>
                          {currency.icon}
                          {orderData[0].orderDetails.totalCost}
                          {/* {state.price * state.bookingDay+ 
                          (state.price * state.bookingDay * 18) / 100 +
                          (state.price * state.bookingDay * 20) / 100 +
                          (state.orderData[2] ? state.orderData[2].hostPayment.insurence : 0 )+
                          (state.petAmount?state.petAmount: 0)+
                           state.deliveryCost +
                        
                          (state.price * state.bookingDay * 2)  } */}
                        </h2>
                      ) : null}
                      {type === "home" ? (
                        <h2 className={payoutcard_classes.large_font}>
                          {currency.icon}
                          {orderData[0].orderDetails.totalCost}
                          {/* {state.price * state.bookingDay +
                          (state.price * state.bookingDay * 18) / 100 +
                          (state.price * state.bookingDay * 20) / 100 +
                          (state.petAmount?state.petAmount: 0)+

                          state.price * state.bookingDay * 2} */}
                        </h2>
                      ) : null}
                      {type === "EXP" ? (
                        <h2 className={payoutcard_classes.large_font}>
                          {currency.icon}
                          {orderData[0].orderDetails.totalCost}
                          {/* {state.price * state.bookingDay +
                          (state.price * state.bookingDay * 18) / 100 +
                          (state.price * state.bookingDay * 20) / 100 +
                          state.price * state.bookingDay * 2} */}
                        </h2>
                      ) : null}
                    </div>
                  </div>
                  <div className={payoutcard_classes.btn}>
                    <button onClick={payStripeNow}>Proceed To Pay</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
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
}

import React, { useEffect, useState, useRef } from "react";
import { Container } from "react-bootstrap";
import Footer from "../../shared/Footer";
import SearchNavigation from "../../shared/SearchNavigation";
import SuccessPage_classes from "./SuccessPage.module.scss";
import SmallHeading from "../../shared/SmallHeading";
import { Link } from "react-router-dom";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import WebService from "../../service/WebService";
import moment from "moment";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { NoBackpackSharp } from "@mui/icons-material";
import { ConfigFile } from "../../service/ConfigFile";
export default function SuccessPage(props) {

  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const pathname = window.location.pathname;
  const lastItem = pathname.substring(pathname.lastIndexOf("/") + 1);
  const [status, setStatus] = useState(false);
  const [pullData, setAllData] = useState(0);
  console.log("pullData", JSON.stringify(pullData));
  const {
    uploadedImage,
    type,
    OrderId,
    Userfirstname,
    Userlastname,
    orderAmount,
    currency,
    paymentStatus,
    title,
    orderData,
    carNumber,
  } = pullData;
  const delivery = pullData?.orderData || 0;
  //console.log("delivery", JSON.stringify(delivery));


  useEffect(() => {
    async function fetchMyAPI() {
      try {
        WebService.GetData(
          `products/getOrderDetailsID?orderId=${lastItem}`
        )
          .then((res) => res.json())
          .then((resJson) => {
            setAllData(resJson.data[0]);
            setStatus(true);
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, []);

  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation profileData={getuserProfile} />
          <section className={SuccessPage_classes.advertisement_grid}>
            <div className={SuccessPage_classes.content}>
              <img
                src="/succes.png"
                alt="tet editor"
                className={SuccessPage_classes.sucess_img}
              />

              <h5 className={SuccessPage_classes.text} style={{fontSize:'16px'}}>
                Booking was successful, Please wait for the acceptance then Make
                a payment.
              </h5>
            </div>
          </section>
          <div className={SuccessPage_classes.order_confirm_data}>
            <div className="p-2 mx-auto">
              <h5 className={SuccessPage_classes.text}>Booking Id</h5>
              <SmallHeading small_heading={OrderId} />
            </div>

            <div className="p-2 mx-auto">
              <h5 className={SuccessPage_classes.text}>Consumer Name</h5>

              <SmallHeading
                small_heading={Userfirstname + " " + Userlastname}
              />
            </div>

            <div className="p-2 mx-auto">
              <h5 className={SuccessPage_classes.text}>Payment Amount</h5>
              <SmallHeading
                small_heading={
                  `${currency ? currency.icon : ""}` + `${orderAmount}`
                }
              />
            </div>
            <div className="p-2 mx-auto">
              <h5 className={SuccessPage_classes.font}>Payment mode</h5>
              <SmallHeading small_heading={paymentStatus} />
            </div>
          </div>

          <div className={SuccessPage_classes.order_data}>
            <div className="">
              <div className={SuccessPage_classes.order_img}>
                <img
                  src={ConfigFile.BaseUrl + uploadedImage[0].path}
                  alt="tet editor"
                  className="w-100"
                />
              </div>
              <h6>{title}</h6>
              
            </div>
            <div className="">
            <div className={SuccessPage_classes.show_order_details} >
              <div style={{borderRightColor: 'gray', borderRightWidth:'1px',borderRightStyle:'solid',marginRight:'10px'}}>
                <h5 className={SuccessPage_classes.font}>Start date</h5>
                <SmallHeading
                  small_heading={moment(orderData[0].orderDetails.startDate)
                  
                    .format("MMMM Do YYYY")}
                />
                 <SmallHeading
                  small_heading={moment(orderData[0].orderDetails.startDate)
                   
                    .format("h:mm:ssa")}
                />
              </div>
              <div>
                <h5 className={SuccessPage_classes.font}>End date</h5>
                <SmallHeading
                  small_heading={moment(orderData[0].orderDetails.endDate)
                  
                    .format("MMMM Do YYYY")}
                />
                 <SmallHeading
                  small_heading={moment(orderData[0].orderDetails.endDate)
              
                    .format("h:mm:ssa")}
                />
              </div>
            </div>
            <div className={SuccessPage_classes.Details}>
              <Link
                to={{
                  pathname: "/listpage",
                  title: `${title}`,
                }}
              >
                <button
                  type="button"
                  className="btn "
                  style={{ fontFamily: "sans-serif" }}
                >
                  Details
                </button>
              </Link>
            </div>
            </div>

          
            
          </div>
          <div className="p-2 d-flex justify-content-center">
            <FormatQuoteIcon
              fontSize="inherit"
              style={{
                fontSize: "30px",
                transform: "scaleX(-1)",
                mozTransform: "scaleX(-1)",
                webkitTransform: "scaleX(-1)",
                msTransform: "scaleX(-1)",
                marginTop: -10,
                color: "gray",
              }}
            />
            <h6  className={SuccessPage_classes.quote_text}>We value your experince. Thank you for choosing us!</h6>
            <FormatQuoteIcon
              fontSize="inherit"
              style={{
                fontSize: "30px",
                color: "gray",
                marginTop: -10,
              }}
            />
          </div>
          <Footer />
        </Container>
      ) : (
        <section>
          <SkeletonTheme>
            <Skeleton />

            <Skeleton
              width={1100}
              height={100}
              style={{ marginBottom: "1rem" }}
            />

            <Skeleton width={500} />

            <div className="d-flex justify-content-center m-4">
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
            </div>
          </SkeletonTheme>

          <Skeleton
            width={1150}
            height={300}
            style={{ marginBottom: "0.5rem" }}
          />
        </section>
      )}
    </>
  );
}

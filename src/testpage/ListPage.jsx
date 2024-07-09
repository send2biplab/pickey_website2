import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Footer from "../shared/Footer";
import SearchNavigation from "../shared/SearchNavigation";
import test_page_classes from "./TestPage.module.scss";
import "bootstrap/dist/css/bootstrap.css";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import WebService from "../service/WebService";
import Orderlist from "../shared/Orderlist";
import { Link } from "react-router-dom";
import "reactjs-popup/dist/index.css";
import swal from "sweetalert";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
export default function TestPage(props) {
  //console.log("====sssssssssss======",props)
  const [booking, setBooking] = useState([]);
  const [status, setStatus] = useState(false);
  const [click, setClick] = useState("car");
  let user_id = localStorage.getItem("useid");
  const pathname = window.location.pathname;
  const lastItem = pathname.substring(pathname.lastIndexOf("?") + 1);
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [page, setPage] = useState(0);
  const [isFetching, setIsFetching] = useState(false);
  const [isRefresh, setRefresh] = useState(false);
  const token = localStorage.getItem("Authorization");
  useEffect(() => {
    console.log("====sssss3333ssssss======", isRefresh);
    fetchMyAPI();
  }, [click, isRefresh]);
  async function fetchMyAPI() {
    setIsFetching(true);
    console.log("====1211======", user_id);
    const requestOptions = {
      method: "GET",
      headers: { Authorization: token },
    };
    try {
      WebService.PostData(
        `products/getUsersOrders?userId=${user_id}&type=${click}&page=${page}`,
        requestOptions
      )
        .then((res) => res.json())
        .then((resJson) => {
          setBooking(resJson.data);
          setStatus(true);
        });
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation profileData={getuserProfile} />
          <div>
            <ul className={test_page_classes.flex_container}>
              <Tabs activeKey={click} onSelect={(k) => setClick(k)} className={test_page_classes.active_tab} >
                <Tab eventKey="car" title="Car">
                  {booking.length != 0 ? (
                    <div >
                      {booking.map((item, index) => (
                        <Orderlist
                          stateChanger={setRefresh}
                          key={index}
                          pdata={item}
                        />
                      ))}
                      {/* <div className={test_page_classes.load_btn}>
                        <h6
                          style={{
                            textAlign: "center",
                            fontStyle: "normal",
                            fontSize: 15,
                          }}
                        >
                          {" "}
                          Load more{" "}
                        </h6>
                      </div> */}
                    </div>
                  ) : (
                    <div className="">
                      <span className={test_page_classes.test_history}>
                        <img style={{width:350}} src="fablist.png" alt="" />{" "}
                      </span>
                      <div className={test_page_classes.heading}>
                        No Order Yet
                      </div>
                      <div className={test_page_classes.button_tab}>
                        <Link to="/">
                          <button className={test_page_classes.color}>
                            Find a Car
                          </button>
                        </Link>
                        {/* <button className={test_page_classes.color2}>
                          List a Car
                        </button> */}
                      </div>
                    </div>
                  )}
                </Tab>

                <Tab eventKey="home" title="Home" className={test_page_classes.active_tab}>
                  {booking.length != 0 ? (
                    <div className="">
                      {booking.map((item, index) => (
                        <div className="">
                          <Orderlist
                            stateChanger={setRefresh}
                            key={index}
                            pdata={item}
                          />
                        </div>
                      ))}
                      {/* <div className={test_page_classes.load_btn}>
                        <h6
                          style={{
                            textAlign: "center",
                            fontStyle: "normal",
                            fontSize: 15,
                          }}
                        >
                          {" "}
                          Load more{" "}
                        </h6>
                      </div> */}
                    </div>
                  ) : (
                    <div className="">
                      <span className={test_page_classes.test_history}>
                        <img style={{width:350}} src="fablist.png" alt="" />{" "}
                      </span>

                      <div className={test_page_classes.heading}>
                        No Order Yet
                      </div>

                      <div className={test_page_classes.button_tab}>
                        <Link to="/">
                          <button className={test_page_classes.color}>
                            Find a Home
                          </button>
                        </Link>
                        {/* <button className={test_page_classes.color2}>
                          List a Car
                        </button> */}
                      </div>
                    </div>
                  )}
                </Tab>

                <Tab eventKey="EXP" title="Experience" className={test_page_classes.active_tab}>
                  {booking.length != 0 ? (
                    <div className="">
                      {booking.map((item, index) => (
                        <Orderlist
                          stateChanger={setRefresh}
                          key={index}
                          pdata={item}
                        />
                      ))}
                      {/* <div
                        className={test_page_classes.load_btn}
                        onClick={fetchMyAPI}
                      >
                        <h6
                          style={{
                            textAlign: "center",
                            fontStyle: "normal",
                            fontSize: 15,
                          }}
                        >
                          {" "}
                          Load more{" "}
                        </h6>
                      </div> */}
                    </div>
                  ) : (
                    <div className="">
                      <span className={test_page_classes.test_history}>
                        <img style={{width:350}} src="fablist.png" alt="" />{" "}
                      </span>

                      <div className={test_page_classes.heading}>
                        No Order Yet
                      </div>

                      <div className={test_page_classes.button_tab}>
                        <Link to="/">
                          <button className={test_page_classes.color}>
                            Find an Exprience
                          </button>
                        </Link>
                        {/* <button className={test_page_classes.color2}>
                          List a Car
                        </button> */}
                      </div>
                    </div>
                  )}
                </Tab>
              </Tabs>
            </ul>
          </div>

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

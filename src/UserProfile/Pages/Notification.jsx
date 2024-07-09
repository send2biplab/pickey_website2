import React, { useEffect, useState } from "react";



import { Container } from "react-bootstrap";
import Footer from "../../shared/Footer";
import SearchNavigation from "../../shared/SearchNavigation";
import AccountSideNav from "../Component/AccountSideNav";
import NotificationCard from "../../shared/NotificationCard";
import Flex from "../../shared/Flex";
import WebService from "../../service/WebService";
import { ConfigFile } from "../../service/ConfigFile";
import career_classNamees from "./Career.module.scss";

export default function Notification() {
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [notification, setNotification] = useState([]);
  const [loader, setLoader] = useState(false);

  const token = localStorage.getItem("Authorization");
  const userid = localStorage.getItem("useid");

  useEffect(() => {
    async function fetchMyAPI() {
      setLoader(true);
      const requestOptions = {
        method: "GET",
        headers: { "Content-Type": "application/json", Authorization: token },
      //  body: JSON.stringify({ user_id: "customers" }),
      };
      WebService.PostData(`users/getNotificationList?user_id=${userid}&type=customers`, requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("response", JSON.stringify(response));
          if (response.status === "success") {
            setNotification(response.data);
            setLoader(false);
            console.log("aboutus..............", response.data);
          }
          // console.log("aboutus..............", response);
          // ReactDOM.render(setTerms,document.getElementById('root'))
        });
    }
    fetchMyAPI();
  }, []);


  return (
    <>
      <Container>
        <SearchNavigation profileData={getuserProfile} />

         {loader ? (
              <div className={career_classNamees.spinner_div}>
                {/* <Circles
                  height="100"
                  width="100"
                  color="yellow"
                  ariaLabel="circles-loading"
                  wrapperStyle={{}}
                  wrapperClass=""
                  visible={true}
                /> */}
                <img
                  src={ConfigFile.LocalUrl + "./4.gif"}
                  className={career_classNamees.gifImage}
                  // style={{ width: "3rem" }}
                  // alt="search cars "
                />
              </div>
            ) : (

        <Flex>
          <div>
            {" "}
            <AccountSideNav />{" "}
          </div>

          <div>
            {notification.map((data) => {
              return (
                <NotificationCard
                  key={data._id}
                  notification_heading={data.title}
                  notification={data.body}
                  // notification_time={data.notification_time}
                  notification_date={data.notificationDate}
                />
              );
            })}
          </div>
        </Flex>
            )}
        <Footer />
      </Container>
    </>
  );
}

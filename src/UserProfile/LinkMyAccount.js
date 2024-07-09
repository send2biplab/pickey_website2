import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import WebService from "../service/WebService";
import Footer from "../shared/Footer";
import SearchNavigation from "../shared/SearchNavigation";

const LinkMyAccount = (props) => {
  // console.log("lonkProps", JSON.stringify(props.location));
  const pathname = props.location.pathname;
  const pathValue = pathname.split("/");
  const userId = pathValue[2];

  const accountNumber = pathValue[3];

  const [payout, setPayout] = useState(false);

  const [dataSource, setDataSource] = useState("");
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    try {
      if (accountNumber) {
        const requestOptions = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            accountNumber: accountNumber,
            userId: userId,
            userType: "user",
          }),
        };
        console.log("requestOptions", requestOptions.body);
        const response = await WebService.PostData(
          "users/retrieveAccount",
          requestOptions
        );
        const json = await response.json();

        if (json.status === "success") {
          setPayout(json.payoutStatus);
        }
        const userData = localStorage.getItem("profileData");
        const getUserData = JSON.parse(userData);
        const requestData = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: getUserData.token,
          },
          body: JSON.stringify({
            accountNumber: accountNumber,
            userId: userId,
            userType: "host",
          }),
        };

        const responseData = await WebService.PostData(
          "users/linkMyAccount",
          requestData
        );
        const jsonData = await responseData.json();
        console.log("jsonData", jsonData);
        if (jsonData.status === "success") {
          setDataSource(jsonData.data.url);
        }
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <Container>
      <SearchNavigation profileData={getuserProfile} />
      <section>
        {payout ? (
          <div style={{ textAlign: "center" }}>
            <h1>Congratulations</h1>
            <p
              style={{ textAlign: "center", minHeight: "7rem" }}
              className="my-4"
            >
              Your Payout method is Activated.
            </p>
            {/* <Link
              to={{
                pathname: "/Stripe_Account/" + userId + "/" + accountNumber,
              }}
            > */}
            <button
              onClick={() => openInNewTab(dataSource)}
              type="button"
              className="btn  m-4 w-25 p-2"
              style={{
                background: "rgb(13 189 106)",
                color: "#fff",
                width: "30%",
              }}
            >
              Update
            </button>
            {/* </Link> */}
          </div>
        ) : (
          <div style={{ textAlign: "center" }}>
            <h1>Ohh! Action Required</h1>
            <p
              style={{ textAlign: "center", minHeight: "7rem" }}
              className="my-4"
            >
              Your Payout method is Not Activated.
            </p>
            {/* <Link
              to={{
                pathname: "/Stripe_Account/" + userId + "/" + accountNumber,
              }}
            > */}
            <button
              onClick={() => openInNewTab(dataSource)}
              type="button"
              className="btn  m-4  p-2"
              style={{
                background: "rgb(194 27 27)",
                color: "#fff",
                width: "30%",
              }}
            >
              Active Now
            </button>
            {/* </Link> */}
          </div>
        )}
      </section>
      <Footer />
    </Container>
  );
};
export default LinkMyAccount;

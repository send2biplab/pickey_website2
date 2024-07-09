import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import WebService from "../service/WebService";
import SearchNavigation from "../shared/SearchNavigation";
const StripeAccount = (props) => {
  const pathname = props.location.pathname;
  const pathValue = pathname.split("/");
  const userId = pathValue[2];
  const accountNumber = pathValue[3];
  const [dataSource, setDataSource] = useState("");
  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    try {
      const userData = localStorage.getItem("profileData");
      const getUserData = JSON.parse(userData);
      if (accountNumber) {
        const requestOptions = {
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
        const response = await WebService.PostData(
          "users/linkMyAccount",
          requestOptions
        );
        const json = await response.json();
        if (json.status === "success") {
          setDataSource(json.data.url);
        }
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <Container>
      <SearchNavigation />

      <button
        onClick={() => openInNewTab(dataSource)}
        type="button"
        className="btn btn-warning m-4 w-25 p-2"
      >
        open your account
      </button>
    </Container>
  );
};
export default StripeAccount;

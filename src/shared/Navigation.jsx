import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import navigation_classes from "./Navigation.module.scss";
import { Navbar, Container } from "react-bootstrap";
import Autocomplete from "react-google-autocomplete";
import GlobalState from "../service/GlobalState";
import { useHookstate, useState as useHookState } from "@hookstate/core";

//const token= localStorage.getItem('authToken');
//const isAuthenticated= localStorage.getItem('isAuthenticated');
export default function Navigation(props) {
  const [locationInput, setLocationInput] = useState([]);

  const [isAuthenticated, setAuthenticated] = useState(false);
  const userid = localStorage.getItem("useid");
  const { BookingLocation } = useHookstate(GlobalState);

  useEffect(() => {
    setAuthenticated(props.loginstatus);
  }, []);
  //   console.log("carName.21212..",isAuthenticated);

  const Data = BookingLocation.get(JSON.stringify(locationInput));
  //  console.log('6767787485',Data.formatted_address)

  //  let serviceType = localStorage.getItem('bookingDetails');
  //  let getserviceData = JSON.parse(serviceType);
  // console.log('getdetailsPageData',getserviceData.bookingDetails.location.formatted_address);

  return (
    <>
      <nav className={navigation_classes.nav_links_container}>
        <Navbar bg="transpirint" expand="lg" >
          <Container>
            <Link to="/car">
              {" "}
              <Navbar.Brand>
                {" "}
                <img
                  className={navigation_classes.pickey}
                  src="./Color logo - no background.png"
                  alt=" pickey "
                />{" "}
              </Navbar.Brand>{" "}
            </Link>
            <div className={navigation_classes.view_field}>
              {props.locatioData.length === 0
                ? null
                : props.locatioData[0].formatted_address}
            </div>
            {/* :
                    <div className={navigation_classes.view_field}>{getserviceData.bookingDetails.location.formatted_address}</div>
                    } */}
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <div className={navigation_classes.nav_ul_container}>
                <ul>
                  <li className={navigation_classes.became_a_host_btn}>
                    <Link to="/became_a_host_form">
                       Become a host </Link>
                  </li>
                  {!isAuthenticated ? (
                    <li>
                      {" "}
                      <Link className="header_links" to="/LogIn">
                        {" "}
                        Sign in{" "}
                      </Link>{" "}
                    </li>
                  ) : null}
                  {!isAuthenticated ? (
                    <li>
                      {" "}
                      <Link className="header_links" to="/sign_up">
                        {" "}
                        Register{" "}
                      </Link>{" "}
                    </li>
                  ) : null}
                  {!userid ? null : (
                    <li>
                      {" "}
                      <Link to="/user_profile">
                        {" "}
                        <img
                          className={navigation_classes.user_profile}
                          src="./user_1_png.png"
                          alt=" user profile "
                        />{" "}
                      </Link>{" "}
                    </li>
                  )}
                </ul>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </nav>
    </>
  );
}

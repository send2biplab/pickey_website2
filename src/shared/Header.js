import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import navigation_classes from "../shared/Navigation.module.scss";
import { Navbar, Container } from "react-bootstrap";
import Autocomplete from "react-google-autocomplete";
import GlobalState from "../service/GlobalState";
import { useHookstate, useState as useHookState } from "@hookstate/core";
import Person2Icon from "@mui/icons-material/Person2";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ProfilePictureCopy from "../../src/shared/ProfilePicturecopy";
import { ConfigFile } from "../service/ConfigFile";
import LoginIcon from '@mui/icons-material/Login';
import HowToRegIcon from '@mui/icons-material/HowToReg';
// ../../src/shared/ProfilePicturecopy
//const token= localStorage.getItem('authToken');
//const isAuthenticated= localStorage.getItem('isAuthenticated');
export default function Header(props) {
  console.log("HeaderProps", JSON.stringify(props));
  const isAuthenticated = localStorage.getItem("Authorization");
  // const loginStatus = JSON.parse(isAuthenticated);
  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    // const token = localStorage.getItem("Authorization");
    // const getToken = JSON.parse(token);
    // console.log("getToken", getToken);
  };
  return (
    <>
      <nav className={navigation_classes.nav_links_container}>
        <Navbar bg="transpirint" expand="lg">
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
            {props.location != false ?
            (
              <div className={navigation_classes.view_field}>
              <LocationOnIcon />
              {props.location ? props.location : null}
            </div>
            ):null}
            

            {/* :
                    <div className={navigation_classes.view_field}>{getserviceData.bookingDetails.location.formatted_address}</div>
                    } */}
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <div className={navigation_classes.nav_ul_container}>
                <ul style={{ paddingLeft: "0px", }}>
                  <li className={navigation_classes.became_a_host_btn}>
                  <Link to="/became_a_host_form"  className={navigation_classes.header_links}>
                  <div> <Person2Icon/></div>
                  <div>  Become a host </div>
                    </Link>{" "}
                  </li>
                  {/* {!isAuthenticated ? ( */}
                  {isAuthenticated ? null : (
                  <li>
                    {" "}
                    
                      <React.Fragment>
                        <Link
                          className={navigation_classes.header_links}
                          to="/LogIn"
                        >
                          <div><LoginIcon/></div>
                          {" "}
                          <div> Sign in{" "}</div>
                        </Link>{" "}
                      </React.Fragment>
                  </li>
                   )}
                  {isAuthenticated ? (
                  <li>
                      <React.Fragment>
                        <Link
                          className={navigation_classes.header_links}
                          to="/Favourite_list"
                        >
                          <div><FavoriteIcon/></div>
                          {" "}
                          <div> Favorites{" "}</div>
                        </Link>{" "}
                      </React.Fragment>
                  </li>
                  ) : null}

                  {isAuthenticated ? null : (
                    <li>
                      {" "}
                      <Link
                        className={navigation_classes.header_links}
                        to="/sign_up"
                      >
                         <div>  <HowToRegIcon/></div>
                    
                      
                        {" "}
                        <div>Register</div> {" "}
                      </Link>{" "}
                    </li>
                  )}
                  {isAuthenticated ? (
                  <li>
                      <React.Fragment>
                        <Link
                          className={navigation_classes.header_links}
                          to="/user_profile"
                        >
                          <div>
                          {props?.profile?.path ? (
                            <ProfilePictureCopy
                              proFileImg={
                                ConfigFile.BaseUrl + props.profile.path
                              }
                            />
                          ) : (
                            <AccountCircleIcon />
                          )}
                         </div>
                         <div>Account</div>
                          
                        </Link>
                      </React.Fragment>
                  </li>
                  ) : null}
                </ul>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </nav>
    </>
  );
}

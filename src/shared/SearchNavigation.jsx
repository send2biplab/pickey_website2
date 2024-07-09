import React from "react";

import { Link } from "react-router-dom";

import search_nav_classes from "./SearchNavigation.module.scss";

import { Navbar, Container } from "react-bootstrap";

import { ConfigFile } from "../service/ConfigFile";

import Person2Icon from "@mui/icons-material/Person2";

import FavoriteIcon from "@mui/icons-material/Favorite";
import ProfilePictureCopy from "../../src/shared/ProfilePicturecopy";
// ../../shared/ProfilePicturecopy
import ListIcon from "@mui/icons-material/List";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import profile_picture_classes from "./ProfilePicture.module.scss";

export default function SearchNavigation(props) {
  let checkLoginStatus = localStorage.getItem("isAuthenticated");
  const loginStatus = JSON.parse(checkLoginStatus);

  return (
    <>
      {checkLoginStatus == "true" ? (
        <nav className={search_nav_classes.nav_links_container}>
          <Navbar bg="transpirint" expand="lg">
            <Container className={search_nav_classes.tab_view}>
              <Link to="/car">
                {" "}
                <Navbar.Brand>
                  {" "}
                  <img
                    className={search_nav_classes.pickey}
                    src={ConfigFile.LocalUrl + "color_logo.png"}
                    alt=" pickey "
                  />{" "}
                </Navbar.Brand>{" "}
              </Link>
              <Navbar.Toggle
                aria-controls="basic-navbar-nav"
                className={search_nav_classes.nav_ul_navbar}
              />
              <Navbar.Collapse
                id="basic-navbar-nav"
                className={search_nav_classes.navbar_responsive}
              >
                <div className={search_nav_classes.nav_ul_container}>
                  <ul>
                    <li className={search_nav_classes.became_a_host_btn}>
                      <Link
                        to="/became_a_host_form"
                        className={search_nav_classes.navbutton_link}
                      >
                        <div>
                          <Person2Icon />
                        </div>
                        <div className={search_nav_classes.navbutton_text}>
                          Become a host{" "}
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/listpage"
                        className={search_nav_classes.navbutton_link}
                      >
                        <div>
                          <ListIcon />
                        </div>
                        <div className={search_nav_classes.navbutton_text}>
                          Bookings
                        </div>
                      </Link>{" "}
                    </li>
                    {loginStatus ? (
                      <li>
                        <Link
                          className={search_nav_classes.navbutton_link}
                          to="/Favourite_list"
                          // className={search_nav_classes.navbutton_link}
                        >
                          <div>
                            <FavoriteIcon />
                          </div>
                          <div className={search_nav_classes.navbutton_text}>
                            Favorites
                          </div>
                        </Link>
                      </li>
                    ) : null}
                    {loginStatus ? (
                      <li>
                        <Link
                          to="/user_profile"
                          className={search_nav_classes.navbutton_link}
                        >
                          {" "}
                          {/* <img
                            className={search_nav_classes.user_profile}
                            src={ConfigFile.LocalUrl + "user_1_png.png"}
                            alt=" user profile "
                          /> */}
                          {props?.profileData?.profilePic?.path ? (
                            <div>
                              <img
                                className={
                                  profile_picture_classes.filter_profile_imgCopy
                                }
                                src={
                                  ConfigFile.BaseUrl +
                                  props.profileData.profilePic.path
                                }
                                // alt={props.user_name}
                                onError={({ currentTarget }) => {
                                  currentTarget.onerror = null;
                                  currentTarget.src = "/user_1_png.png";
                                }}
                              />
                            </div>
                          ) : (
                            <div>
                              {" "}
                              <AccountCircleIcon />{" "}
                            </div>
                          )}
                          <div className={search_nav_classes.navbutton_text}>
                            {" "}
                            Account{" "}
                          </div>
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                </div>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </nav>
      ) : (
        <nav className={search_nav_classes.nav_links_container}>
          <Navbar bg="transpirint" expand="lg">
            <Container>
              <Link to="/car">
                {" "}
                <Navbar.Brand>
                  {" "}
                  <img
                    className={search_nav_classes.pickey}
                    src={ConfigFile.LocalUrl + "color_logo.png"}
                    alt=" pickey "
                  />{" "}
                </Navbar.Brand>{" "}
              </Link>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <div className={search_nav_classes.nav_ul_container}>
                  <ul>
                    {/* <li>
                      {" "}
                      <input
                        type="text"
                        placeholder="City,Airport,Address or hotel"
                      />{" "}
                      <img
                        src={ConfigFile.LocalUrl + "search_png.png"}
                        alt="City,Airport,Address or hotel"
                      />{" "}
                    </li> */}
                    <li className={search_nav_classes.became_a_host_btn}>
                      <Link
                        to="/became_a_host_form"
                        className={search_nav_classes.navbutton_link}
                      >
                        <div>
                          <Person2Icon />
                        </div>
                        <div>Become a host </div>
                      </Link>{" "}
                    </li>
                    <li>
                      {" "}
                      <Link
                        to="/LogIn"
                        className={search_nav_classes.navbutton_link}
                      >
                        <div>Sign in </div>
                      </Link>{" "}
                    </li>
                    <li>
                      {" "}
                      <Link
                        to="/sign_up"
                        className={search_nav_classes.navbutton_link}
                      >
                        <div>Register</div>
                      </Link>{" "}
                    </li>
                  </ul>
                </div>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </nav>
      )}
    </>
  );
}

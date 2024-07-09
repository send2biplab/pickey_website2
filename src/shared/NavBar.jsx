import React from "react";

import { Navbar, Nav, Container } from "react-bootstrap";

import TwoColumn from "./TwoColumn";

import filter_navigation_classes from "./FlterNavigation.module.scss";
import navigation_classes from "../shared/Navigation.module.scss";

import { ConfigFile } from "../service/ConfigFile";

import { Link } from "react-router-dom";

import navbar_classes from "./NavBar.module.scss";

export default function NavBar() {
  let checkLoginStatus = localStorage.getItem("isAuthenticated");
  const loginChack = JSON.parse(checkLoginStatus);
  console.log("loginChack", loginChack);
  return (
    <>
      {loginChack ? (
        <Navbar
          bg="#fff"
          expand="lg"
          className={filter_navigation_classes.filter_navigation}
        >
          <Container>
            <Navbar.Brand href="/car">
              {" "}
              <img
                className={filter_navigation_classes.pickey}
                src={ConfigFile.LocalUrl + "color_logo.png"}
                alt="pickey"
              />{" "}
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <div>
                <ul className={navbar_classes.nav_ul_container}>
                  <li className={navbar_classes.became_a_host_btn}>
                    {" "}
                    <Link to="/became_a_host_form"> Become a host </Link>{" "}
                  </li>

                  <li>
                    {" "}
                    {loginChack ? null : (
                      <Link className="header_links" to="/LogIn">
                        {" "}
                        Sign in{" "}
                      </Link>
                    )}
                  </li>

                  <li>
                    {" "}
                    <Link className="header_links" to="/sign_up">
                      {" "}
                      Register{" "}
                    </Link>{" "}
                  </li>
                  <li>
                    {" "}
                    <Link to="/user_profile">
                      {" "}
                      <img
                        style={{ height: 30, width: 30 }}
                        src="./user_1_png.png"
                        alt=" user profile "
                      />{" "}
                    </Link>{" "}
                  </li>
                </ul>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      ) : (
        <Navbar
          bg="#fff"
          expand="lg"
          className={filter_navigation_classes.filter_navigation}
        >
          <Navbar.Brand href="/car">
            {" "}
            <img
              className={filter_navigation_classes.pickey}
              src={ConfigFile.LocalUrl + "color_logo.png"}
              alt="pickey"
            />{" "}
          </Navbar.Brand>
          <Navbar.Collapse
            id="basic-navbar-nav "
            className={filter_navigation_classes.user_logo}
          >
            <Nav className="me-auto">
              <form className={filter_navigation_classes.flter_navigation_form}>
                <div>
                  <Link to="/user_profile">
                    <img
                      src={ConfigFile.LocalUrl + "user_1_png.png"}
                      alt=" search cars "
                    />
                  </Link>
                </div>
              </form>
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      )}
    </>
  );
}

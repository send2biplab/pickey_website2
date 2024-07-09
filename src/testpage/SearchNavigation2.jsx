import React, { useState } from "react";

import { Link } from "react-router-dom";

import search_nav_classes from "./SearchNavigation2.module.scss";

import { Navbar, Container } from "react-bootstrap";

export default function SearchNavigation() {
  const userid = localStorage.getItem("useid");

  return (
    <>
      <nav className={search_nav_classes.nav_links_container}>
        <Navbar bg="transpirint" expand="lg">
          <Container>
            <Link to="/car">
              {" "}
              <Navbar.Brand>
                {" "}
                <img
                  className={search_nav_classes.pickey}
                  src="./pickey_png.png"
                  alt=" pickey "
                />{" "}
              </Navbar.Brand>{" "}
            </Link>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <div className={search_nav_classes.nav_ul_container}>
                <ul>
                  <li>
                   
                  </li>
                  <li className={search_nav_classes.became_a_host_btn}>
                    {" "}
                    <Link to="/became_a_host_form"> Become a host </Link>{" "}
                  </li>
                  {!userid ? (
                    <li>
                      {" "}
                      <Link to="/"> Sign in </Link>{" "}
                    </li>
                  ) : null}
                  {!userid ? (
                    <li>
                      {" "}
                      <Link to="/sign_up"> Register </Link>{" "}
                    </li>
                  ) : null}
                  {userid ? (
                    <li>
                      {" "}
                      <Link to="/listpage"> Trip </Link>{" "}
                    </li>
                  ) : null}
                  {userid ? (
                    <li>
                      {" "}
                      <Link to="/user_profile">
                        {" "}
                        <img
                          className={search_nav_classes.user_profile}
                          src="./user_1_png.png"
                          alt=" user profile "
                        />{" "}
                      </Link>{" "}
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

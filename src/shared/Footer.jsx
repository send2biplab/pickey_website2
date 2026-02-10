import React from "react";

import { Link } from "react-router-dom";

import footer_classes from "./Footer.module.scss";

import { Container } from "react-bootstrap";

import { ConfigFile } from "../service/ConfigFile";

import FacebookIcon from "@mui/icons-material/Facebook";

import InstagramIcon from "@mui/icons-material/Instagram";

import TwitterIcon from "@mui/icons-material/Twitter";

import YouTubeIcon from "@mui/icons-material/YouTube";

export default function Footer() {
  return (
    <>
      <section className={footer_classes.footer_container}>
        <Container>
          <div className={footer_classes.footer_flex}>
            <div className={footer_classes.footer_grid_container}>
              <div>
                {" "}
                <img
                  src={ConfigFile.LocalUrl + "pickey_png.png"}
                  alt=" app name or logo "
                />{" "}
              </div>
              <div className="d-flex">
                <FacebookIcon className={footer_classes.icon_style} />
                <InstagramIcon className={footer_classes.icon_style} />
                <TwitterIcon className={footer_classes.icon_style} />
                <YouTubeIcon className={footer_classes.icon_style} />
              </div>
            </div>

            <div className={footer_classes.footer_grid}>
              <div className={footer_classes.left_align}>
                <ul>
                  <Link to="/about">
                    {" "}
                    <li> About Us </li>{" "}
                  </Link>
                </ul>
                <ul>
                  <Link to="/privacy">
                    {" "}
                    <li> Terms & Policy </li>{" "}
                  </Link>
                </ul>
                <ul>
                  <Link to="/support">
                    {" "}
                    <li> Support </li>{" "}
                  </Link>
                </ul>
                <ul>
                  <Link to="/career">
                    {" "}
                    <li> Career </li>{" "}
                  </Link>
                </ul>
              </div>
              <div className={footer_classes.footer_flex_container}>
                <div className={footer_classes.get_it_container}>
                  <Link to="/">
                    <div className={footer_classes.store}>
                      <img
                        src={ConfigFile.LocalUrl + "play_store_png.png"}
                        alt=" Get Pickey app from google play store "
                      />
                    </div>
                  </Link>
                </div>
                <div className={footer_classes.get_it_container}>
                  <Link to="/">
                    <div className={footer_classes.store}>
                      <img
                        src={ConfigFile.LocalUrl + "app_store_png.png"}
                        alt=" get pickey app from app iphone app store "
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <section>
            {/* <h2>© Pickey Powered by ENTERX INC. ALL RIGHTS RESERVED. </h2> */}
          </section>
        </Container>
      </section>
    </>
  );
}

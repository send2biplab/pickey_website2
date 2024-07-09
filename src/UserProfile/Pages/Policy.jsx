
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import NavBar from "../../shared/NavBar";

import { Container } from "react-bootstrap";

import { ConfigFile } from "../../service/ConfigFile";

import Footer from "../../shared/Footer";

//import Advertisement from "../../shared/Advertisement";

import terms_classNamees from "./Terms.module.scss";

import PinDropIcon from "@mui/icons-material/PinDrop";

import EmailIcon from "@mui/icons-material/Email";

import PhoneIcon from "@mui/icons-material/Phone";
import SearchNavigation from "../../shared/SearchNavigation";
//import TawkTo from 'tawkto-react'
export default function Terms(props) {
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);

  useEffect(() => {
    
   // var tawk = new TawkTo('63689c95b0d6371309cda6aa', '522bdac557895e1ea90f6b21bde6e7b7ec89f815')

    // tawk.onStatusChange((status) => 
    // {
    //     console.log("status",status)
    // })

}, [])
  return (
    <>
      <Container>
        <section>
          <SearchNavigation profileData={getuserProfile} />

          <div className="mb-3">
            <div>
              <img
                className="w-100 h-75 d-inline-block"
                src={ConfigFile.LocalUrl + "contact-banner.jpg"}
                alt="book this car"
              />

              <h2 className="card-text text-center text-xl text-white mt-4">
                Contact Us
              </h2>

              <p>
                In publishing and graphic design, Lorem ipsum is a placeholder
                text commonly used to demonstrate the visual form of a document
                or a typeface without relying on meaningful content. Lorem ipsum
                may be used as a placeholder before final copy is available.
              </p>
            </div>
          </div>

          <div className="m-2">
            <div className="row">
              <div className="col-md-4 col-12">
                <div className="imgAbt container">
                  <div>
                    <ul className="mt-4">
                      <li className="d-flex my-4">
                        <PinDropIcon className={terms_classNamees.svg} />
                        <p className="my-0">San Francisco, CA 94126, USA</p>
                      </li>

                      <li className="d-flex my-4">
                        <PhoneIcon />
                        <p className="my-0">+ 01 234 567 89</p>
                      </li>

                      <li className="d-flex my-4">
                        <EmailIcon />
                        <p className="my-0">info@pickey.app</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-md-6 p-4 container card col-12">
                <form>
                  <h2 className="card-text text-sm ">Send Message</h2>
                  <div className="mb-3 mt-3">
                    <label for="exampleInputName" className="form-label">
                      Full name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      aria-describedby="name"
                    />
                  </div>
                  <div className="mb-3 mt-3">
                    <label for="exampleInputEmail1" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="exampleInputEmail1"
                      aria-describedby="emailHelp"
                    />
                    <div id="emailHelp" className="form-text">
                      We'll never share your email with anyone else.
                    </div>
                  </div>

                  <div className="mb-3 mt-3">
                    <label for="exampleInputEmail1" className="form-label">
                      Description
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="exampleInputEmail1"
                      aria-describedby="description"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>

          <Footer />
        </section>
      </Container>
    </>
  );
}

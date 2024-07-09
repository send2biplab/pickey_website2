import React from "react";
import { Container } from "react-bootstrap";
import Footer from "../../shared/Footer";

import AllCars from "../components/AllCars";
import SearchNavigation from "../../shared/SearchNavigation";
const allApiData = []; //to be copid
export default function CarList(props) {
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const userid = localStorage.getItem("useid");
  const token = localStorage.getItem("Authorization");

  return (
    <>
      <Container>
        <section className="white">
          <SearchNavigation profileData={getuserProfile} />
          <AllCars />
      
          <Footer />
        </section>
      </Container>
    </>
  );
}

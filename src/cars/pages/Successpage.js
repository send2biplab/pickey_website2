import React, {  useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import WebService from "../../service/WebService";
import Footer from "../../shared/Footer";
import SearchNavigation from "../../shared/SearchNavigation";
import { Container } from "react-bootstrap";

const SuccessFullPage = () => {
  console.log("SuccessFullPage.....");
  const location = useLocation();
  const sessionId = location.search.replace("?session_id=", "");
  useEffect(() => {
    async function fetchMyAPI() {
      try {
        let requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            session_id: sessionId,
          }),
        };
        WebService.PostData("users/retriveSession", requestOptions)
          .then((response) => response.json())
          .then((resJson) => {
            //  console.log("success....", resJson);
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, []);

  return (
    <section>
      <Container>
    <SearchNavigation />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 50,
          borderColor: "#000",
          borderWidth: 3,
        }}
      >
        <div
          style={{
            height: 150,
            width: 150,
            
          }}
        >
          <img
            src="./succes.png"
            alt=""
            style={{
              height: 150,
              width: 150,
              
            }}
          />
        </div>
      </div>

      <div  style={{marginBottom: 50}}>
        <h1 style={{ textAlign: "center", marginTop: 10 }}>
        <h1>Success</h1> 
        <p style= {{ textAlign: "center"}}>We received your purchase request;<br/> we'll be in touch shortly!</p>
       
       
       </h1>
       <div style= {{ textAlign: "center"}}>
            <Link
              to={{
                pathname: "/listpage",
               
              }}
            >
              <button
                type="button"
                className="btn btn-warning"
                style={{ fontFamily: "Lato" }}
              >
                Details
              </button>
            </Link>

            <span>&nbsp;&nbsp;</span>
            <Link
              to={{
                pathname: "/",
               
              }}
            >
              <button
                type="button"
                className="btn btn-warning"
                style={{ fontFamily: "Lato" }}
              >
                Home
              </button>
            </Link>
          </div>
      </div>
      <Footer />
      </Container>
    </section>
  );
};
export default SuccessFullPage;

import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Footer from "../../shared/Footer";
import SearchNavigation from "../../shared/SearchNavigation";
import { Container } from "react-bootstrap";
const Canceled = () => {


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
            src="./failure.png"
            alt=""
            style={{
              height: 150,
              width: 150,
              
            }}
          />
        </div>
      </div>

      <div style={{marginBottom: 50}}>
        <h1 style={{ textAlign: "center", marginTop: 10 }}>
        <h1>Payment Failed</h1> 
        <p style= {{ textAlign: "center"}}>Your payment was not successfully processed. <br/>  Please contact our customer support.</p>
       
       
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
export default Canceled;

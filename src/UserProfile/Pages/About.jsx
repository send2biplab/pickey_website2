import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { ConfigFile } from "../../service/ConfigFile";
import Footer from "../../shared/Footer";
import WebService from "../../service/WebService";
import SearchNavigation from "../../shared/SearchNavigation";
import about_classNamees from "./About.module.scss";

export default function About() {
  const [terms, setTerms] = useState({});
  const [loader, setLoader] = useState(false);

  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  useEffect(() => {
    async function fetchMyAPI() {
      setLoader(true);
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageName: "aboutus" }),
      };
      WebService.PostData("homepage/cmslist", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("response", JSON.stringify(response));
          if (response.status === "success") {
            setTerms(response.data[0]);
            setLoader(false);
          }
    
        });
    }
    fetchMyAPI();
  }, []);


  return (
    <>
      <Container>
        <section>

          <SearchNavigation profileData={getuserProfile} />
          <React.Fragment>
            {loader ? (
              <div className={about_classNamees.spinner_div}>
              
                <img
                  src={ConfigFile.LocalUrl + "./4.gif"}
                  className={about_classNamees.gifImage}
                 
                />
              </div>
              ) : (
              <React.Fragment>
                <div className="container m-2">
                  <div className="card bg-dark text-white border-0">
                    <img
                      className="card-img"
                      src="about-banner.png"
                      alt="Card image"
                    />
                    <div className="card-img-overlay ">
                      <h2 className={about_classNamees.about_us}>ABOUT US</h2>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                   
                      <div
                        dangerouslySetInnerHTML={{
                          __html: terms.description,
                        }}
                      ></div>
                    </div>
                    <div className="col-md-5 mt-4">
                      <div className={about_classNamees.img_position}>
                        <img src="pet_friendly_car.png" />
                      </div>
                    </div>
                  </div>
                </div>
                <Footer />
              </React.Fragment>
            )}
          </React.Fragment>
        </section>
      </Container>
    </>
  );
}

import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import NavBar from "../../shared/NavBar";

import { Container } from "react-bootstrap";

import { ConfigFile } from "../../service/ConfigFile";

import Footer from "../../shared/Footer";

import WebService from "../../service/WebService";
import SearchNavigation from "../../shared/SearchNavigation";
import { Audio, Circles } from "react-loader-spinner";

import Card from "@material-ui/core/Card";
import CardActionArea from "@material-ui/core/CardActionArea";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import CardMedia from "@material-ui/core/CardMedia";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";
import Modal from "react-bootstrap/Modal";
//import Advertisement from "../../shared/Advertisement";
import career_classNamees from "./Career.module.scss";
export default function Career() {
  const [terms, setTerms] = useState([]);
  const [loader, setLoader] = useState(false);
  const [selectedFile, setSelectedFile] = useState({});
  console.log("selectedFile", JSON.stringify(selectedFile));
  const [profiledata, setProfileData] = useState({});
  const userid = localStorage.getItem("useid");
  const token = localStorage.getItem("Authorization");
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);

  const [show, setShow] = useState(false);
  const [title, setTitle] = useState();
  const [jobdesc, setJobDesc] = useState();

  useEffect(() => {
    async function fetchMyAPI() {
      setLoader(true);
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "jobs" }),
      };
      WebService.PostData("products/common_getdata", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("response", JSON.stringify(response));
          if (response.status === "success") {
            setTerms(response.data);
            setLoader(false);
            console.log("aboutus..............", response.data);
          }
          // console.log("aboutus..............", response);

          // ReactDOM.render(setTerms,document.getElementById('root'))
        });
    }
    fetchMyAPI();
  }, []);

  const showPopup = (item) => {
    setShow(true)
    console.log("asdasdasda",""+item);
    console.log("asdasdasda",""+item.jobTitle);
    setTitle(item.jobTitle)
    setJobDesc(item.description)
  }

  // const myElement = terms.description;

  // console.log('myElement',myElement)

  return (
    <>
      <Container>
        <section>
          {/* <NavBar /> */}
          <SearchNavigation profileData={getuserProfile} />
          <React.Fragment>
            {loader ? (
              <div className={career_classNamees.spinner_div}>
                {/* <Circles
                  height="100"
                  width="100"
                  color="yellow"
                  ariaLabel="circles-loading"
                  wrapperStyle={{}}
                  wrapperClass=""
                  visible={true}
                /> */}
                <img
                  src={ConfigFile.LocalUrl + "./4.gif"}
                  className={career_classNamees.gifImage}
                  // style={{ width: "3rem" }}
                  // alt="search cars "
                />
              </div>
            ) : (
              // <div>
              //   <img
              //     src={ConfigFile.LocalUrl + './4.gif'}
              //     style={{ width: "3rem" }}
              //     // alt="search cars "
              //   />
              // </div>
              <React.Fragment>
                <div className="container m-2">
                  <div className="card bg-dark text-white border-0">
                    <img
                      className="card-img"
                      src="career_banner.png"
                      alt="Card image"
                    />
                    <div className="card-img-overlay ">
                      {/* <h2 className={about_classNamees.about_us}>ABOUT US</h2> */}
                    </div>
                  </div>
                  <div className="row">
                    <h1 className="m-4">Career</h1>

                    <div className=" col-md-12" style={{ display: "contents" }}>
                      {terms.map((item) => (
                        <div className="col-md-4" style={{ padding: "10px" }}>
                          <Card>
                            <CardActionArea>
                              {/* <img src={ConfigFile.BaseUrl+'uploads/' + item} alt="Image_Host" /> */}
                              <CardMedia
                                component="img"
                                alt="Contemplative Reptile"
                                height="140"
                                image={
                                  ConfigFile.BaseUrl + item?.image?.path ||
                                  "noimage.png"
                                }
                                title="Contemplative Reptile"
                              />
                              <CardContent>
                                <Typography
                                  gutterBottom
                                  variant="h5"
                                  component="h2"
                                >
                                  {item.jobTitle}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="textSecondary"
                                  component="p"
                                >
                                  <div
                                    dangerouslySetInnerHTML={{
                                      __html: item.description.slice(0,300)+" ...",
                                    }}
                                  ></div>
                                </Typography>
                              </CardContent>
                            </CardActionArea>
                            <CardActions>
                              <Button
                                size="small"
                                color="primary"
                                // onClick={() => handleShow()}
                                onClick={() => showPopup(item)}
                              >
                                Learn More
                              </Button>
                            </CardActions>
                          </Card>
                        </div>
                      ))}
                    </div>
                    <Modal
                      show={show}
                      onHide={() => setShow(false)}
                      // dialogClassName="modal-90w"
                      aria-labelledby="example-custom-modal-styling-title"
                    >
                      <Modal.Header closeButton>
                        <Modal.Title id="example-custom-modal-styling-title">
                         {title}
                        </Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                             <div
                                    dangerouslySetInnerHTML={{
                                      __html: jobdesc,
                                    }}
                                  ></div>
                      </Modal.Body>
                    </Modal>
                    {/* <div className="col-md-6">
                   
                     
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
                    </div> */}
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

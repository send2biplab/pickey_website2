import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Container } from "react-bootstrap";
import { Button, Form, InputGroup } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import becomeAhost_form_classes from "./BecomeAHost_form.module.scss";
import SearchNavigation from "../../shared/SearchNavigation";
import Footer from "../../shared/Footer";
import WebService from "../../service/WebService";
import swal from "sweetalert";
import { useHistory } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Skeleton from "react-loading-skeleton";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "react-loading-skeleton/dist/skeleton.css";
import { ConfigFile } from "../../service/ConfigFile";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

// export default function BecameAHost_form(props)
const BecameAHost_form = (props) => {
  const [checked, setChecked] = useState("male");
  const history = useHistory();
  const [validated, setValidated] = useState(false);
  const [currency, setCurrency] = useState([]);
  const [status, setStatus] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [update, setUpdate] = useState(true);
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);

  const [stepone, setStepOne] = useState([]);
  const [steptwo, setStepTwo] = useState([]);
  const [stepthree, setStepThree] = useState([]);
  const [stepfour, setStepFour] = useState([]);
  const [stepfive, setStepFive] = useState([]);
  const [stepsix, setStepSix] = useState([]);
  const [stepseven, setStepSeven] = useState([]);

  const [data, setData] = useState({
    first_name: "",
    last_name: "",
    mail_id: "",
    phone_no: "",
    address: "",
    city: "",
    id_no: "",
    zipcode: "",
    state_code: "",
    currency: "",
    country: "",
    password: "",
    fileupload: "",
  });
  // console.log("data", data);
  var settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 800,
    arrows: false,
  };

  const handleChange = (e) => {
   
    setChecked(e.target.id);
  };
  const setfirstname = (e) => {
    setData({
      ...data,
      first_name: e.target.value,
    });
  };

  const setlastname = (e) => {
    setData({
      ...data,
      last_name: e.target.value,
    });
  };
  const setmailId = (e) => {

    setData({
      ...data,
      mail_id: e.target.value,
    });
  };
  const setphoneNo = (e) => {
    setData({
      ...data,
      phone_no: e.target.value,
    });
  };
  const setpassword = (e) => {

    setData({
      ...data,
      password: e.target.value,
    });
  };

  const setaddress = (e) => {

    setData({
      ...data,
      address: e.target.value,
    });
  };

  const setcountry = (e) => {

    setData({
      ...data,
      country: e.target.value,
    });
  };

  const setcurrency = (e) => {

    setData({
      ...data,
      currency: currency[e.target.value],
    });
  };

  const setcity = (e) => {

    setData({
      ...data,
      city: e.target.value,
    });
  };
  const setzipcode = (e) => {

    setData({
      ...data,
      zipcode: e.target.value,
    });
  };
  const fileUpload = (e) => {
    setData({
      ...data,
      fileupload: e.target.value,
    });
  };

  const setId = (e) => {
    setData({
      ...data,
      id_no: e.target.value,
    });
  };

  const setStatecode = (e) => {
    setData({
      ...data,
      state_code: e.target.value,
    });
  };

  const togglePassword = (e) => {
    if (showPassword) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  };

  useEffect(() => {

    _becomehostForm();
  }, []);

  const _becomehostForm = () => {
    try {
      let requestOptions = {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      };
      WebService.GetData("homepage/become_hostapi", requestOptions)
        .then((response) => response.json())
        .then((resJson) => {
          if (resJson.status === "success") {
            for (let i = 0; i < resJson.data.length; i++) {
              const step1Data = [];
              const step2Data = [];
              const step3Data = [];
              const step4Data = [];
              const step5Data = [];
              const step6Data = [];
              const step7Data = [];
              if (resJson?.data?.[i]?.step == "1") {
                step1Data.push({
                  title: resJson?.data?.[i]?.title,
                  apk: resJson?.data?.[i]?.apk,
                  description: resJson?.data?.[i]?.description,
                  step1image: resJson?.data?.[i]?.step1image,
                });
                setStepOne(step1Data);
              } else if (resJson?.data?.[i]?.step == "2") {
                step2Data.push({
                  banner: resJson?.data?.[i]?.banner,
                });
                setStepTwo(step2Data);
              } else if (resJson?.data?.[i]?.step == "3") {
                step3Data.push({
                  titl: resJson?.data?.[i]?.titl,
                  description3: resJson?.data?.[i]?.description3,
                  title3: resJson?.data?.[i]?.title3,
                });
                setStepThree(step3Data);
              } else if (resJson?.data?.[i]?.step == "4") {
                step4Data.push({
                  step1title: resJson?.data?.[i]?.step1title,
                  step1desc: resJson?.data?.[i]?.step1desc,
                  step2title: resJson?.data?.[i]?.step2title,
                  step2desc: resJson?.data?.[i]?.step2desc,
                  step3title: resJson?.data?.[i]?.step3title,
                  step3desc: resJson?.data?.[i]?.step3desc,
                });
                setStepFour(step4Data);
              } else if (resJson?.data?.[i]?.step == "5") {
                step5Data.push({
                  earn: resJson?.data?.[i]?.earn,
                  title5: resJson?.data?.[i]?.title5,
                  desc5: resJson?.data?.[i]?.desc5,
                  earn1st: resJson?.data?.[i]?.earn1st,
                });
                setStepFive(step5Data);
              } else if (resJson?.data?.[i]?.step == "6") {
                step6Data.push({
                  title1car: resJson?.data?.[i]?.title1car,
                  desc1car: resJson?.data?.[i]?.desc1car,
                  title2car: resJson?.data?.[i]?.title2car,
                  desc2car: resJson?.data?.[i]?.desc2car,
                  title3car: resJson?.data?.[i]?.title3car,
                  desc3car: resJson?.data?.[i]?.desc3car,
                  title5car: resJson?.data?.[i]?.title5car,
                  desc5car: resJson?.data?.[i]?.desc5car,
                  title7car: resJson?.data?.[i]?.title7car,
                  desc7car: resJson?.data?.[i]?.desc7car,
                  title9car: resJson?.data?.[i]?.title9car,
                  desc9car: resJson?.data?.[i]?.desc9car,
                });
                setStepSix(step6Data);
              } else if (resJson?.data?.[i]?.step == "7") {
                step7Data.push({
                  title7: resJson?.data?.[i]?.title7,
                  step71image: resJson?.data?.[i]?.step71image,
                  title71: resJson?.data?.[i]?.title71,
                  desc71: resJson?.data?.[i]?.desc71,
                  step72image: resJson?.data?.[i]?.step72image,
                  title72: resJson?.data?.[i]?.title72,
                  desc72: resJson?.data?.[i]?.desc72,
                  step73image: resJson?.data?.[i]?.step73image,
                  title73: resJson?.data?.[i]?.title73,
                  desc73: resJson?.data?.[i]?.desc73,
                });
                setStepSeven(step7Data);
              }
            }

            setStatus(true);

          }
        });
    } catch (e) {
      console.log(e);
    }
  };

  const dataStorage = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
    let requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: data.first_name,
        lastName: data.last_name,
        phone: data.phone_no,
        email: data.mail_id,
        address: data.address,
        city: data.city,
        stateId: data.state_code,
        zip: data.zipcode,
        gender: checked,
        orderCount: 0,
        password: data.password,
        beacomeHost: false,
        country: data.country,
        currency: data.currency,
        userType: "host",
        status: "DEACTIVE",
      }),
    };
    // console.log("requestOptions...", requestOptions);
    WebService.PostData("users/becomeAHost", requestOptions)
      .then((response) => response.json())
      .then((resJson) => {
        // console.log("HostData....", resJson);
        if (resJson.message === "Resgister successfully") {
          swal({
            title: "Success",
            text: resJson.message,
            icon: "success",
            dangerMode: true,
          }).then((willDelete) => {
            if (willDelete) {
              history.push({ pathname: "/" });
            }
          });
        } else {
          swal({
            text: resJson.message,
          });
        }
      });
  };

  return (
    <>
      {status ? (
        <Container fluid>
          <SearchNavigation profileData={getuserProfile} />
          {update === true ? (
            <Container>
              <div
                className={becomeAhost_form_classes.row}
                // style={{ display: "flex" }}
              >
                <div className="col-md-8 col-12">
                  <div className={becomeAhost_form_classes.text_container}>
                    <h1 className={becomeAhost_form_classes.text}>
                      {stepone?.[0]?.title}
                    </h1>
                    <h6 className={becomeAhost_form_classes.para_contain}>
                      {stepone?.[0]?.description}
                    </h6>
                    <div className={becomeAhost_form_classes.button_content}>
                      <div>
                        <h6>Download Our App</h6>
                      </div>
                      <div>
                        <FileDownloadIcon />
                      </div>
                    </div>
                    <div className="d-flex">
                      <img
                        // src={ConfigFile.ImageBaseUrl + stepone?.[0]?.step1image}
                        src={ConfigFile.LocalUrl + "play_store_png.png"}
                        className={becomeAhost_form_classes.download_image}
                        alt=" new suv "
                      />
                      {/* {console.log(
                        "step1imagebbb",
                        ConfigFile.BaseUrl+'uploads/' + stepone?.[0]?.step1image
                      )} */}
                      <img
                        src={ConfigFile.LocalUrl + "play_store_png.png"}
                        className={becomeAhost_form_classes.download_image}
                        alt=" new suv "
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="col-md-4 col-12 p-4"
                  style={{ textAlignLast: "center" }}
                >
                  {/* {banner.map((item,index)=>( */}
                  <div className={becomeAhost_form_classes.header_img}>
                    <img
                      src={ConfigFile.BaseUrl+'uploads/' + stepone?.[0]?.step1image}
                      alt=" new suv "
                    />
                    <h6>Download Our App</h6>
                  </div>
                  {/* ))} */}
                </div>
              </div>
              <div className={becomeAhost_form_classes.image_conatiner}>
                <Slider {...settings}>
                  {steptwo?.[0]?.banner.map((item, index) => (
                    <div key={index}>
                      <img src={ConfigFile.BaseUrl+'uploads/' + item} alt="Image_Host" />
                      {/* <img
                    src={ConfigFile.LocalUrl + "./become_a_host_image.png"}
                    alt="Image_Host"
                  /> */}
                    </div>
                  ))}
                </Slider>
              </div>
              <div className={becomeAhost_form_classes.text_field}>
                <h1>{stepthree?.[0]?.title3}</h1>
                <p>{stepthree?.[0]?.description3}</p>
                <div className={becomeAhost_form_classes.button}>
                  <h6>Get Started</h6>
                  <div className={becomeAhost_form_classes.circle}>
                    <ArrowForwardIcon />
                  </div>
                </div>
              </div>
              <div className={becomeAhost_form_classes.sharing_section}>
                <h1>Start Sharing with Simple Steps</h1>
                <div className={becomeAhost_form_classes.sharing_grid_view}>
                  <div className={becomeAhost_form_classes.grid_item}>
                    <div className={becomeAhost_form_classes.circle_border}>
                      <h1>1</h1>
                    </div>
                    <h1>{stepfour?.[0]?.step1title}</h1>
                    <p>{stepfour?.[0]?.step1desc}</p>
                  </div>
                  <div className={becomeAhost_form_classes.grid_item}>
                    <div className={becomeAhost_form_classes.circle_border}>
                      <h1>2</h1>
                    </div>
                    <h1>{stepfour?.[0]?.step2title}</h1>
                    <p>{stepfour?.[0]?.step2desc}</p>
                  </div>
                  <div className={becomeAhost_form_classes.grid_item}>
                    <div className={becomeAhost_form_classes.circle_border}>
                      <h1>3</h1>
                    </div>
                    <h1> {stepfour?.[0]?.step3title}</h1>
                    <p>{stepfour?.[0]?.step3desc}</p>
                  </div>
                </div>
              </div>
              <div className={becomeAhost_form_classes.discover_section}>
                <div className="">
                  <Slider {...settings}>
                    {stepfive?.[0]?.earn.map((item, index) => (
                      <div key={index}>
                        <img
                          src={ConfigFile.BaseUrl+'uploads/' + item}
                          alt="Image_Host"
                        />
                      </div>
                    ))}
                  </Slider>
                </div>
                <div
                  className={becomeAhost_form_classes.discover_text_container}
                >
                  <h1>{stepfive?.[0]?.title5}</h1>
                  <p>{stepfive?.[0]?.desc5}</p>
                </div>
              </div>

              <div className={becomeAhost_form_classes.income_field}>
                <div className="">
                  <div className={becomeAhost_form_classes.income_content}>
                    <h1 className={becomeAhost_form_classes.header}>
                      Car Income
                    </h1>
                    <div className="p-2">
                      <h1>{stepsix?.[0]?.title1car}</h1>
                      <p>{stepsix?.[0]?.desc1car}</p>
                    </div>
                    <div className="p-2">
                      <h1>{stepsix?.[0]?.title2car}</h1>
                      <p>{stepsix?.[0]?.desc2car}</p>
                    </div>
                  </div>
                  <div className={becomeAhost_form_classes.income_content}>
                    <h1 className={becomeAhost_form_classes.header}>
                      Home Income
                    </h1>
                    <div className="p-2">
                      <h1>{stepsix?.[0]?.title3car}</h1>
                      <p>{stepsix?.[0]?.desc3car}</p>
                    </div>
                    <div className="p-2">
                      <h1>{stepsix?.[0]?.title5car}</h1>
                      <p>{stepsix?.[0]?.desc5car}</p>
                    </div>
                  </div>
                  <div className={becomeAhost_form_classes.income_content}>
                    <h1 className={becomeAhost_form_classes.header}>
                      Experience Income
                    </h1>
                    <div className="p-2">
                      <h1>{stepsix?.[0]?.title7car}</h1>
                      <p>{stepsix?.[0]?.desc7car}</p>
                    </div>
                    <div className="p-2">
                      <h1>{stepsix?.[0]?.title9car}</h1>
                      <p>{stepsix?.[0]?.desc9car}</p>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "center" }}>
                  <img
                    src={ConfigFile.BaseUrl+'uploads/' + stepfive?.[0]?.earn1st}
                    alt="Image_Host"
                    style={{ width: "90%" }}
                  />
                </div>
              </div>
              <div className={becomeAhost_form_classes.infrastructure_section}>
                <h1>{stepseven?.[0]?.title7}</h1>
                <div className={becomeAhost_form_classes.section_grid}>
                  <div className={becomeAhost_form_classes.section_container}>
                    <img
                      src={ConfigFile.BaseUrl+'uploads/' + stepseven?.[0]?.step71image}
                      alt="Image_Host"
                    />
                    <h1 className={becomeAhost_form_classes.section_txt}>
                      {stepseven?.[0]?.title71}
                    </h1>
                    <p>{stepseven?.[0]?.desc71}</p>
                  </div>

                  <div className={becomeAhost_form_classes.section_container}>
                    <img
                      src={ConfigFile.BaseUrl+'uploads/' + stepseven?.[0]?.step72image}
                      alt="Image_Host"
                    />
                    <h1 className={becomeAhost_form_classes.section_txt}>
                      {stepseven?.[0]?.title72}
                    </h1>
                    <p>{stepseven?.[0]?.desc72}</p>
                  </div>
                  <div className={becomeAhost_form_classes.section_container}>
                    <img
                      src={ConfigFile.BaseUrl+'uploads/' + stepseven?.[0]?.step72image}
                      alt="Image_Host"
                    />
                    <h1 className={becomeAhost_form_classes.section_txt}>
                      {stepseven?.[0]?.title73}
                    </h1>
                    <p>{stepseven?.[0]?.desc73}</p>
                  </div>
                </div>
              </div>
              {/* <div className={becomeAhost_form_classes.query_box}>
                <h6>Need more Info!</h6>
               
                <div className={becomeAhost_form_classes.button}>
                  <h6>Click Here</h6>
                </div>
              
              </div> */}
            </Container>
          ) : (
            <div className={becomeAhost_form_classes.form_container}>
              <Form onSubmit={dataStorage} noValidate validated={validated}>
                <Row className="mb-3">
                  <Form.Group as={Col}>
                    <Form.Label>First Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="First Name"
                      required
                      onChange={(e) => setfirstname(e)}
                      value={data.first_name}
                    />
                    {data.first_name.length < 3 ? (
                      <span className="text-danger">Enter First Name</span>
                    ) : null}
                  </Form.Group>
                  <Form.Group as={Col}>
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Last Name"
                      required
                      onChange={(e) => setlastname(e)}
                      value={data.last_name}
                    />
                    {data.last_name.length < 3 ? (
                      <span className="text-danger">Enter Last Name</span>
                    ) : null}
                  </Form.Group>
                </Row>
                <Row className="mb-3">
                  <Form.Group as={Col} controlId="formGridEmail">
                    <Form.Label>Email id</Form.Label>
                    <Form.Control
                      type="email "
                      placeholder="Email id"
                      name="email_id"
                      required
                      onChange={(e) => setmailId(e)}
                      value={data.mail_id}
                    />
                    {data.mail_id.length < 8 &&
                    data.mail_id !==
                      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/ ? (
                      <span className="text-danger">Enter Email id</span>
                    ) : null}
                  </Form.Group>
                  <Form.Group as={Col} controlId="formGridPhone">
                    <Form.Label>Phone No</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Mobile no"
                      name="phone_number"
                      required
                      onChange={(e) => setphoneNo(e)}
                      value={data.phone_no}
                    />
                    {data.phone_no.length < 9 ? (
                      <span className="text-danger">Enter valid phone no</span>
                    ) : null}
                  </Form.Group>
                </Row>

                <Form.Group as={Col} controlId="formGridPassword">
                  <Form.Label>Password</Form.Label>
                  <div className="d-flex border">
                    <Form.Control
                      name="password"
                      placeholder=" Enter Password"
                      className="w-100 border-0"
                      required
                      onChange={(e) => setpassword(e)}
                      value={data.password}
                      type={showPassword ? "text" : "password"}
                    />
                    <button type="button" onClick={(e) => togglePassword(e)}>
                      {showPassword ? (
                        <RemoveRedEyeIcon style={{ color: "gray" }} />
                      ) : (
                        <VisibilityOffIcon style={{ color: "gray" }} />
                      )}
                    </button>
                  </div>
                  {data.password.length < 5 ? (
                    <span className="text-danger">Enter strong password</span>
                  ) : null}
                </Form.Group>
                {/* <div className={becomeAhost_form_classes.help_block}>Minimum of 6 characters</div> */}

                <Row className="mt-2">
                  <Form.Label>Gender</Form.Label>

                  <Form.Group className="col-4 ">
                    <Form.Check
                      checked={checked === "male"}
                      id="male"
                      label="Male"
                      onChange={handleChange}
                      value="male"
                    />
                  </Form.Group>

                  <Form.Group className="col-4">
                    <Form.Check
                      checked={checked === "female"}
                      id="female"
                      label="Female"
                      value="female"
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Row>

                <Form.Group className="mt-2" controlId="formGridAddress2">
                  <Form.Label>Address </Form.Label>
                  <Form.Control
                    placeholder="Apartment, studio, or floor"
                    required
                    onChange={(e) => setaddress(e)}
                    value={data.address}
                  />
                  {data.address.length < 5 ? (
                    <span className="text-danger">
                      Enter location / address
                    </span>
                  ) : null}
                </Form.Group>

                <Row className="mt-2">
                  <Form.Group as={Col} controlId="formGridCity">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      placeholder="city"
                      required
                      onChange={(e) => setcity(e)}
                      value={data.city}
                    />
                    {data.city.length < 4 ? (
                      <span className="text-danger">Enter city name</span>
                    ) : null}
                  </Form.Group>

                  <Form.Group as={Col} controlId="formGridState">
                    <Form.Label>State</Form.Label>
                    <Form.Control
                      placeholder="StateCode"
                      required
                      onChange={(e) => setStatecode(e)}
                      value={data.state_code}
                    />
                    {data.state_code.length < 3 ? (
                      <span className="text-danger">Enter statecode</span>
                    ) : null}
                  </Form.Group>

                  <Form.Group as={Col} controlId="formGridZip">
                    <Form.Label>Zip</Form.Label>
                    <Form.Control
                      placeholder="zipcode"
                      required
                      onChange={(e) => setzipcode(e)}
                      value={data.zipcode}
                    />
                    {data.zipcode.length < 6 ? (
                      <span className="text-danger">Enter zipcode</span>
                    ) : null}
                  </Form.Group>
                </Row>

                <Row className="mt-2">
                  <Form.Group as={Col} controlId="formGridCity">
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                      placeholder="country"
                      required
                      onChange={(e) => setcountry(e)}
                      value={data.country}
                    />
                    {data.country.length < 3 ? (
                      <span className="text-danger">Enter country name</span>
                    ) : null}
                  </Form.Group>

                  <Form.Group as={Col} controlId="formGridCurrency">
                    <Form.Label>Currency</Form.Label>
                    <Form.Control as="select" onChange={(e) => setcurrency(e)}>
                      <option value="0">Select currency</option>
                      {currency.map((item, index) => (
                        <option key={index} value={index}>
                          {item.currencyName}
                          {item.icon}
                        </option>
                      ))}
                    </Form.Control>
                    {data.currency === 0 ? (
                      <span className="text-danger">Select currency</span>
                    ) : null}
                  </Form.Group>
                </Row>

                <Row className="mt-3">
                  <Form.Group as={Col} controlId="formGridAddress2">
                    <Form.Label>Enter Govt Issued Photo Id.</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Govt Id"
                      required
                      onChange={(e) => setId(e)}
                      value={data.id_no}
                    />
                    {data.id_no.length < 4 ? (
                      <span className="text-danger">Enter Govt Id No</span>
                    ) : null}
                  </Form.Group>

                  <Form.Group as={Col}>
                    <label className="form-label" for="customFile">
                      File Upload
                    </label>

                    <input
                      type="file"
                      className="form-control"
                      id="customFile"
                      required
                      value={data.fileupload}
                      onChange={(e) => fileUpload(e)}
                    />

                    {data.fileupload.length === 0 ? (
                      <span className="text-danger">Choose a file</span>
                    ) : null}
                  </Form.Group>
                </Row>

                <Row className="mt-3">
                  <Form.Group as={Col} controlId="formGridAddress2">
                    <Form.Label>Enter Driving License Id.</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Driving License"
                      required
                      onChange={(e) => setId(e)}
                      value={data.id_no}
                    />
                    {data.id_no.length < 4 ? (
                      <span className="text-danger">
                        Enter Driving License Id
                      </span>
                    ) : null}
                  </Form.Group>

                  <Form.Group as={Col}>
                    <label className="form-label" for="customFile">
                      File Upload
                    </label>

                    <input
                      type="file"
                      className="form-control"
                      id="customFile"
                      required
                      value={data.fileupload}
                      onChange={(e) => fileUpload(e)}
                    />

                    {data.fileupload.length === 0 ? (
                      <span className="text-danger">Choose a file</span>
                    ) : null}
                  </Form.Group>
                </Row>

                <Row className="mt-3">
                  <Form.Group as={Col} controlId="formGridAddress2">
                    <Form.Label>Enter Vehicle/Home Ownership Proof</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Vehicle/Home Ownership Proof"
                      required
                      onChange={(e) => setId(e)}
                      value={data.id_no}
                    />
                    {data.id_no.length < 4 ? (
                      <span className="text-danger">
                        Enter Vehicle/Home Ownership Proof
                      </span>
                    ) : null}
                  </Form.Group>

                  <Form.Group as={Col}>
                    <label className="form-label" for="customFile">
                      File Upload
                    </label>

                    <input
                      type="file"
                      className="form-control"
                      id="customFile"
                      required
                      value={data.fileupload}
                      onChange={(e) => fileUpload(e)}
                    />

                    {data.fileupload.length === 0 ? (
                      <span className="text-danger">Choose a file</span>
                    ) : null}
                  </Form.Group>
                </Row>

                {/* {errorDiv} */}

                <Button variant="warning" type="submit" className="mt-3 ">
                  Submit
                </Button>
              </Form>
            </div>
          )}
          <Footer />
        </Container>
      ) : (
        <Container>
          <div className="m-4">
            <section className="d-inline-flex">
              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />
            </section>

            <section className="d-inline-flex">
              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />
            </section>

            <Skeleton width={800} height={50} style={{ margin: "1rem" }} />

            <Skeleton width={600} height={50} style={{ margin: "1rem" }} />

            <section className="d-inline-flex">
              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />
            </section>

            <section className="d-inline-flex">
              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />

              <Skeleton width={500} height={50} style={{ margin: "1rem" }} />
            </section>

            <Skeleton width={800} height={140} style={{ margin: "1rem" }} />
          </div>
        </Container>
      )}
    </>
  );
};
export default BecameAHost_form;

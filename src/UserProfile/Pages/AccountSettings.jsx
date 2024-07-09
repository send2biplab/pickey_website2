import React, { useState, useEffect } from "react";

import LeftHeading from "../../shared/LeftHeading";
import ProfilePicture from "../../shared/ProfilePicture";
import SmallHeading from "../../shared/SmallHeading";
import account_settings_classes from "./AccountSettings.module.scss";
import TwoColumn from "../../shared/TwoColumn";
import SearchNavigation from "../../shared/SearchNavigation";
import AccountSideNav from "../Component/AccountSideNav";
import Footer from "../../shared/Footer";
import Flex from "../../shared/Flex";
import { Container } from "react-bootstrap";
import WebService from "../../service/WebService";
import axios from "axios";
import { ConfigFile } from "../../service/ConfigFile";
import LoadingPage from "../../shared/LoadingPage";
import moment from "moment";
import DtPicker from "react-calendar-datetime-picker";
import { useHistory } from "react-router-dom";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import DatePicker from "react-datepicker";
import swal from "sweetalert";
import { Audio, Circles, ColorRing } from "react-loader-spinner";
import "react-datepicker/dist/react-datepicker.css";
export default function AccountSettings() {
  const [status, setStatus] = useState(false);
  const [date, setDate] = useState(null);
  const [imgLoader, setImgLoader] = useState(false);
  const [startDate, setStartDate] = useState("");
  console.log("startDate", startDate);
  const [selectedFile, setSelectedFile] = useState({});
  // console.log("selectedFile", selectedFile);
  // const dobb = moment("Wed Jul 21 1993").format();
  // console.log("dobb", dobb);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    profilePic: "",
    dateOfBirth: "",
    currency: {},
  });
  console.log("dataValue", JSON.stringify(data));
  const dateoB = data?.dateOfBirth || false;

  const newDob = new Date(dateoB);
  console.log("newDob", newDob);
  const [currency, setCurrency] = useState([]);
  const token = localStorage.getItem("Authorization");
  const [loader, setLoader] = useState(false);
  //const Currency = localStorage.getItem("currencyData");

  //let getcurrency = JSON.parse(Currency);

  const [checked, setChecked] = useState("male");
  console.log("checked", checked);
  const userid = localStorage.getItem("useid");
  // const getuserid = JSON.stringify(userid)

  const history = useHistory();

  const handleChange = (e) => {
    setChecked(e.target.value);
  };

  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({ user_id: userid }),
    };
    WebService.PostData("users/profile", requestOptions)
      .then((response) => response.json())
      .then((response) => {
        console.log("responseData", JSON.stringify(response.data));
        if (response.status === "success") {
          setData(response.data);
          setChecked(response.data.gender);
          if (response?.data?.dateOfBirth) {
            setStartDate(new Date(response?.data?.dateOfBirth));
          } else {
            setStartDate("");
          }
          let accountDetails = localStorage.setItem(
            "profileData",
            JSON.stringify(response.data)
          );
          setSelectedFile(response.data.profilePic);
          setStatus(true);
        }
        // setStartDate(
        //   moment(response?.data?.dateOfBirth).format("MM/DD/YYYY") || ""
        // );
      });
  };
  const updateFirstname = (e) => {
    setData({
      ...data,
      firstName: e.target.value,
    });
  };
  const updateLastname = (e) => {
    setData({
      ...data,
      lastName: e.target.value,
    });
  };

  const updateEmail = (e) => {
    setData({
      ...data,
      email: e.target.value,
    });
  };
  const updateAddress = (e) => {
    setData({
      ...data,
      address: e.target.value,
    });
  };

  const updateCity = (e) => {
    setData({
      ...data,
      city: e.target.value,
    });
  };
  const updateZipcode = (e) => {
    setData({
      ...data,
      zip: e.target.value,
    });
  };
  const handleCalendarClose = (e) => {
    if (date === undefined) {
    } else {
      setDate({
        ...date,
      });
    }
  };

  const handleFileSelect = async (e) => {
    // setSelectedFile([]);
    setImgLoader(true);
    const filedata = e.target.files[0];

    const formData = new FormData();
    formData.append("file", filedata);
    try {
      let response = await axios({
        method: "POST",
        url: ConfigFile.BaseUrl + "products/imageUpload",
        data: formData,
        headers: { "Content-Type": "application/json" },
      });
      // console.log("responseImg", JSON.stringify(response.data.data));
      setSelectedFile(response.data.data);
      setImgLoader(false);
    } catch (error) {
      console.log(error);
    }
  };

  const profileUpload = async (e) => {
    setLoader(true);
    let requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({
        user_id: userid,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        email: data.email,
        address: data.address,
        city: data.city,
        gender: checked,
        zip: data.zip,
        profilePic: selectedFile,
        dob: startDate,
      }),
    };
    console.log("requestOptions", requestOptions.body);
    const response = await WebService.PostData(
      "users/profileupdate",
      requestOptions
    );
    const getresponse = await response.json();
    if (getresponse.status === "success") {
      setLoader(false);
      _load();
      swal({
        icon: "success",
        text: "Your Profile Has Been Updated Successfully",
      });
    } else {
      setLoader(false);
      swal({
        icon: "error",
        text: "Something Went Wroung Profile Update has been  failed",
      });
    }
  };
  const oncancel = () => {
    setStatus(false);
    _load();
  };

  return (
    <>
      {status ? (
        <Container>
          <SearchNavigation profileData={data} />

          <Flex>
            <div>
              {" "}
              <AccountSideNav />{" "}
            </div>

            <div>
              {loader ? (
                <div className={account_settings_classes.spinner_div}>
                  {/* <Circles
                    height="300"
                    width="100"
                    color="yellow"
                    ariaLabel="circles-loading"
                    wrapperStyle={{}}
                    wrapperClass=""
                    visible={true}
                  /> */}
                  <img
                    src={ConfigFile.LocalUrl + "./4.gif"}
                    className={account_settings_classes.gifImage}
                    // style={{ width: "3rem" }}
                    // alt="search cars "
                  />
                </div>
              ) : (
                <div>
                  {/* <LeftHeading left_heading="My account" /> */}
                  <TwoColumn className={account_settings_classes.profile_grid}>
                    <div>
                      {imgLoader ? (
                        <ColorRing
                          visible={true}
                          height="40"
                          width="40"
                          ariaLabel="blocks-loading"
                          wrapperStyle={{}}
                          wrapperClass="blocks-wrapper"
                          colors={[
                            "#e15b64",
                            "#f47e60",
                            "#f8b26a",
                            "#abbd81",
                            "#849b87",
                          ]}
                        />
                      ) : (
                        <div>
                          <ProfilePicture
                            profile_img={ConfigFile.BaseUrl + selectedFile.path}
                            user_name={data.firstName}
                          />
                        </div>
                      )}
                    </div>
                    {/* "/profile_picture_png.png" */}
                    <div>
                      <SmallHeading small_heading="" />
                      <input
                        type="file"
                        name="chane_profile_picture"
                        id="change_profile_picture"
                        onChange={(e) => handleFileSelect(e)}
                        className={account_settings_classes.file_upload}
                      />
                    </div>
                  </TwoColumn>

                  <form
                    className={account_settings_classes.accout_settings_form}
                  >
                    <div>
                      <label htmlFor="name">First Name </label>

                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={data.firstName}
                        onChange={(e) => updateFirstname(e)}
                      />

                      <label htmlFor="mobile_no"> Mobile No </label>

                      <input
                        type="text"
                        name="mobile_no"
                        id="mobile_no"
                        value={data.phone}
                      />

                      <label htmlFor="name"> Address </label>

                      <input
                        type="text"
                        name="address"
                        id="address"
                        value={data.address}
                        onChange={(e) => updateAddress(e)}
                      />

                      <label htmlFor="name"> city </label>

                      <input
                        type="text"
                        name="city"
                        id="city"
                        value={data.city}
                        onChange={(e) => updateCity(e)}
                      />

                      <div
                        className={account_settings_classes.currency_content}
                      >
                        <label htmlFor="name">Currency</label>
                        <select
                          name="currency"
                          id="currency"
                          value={data.currency}
                        >
                          <option value="0">
                            {data.currency.icon}
                            {data.currency.countrycode}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="last_name"> Last Name </label>

                      <input
                        type="text"
                        name="last_name"
                        id="last_name"
                        value={data.lastName}
                        onChange={(e) => updateLastname(e)}
                      />

                      <label htmlFor="email"> Email </label>

                      <input
                        type="text"
                        name="email"
                        id="email"
                        value={data.email}
                        onChange={(e) => updateEmail(e)}
                      />

                      <label htmlFor="postal_code"> Postal Code </label>

                      <input
                        type="text"
                        name="postal_code"
                        id="postal_code"
                        value={data.zip}
                        onChange={(e) => updateZipcode(e)}
                      />

                      <label htmlFor="postal_code"> Date of Birth </label>
                      <div className={account_settings_classes.picker_width}>
                        <DatePicker
                          // disabled={newDob ? true : false}
                          disableClock={true}
                          // selected={newDob ? newDob : startDate}
                          selected={startDate}
                          onChange={(date) => setStartDate(date)}
                          // value={moment(data.dateOfBirth).format("MMMM Do YYYY")}
                        />
                      </div>

                      <div className={account_settings_classes.radio_button}>
                        <div className={account_settings_classes.radio_txt}>
                          Gender
                        </div>

                        <div className={account_settings_classes.radio_style}>
                          <div
                          >
                            <input
                              type="radio"
                              id="male"
                              checked={checked === "male"}
                              name="male"
                              value="male"
                              className={account_settings_classes.radio_filled}
                              onChange={handleChange}
                            />
                            <label
                              className={account_settings_classes.radio_lebel}
                              for="male"
                            >
                              Male
                            </label>
                          </div>

                          <div
                          >
                            <input
                              type="radio"
                              id="female"
                              checked={checked === "female"}
                              name="female"
                              value="female"
                              className={account_settings_classes.radio_filled}
                              onChange={handleChange}
                            />
                            <label
                              className={account_settings_classes.radio_lebel}
                              for="female"
                            >
                              Female
                            </label>
                          </div>
                        </div>
                      </div>

                      <TwoColumn>
                        <div
                          className={account_settings_classes.position}
                          style={{ paddingTop: "4px" }}
                        >
                          {" "}
                          <img
                            src="cancel_btn_png.png"
                            alt="cancel"
                            onClick={oncancel}
                          />{" "}
                        </div>

                        <div className={account_settings_classes.position}>
                          {" "}
                          <img
                            src="save_btn_png.png"
                            alt="cancel"
                            onClick={profileUpload}
                          />{" "}
                        </div>
                      </TwoColumn>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </Flex>

          <Footer />
        </Container>
      ) : (
        <Container>
          <Skeleton width={1100} height={100} style={{ margin: "0.5rem" }} />

          <section className="d-inline-flex mt-2">
            <Skeleton width={300} height={400} />

            <div className="flex-column bd-highlight mb-3">
              <section className="d-inline-flex mt-2">
                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />

                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />
              </section>

              <section className="d-inline-flex mt-2">
                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />

                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />
              </section>

              <section className="d-inline-flex mt-2">
                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />

                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />
              </section>

              <section className="d-inline-flex mt-2">
                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />

                <Skeleton
                  width={400}
                  height={60}
                  style={{ margin: "0.5rem" }}
                />
              </section>

              <section className="d-flex justify-content-center mt-4">
                <Skeleton
                  width={150}
                  height={50}
                  style={{ margin: "0.5rem" }}
                />
              </section>
            </div>
          </section>
        </Container>
      )}
    </>
  );
}

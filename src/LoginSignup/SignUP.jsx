import React, { useEffect, useState } from "react";
import firebase from "../Firebase";
import sign_up_classes from "./SignUp.module.scss";
//import PhoneInput from 'react-phone-number-input';
import WebService from "../service/WebService";
import log_in_classes from "./LogIn.module.scss";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Container } from "react-bootstrap";
import LoadingPage from "../shared/LoadingPage";
import Popup from "reactjs-popup";
import { Link } from "react-router-dom";
import swal from "sweetalert";
import { Audio, Circles } from "react-loader-spinner";
import "reactjs-popup/dist/index.css";
import { CheckBox, VideogameAsset } from "@mui/icons-material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useHistory } from "react-router-dom";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import OTPInput, { ResendOTP } from "otp-input-react";
import { ConfigFile } from "../service/ConfigFile";

class SignUp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      countryData: "",
      //  otp:'',
      inputOtp: "",
      status: false,
      otpStatus: false,
      checked: false,
      // seconds:59,
      userType: "user",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      password: "",
      reenterpassword: "",
      country: "",
      currency: "",
      showPassword: false,
      enterPassword: false,
      loader: false,
      errors: {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        password: "",
        currency: "",
        reenterpassword: "",
      },
    };
  }

  componentDidMount() {
    try {
      let requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table_name: "Currency",
        }),
      };
      WebService.PostData("products/common_getdata", requestOptions)
        .then((response) => response.json())
        .then((resJson) => {
          this.setState({ countryData: resJson.data });
          this.setState({ status: true });

          // setState(true);
        });
    } catch (e) {
      console.log(e);
    }
  }

  //   onReset=()=>{
  //     clearInterval(this.f);
  //     this.setState({seconds:59});
  //     this.timer();
  //     this.sendOtp();
  // }
  //   onStart=()=>{
  //     this.setState({seconds:this.state.seconds-1});
  //  }
  //  timer=()=>{
  //    this.f=setInterval(this.onStart,1000);
  //  }

  //  onPause=()=>{
  //   clearInterval(this.f);
  // }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      // [this.state.currency] : this.state.countryData[e.target.value]
    });
    //console.log('handleChange',this.state.countryData[e.target.value])
    const Regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
    const Pattern = RegExp(
      /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/i
    );
    let errors = this.state.errors;
    switch (name) {
      case "firstName":
        errors.firstName =
          value.length < 5 ? "firstName must be 5 characters long!" : "";
        break;
      case "lastName":
        errors.lastName =
          value.length < 5 ? "lastName must be 5 characters long!" : "";
        break;
      case "email":
        errors.email = Regex.test(value) ? "" : "Email is not valid!";
        break;
      case "phone":
        errors.phone =
          Pattern.test(value) || value.length === 10
            ? ""
            : "Phone no is not valid!";
        break;
      case "password":
        errors.password =
          value.length < 6 ? "Password must be six characters long!" : "";
        //if (this.state.reenterpassword && value !== this.state.reenterpassword) {"Password and Confirm Password does not match."};

        break;
      case "reenterpassword":
        errors.reenterpassword =
          this.state.password != this.state.reenterpassword
            ? "password & confirm password not matched"
            : "";
        // if (this.state.password && value !== this.state.password) {"Password and Confirm Password does not match."};

        break;
      case "currency":
        errors.currency = this.state.countryData[this.state.currency]
          ? "Choose a currency!"
          : "";
        break;
      default:
        break;
    }
    this.setState(Object.assign(this.state, { errors, [name]: value }));
    // console.log("errors", this.state.errors);
  };

  togglePassword = (e) => {
    this.setState({
      showPassword: !this.state.showPassword,
    });
  };
  checkPassword = (e) => {
    this.setState({
      enterPassword: !this.state.enterPassword,
    });
  };

  configureCaptcha = () => {
    window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier("sign-in", {
      size: "invisible",
      callback: (response) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
        console.log("===========3333331==", response);
        this.onSignInSubmit();
        // console.log("Recaptca varified", response);
      },
      defaultCountry: "IN",
    });
  };

  sendOtp() {
    console.log("===========otppp==");
    const phoneNumber = "+" + this.state.phone;
    firebase
      .auth()
      .signInWithPhoneNumber(phoneNumber, window.recaptchaVerifier)
      .then((confirmationResult) => {
        // SMS sent. Prompt user to type the code from the message, then sign the
        console.log(confirmationResult);
        window.confirmationResult = confirmationResult;
        console.log("OTP has been resent");
        console.log("===========333333==", confirmationResult);
      })
      .catch((error) => {
        // Error; SMS not sent
        console.log(error);
        console.log("SMS not sent");
      });

    //e.preventDefault();
    // this.reSentconfigureCaptcha();
    // const phoneNumber = "+" + this.state.phone;
    // console.log("===========333333==", phoneNumber);
    // const appVerifier = window.recaptchaVerifier;
    // firebase
    //   .auth()
    //   .signInWithPhoneNumber(phoneNumber, appVerifier)
    //   .then((confirmationResult) => {
    //     console.log("===111bpp999====",""+ confirmationResult);
    //     window.confirmationResult = confirmationResult;

    //     this.setState({ otpStatus: true });
    //   })
    //   .catch((error) => {
    //     console.log("===========333333==", error);
    //     this.setState({ otpStatus: true });
    //   });
  }

  onSignInSubmit = (e) => {
    e.preventDefault();

    // this.configureCaptcha();
    // const phoneNumber = "+" + this.state.phone;

    // const appVerifier = window.recaptchaVerifier;
    // firebase
    //   .auth()
    //   .signInWithPhoneNumber(phoneNumber, appVerifier)
    //   .then((confirmationResult) => {
    //     console.log("===111bpp====",""+ JSON.stringify(confirmationResult));
    //    // console.log("===111bpp2====",""+ JSON.stringify(confirmationResult));
    //     window.confirmationResult = confirmationResult;

    //     this.setState({ otpStatus: true });
    //     this.timer()
    //   })
    //   .catch((error) => {
    //     this.setState({ otpStatus: true });
    //     this.timer()
    //   });

    //const isEmailValid = this.emailValidation();
    // const countryy = this.state.countryData.filter((data) =>
    //   data._id == this.state.currency)
    // this.setState({ currency: countryy[0] });
    // const country = this.state.countryData.filter((data) =>
    //   data.countrycode == this.state.country)
    // this.setState({ country: country });
    // console.log("===========countryy==",this.state.countryData[0] )
    //console.log("===========333333==", countryy);

    ///  biplab
    this.setState({ loader: true });
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: this.state.email,
        phone: this.state.phone,
      }),
    };
    WebService.PostData("users/verifyEmailOrPhone", requestOptions)
      .then((response) => response.json())
      .then((response) => {
        if (response.status == "success") {
          this.setState({ loader: false });
          this.configureCaptcha();
          const phoneNumber = "+" + this.state.phone;
          const appVerifier = window.recaptchaVerifier;
          firebase
            .auth()
            .signInWithPhoneNumber(phoneNumber, appVerifier)
            .then((confirmationResult) => {
              window.confirmationResult = confirmationResult;

              this.setState({ otpStatus: true });
              //this.timer()
            })
            .catch((error) => {
              this.setState({ otpStatus: true });
              // this.timer()
            });
        } else {
          this.setState({ loader: false });
          swal({
            icon: "warning",
            text: `${response.message}`,
          });
        }
      });
  };

  setOTP = (e) => {
    console.log("====111==", "" + e);
    this.setState({ inputOtp: e });
    console.log("====111==", "" + e);
  };

  onSubmitOTP = (e) => {
    e.preventDefault();
    const code = this.state.inputOtp;
    console.log("===========otp==", this.state.inputOtp);
    console.log("===========otp==", code);
    window.confirmationResult.confirm(code).then((result) => {
      // User signed in successfully.
      const user = result.user;

      try {
        this.setState({ loader: true });
        const requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            phone: this.state.phone,
            email: this.state.email,
            password: this.state.password,
            country: this.state.country,
            currency: this.state.countryData[this.state.currency],
            userType: this.state.userType,
          }),
        };
        console.log("===========otp2==", requestOptions);
        WebService.PostData("users/create", requestOptions)
          .then((response) => response.json())
          .then((resJson) => {
            console.log("===========otwewer==", resJson.status);
            if (resJson.status === "success") {
              console.log("===========otwewer111==", resJson.status);
              // <Link to="/LogIn" />;
              this.setState({ loader: false });
              this.props.history.push({ pathname: "/LogIn" });
              localStorage.setItem("useid", resJson.inserted_id);
            } else {
              this.setState({ loader: false }).catch((error) => {
                swal({
                  icon: "warning",
                  text: `${error.message}`,
                });
                console.log("===========otperror==", error.message);
              });
            }
          });
      } catch (e) {
        console.log(e);
      }
    });
  };
  //   const defaultValue = {
  //   currency :this.state.countryData[0]
  //  }

  render() {
    console.log("checked", this.state.checked);
    return this.state.status ? (
      <section className={sign_up_classes.yellow_bg}>
        <div className={sign_up_classes.sign_up_container}>
          <div className={sign_up_classes.black_bg}>
            <img src="./pickey_01_png.png" alt="pickey" />
          </div>
          <div className={sign_up_classes.form_container}>
            {this.state.otpStatus ? (
              <div>
                {this.state.loader ? (
                  <div className={sign_up_classes.spinner_div}>
                    {/* <Circles
                      height="300"
                      width="100"
                      color="white"
                      ariaLabel="circles-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                      visible={true}
                    /> */}
                    <img
                      src={ConfigFile.LocalUrl + "./4.gif"}
                      className={sign_up_classes.gifImage}
                      // style={{ width: "3rem" }}
                      // alt="search cars "
                    />
                  </div>
                ) : (
                  <form onSubmit={this.onSubmitOTP}>
                    <div id="resent-in"></div>
                    <h1
                      className="title text-center m-4 boldtext"
                      style={{ fontWeight: "900" }}
                    >
                      {" "}
                      Verify OTP
                    </h1>
                    <div
                      class="flex flex-col mt-4 p-2"
                      style={{ textAlign: "center", display: "block" }}
                    >
                      <div>Enter the OTP you received at</div>

                      <div class="font-bold">
                        {" "}
                        {this.state.phone.slice(-4).padStart(12, "*")}
                      </div>
                    </div>

                    <OTPInput
                      value={this.state.inputOtp}
                      onChange={this.setOTP}
                      autoFocus
                      OTPLength={6}
                      otpType="number"
                      disabled={false}
                      className={sign_up_classes.otp_container}
                      // style={{textAlign: 'center',display: 'inline-flex'}}
                    />
                    <ResendOTP
                      onResendClick={() => this.sendOtp()}
                      handelResendClick={() => console.log("Resend clicked")}
                    />
                    {/* <ResendOTP handelResendClick={() => console.log("Resend clicked")} /> */}
                    {/* <input
                  className="w-100 p-1 rounded"
                  type="number"
                  name="otp"
                  placeholder="OTP Number"
                  required
                  onChange={this.handleChange}
                /> */}
                    <button
                      className="btn-block mt-4 mb-4 rounded w-100 p-2"
                      type="submit"
                    >
                      Verify
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div>
                {this.state.loader ? (
                  <div className={sign_up_classes.spinner_div}>
                    {/* <Circles
                      height="300"
                      width="100"
                      color="white"
                      ariaLabel="circles-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                      visible={true}
                    /> */}
                    <img
                      src={ConfigFile.LocalUrl + "./4.gif"}
                      className={sign_up_classes.gifImage}
                      // style={{ width: "3rem" }}
                      // alt="search cars "
                    />
                  </div>
                ) : (
                  <form onSubmit={this.onSignInSubmit}>
                    <div id="sign-in"></div>
                    <h1> Sign up </h1>
                    <label htmlFor="firstName"> First Name </label>
                    <input
                      id="firstName"
                      required
                      name="firstName"
                      type="text"
                      autofocus
                      onChange={this.handleChange}
                    />
                    {this.state.firstName.length > 0 ? (
                      <span className="text-danger">
                        {this.state.errors.firstName}
                      </span>
                    ) : null}
                    <label htmlFor="lastName"> Last Name </label>
                    <input
                      id="lastName"
                      required
                      name="lastName"
                      type="text"
                      autofocus
                      onChange={this.handleChange}
                    />
                    {this.state.lastName.length > 0 ? (
                      <span className="text-danger">
                        {this.state.errors.lastName}
                      </span>
                    ) : null}
                    <label htmlFor="email"> email </label>
                    <input
                      id="email"
                      required
                      name="email"
                      type="text"
                      autofocus
                      onChange={this.handleChange}
                    />
                    {/* <span className="text-danger">{this.state.error}</span> */}
                    {this.state.email.length > 0 ? (
                      <span className="text-danger">
                        {this.state.errors.email}
                      </span>
                    ) : null}

                    <label htmlFor="country">Select Currency</label>
                    <select
                      name="currency"
                      id="currency"
                      onChange={(e) => this.handleChange(e)}
                    >
                      <option value="0">Select a currency</option>
                      {this.state.countryData.map((item, index) => (
                        <option value={index} key={index}>
                          {item.currencyName}
                          {item.icon}
                        </option>
                      ))}
                    </select>
                    {this.state.currency.length === 0 ? (
                      <span className="text-danger">
                        {this.state.errors.currency}
                      </span>
                    ) : null}
                    <label htmlFor="phone"> Mobile No </label>
                    <PhoneInput
                      inputProps={{
                        name: "phon11e",
                        required: true,
                        autoFocus: true,
                      }}
                      inputStyle={{
                        width: "100%",
                        borderRadius: 0,
                        borderColor: "#746c6c",
                      }}
                      country={"in"}
                      value={this.state.phone}
                      onChange={(phone) => this.setState({ phone })}
                    />

                    {this.state.phone.length > 10 ? (
                      <span className="text-danger">
                        {this.state.errors.phone}
                      </span>
                    ) : null}

                    <label htmlFor="password"> Password </label>
                    <div className={sign_up_classes.password_field}>
                      <input
                        id="password"
                        required
                        name="password"
                        minLength="6"
                        autofocus
                        autoComplete="on"
                        onChange={this.handleChange}
                        type={this.state.showPassword ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={(e) => this.togglePassword(e)}
                      >
                        {this.state.showPassword ? (
                          <RemoveRedEyeIcon style={{ color: "gray" }} />
                        ) : (
                          <VisibilityOffIcon style={{ color: "gray" }} />
                        )}
                      </button>
                    </div>
                    {this.state.password.length > 0 ? (
                      <span className="text-danger">
                        {this.state.errors.password}
                      </span>
                    ) : null}

                    <label htmlFor="re_enter_password">
                      {" "}
                      RE Enter Password{" "}
                    </label>
                    <div className={sign_up_classes.password_field}>
                      <input
                        id="re_enter_password"
                        required
                        name="re_enter_password"
                        minLength="6"
                        autofocus
                        autoComplete="on"
                        onChange={this.handleChange}
                        type={this.state.enterPassword ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={(e) => this.checkPassword(e)}
                      >
                        {this.state.enterPassword ? (
                          <RemoveRedEyeIcon style={{ color: "gray" }} />
                        ) : (
                          <VisibilityOffIcon style={{ color: "gray" }} />
                        )}
                      </button>
                    </div>
                    {this.state.reenterpassword.length > 0 ? (
                      <span className="text-danger">
                        {this.state.errors.reenterpassword}
                      </span>
                    ) : null}
                    <div style={{ flexDirection: "row" }}>
                      <div style={{ marginTop: 20 }}>
                        <input
                          type="checkbox"
                          onClick={() =>
                            this.setState({ checked: !this.state.checked })
                          }
                          checked={this.state.checked}
                          // id="subscribe"
                          // name="subscribe"
                        />
                        <Link to="/terms">
                          {" "}
                          I Agree to Terms and Conditions
                        </Link>
                      </div>
                      {/* <div>
                    <p></p>
                  </div> */}
                    </div>
                    <button
                      disabled={this.state.checked === false ? true : false}
                      type="submit"
                    >
                      Submit
                    </button>

                    <Link to="/Login">
                      {" "}
                      <h1>
                        {" "}
                        Already have account? <span> Log in </span>{" "}
                      </h1>{" "}
                    </Link>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    ) : (
      <div className={sign_up_classes.sign_up_container}>
        <Skeleton width={515} height={600} />
        <div className="m-4 justify-content-center">
          <Skeleton
            width="90%"
            height={60}
            count={7}
            style={{ marginBottom: "0.5rem" }}
          />
        </div>
      </div>
    );
  }
}
export default SignUp;

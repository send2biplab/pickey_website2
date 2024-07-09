import React, { useEffect, useState } from "react";
import firebase from "../Firebase";
import sign_up_classes from "./SignUp.module.scss";
import WebService from "../service/WebService";
import log_in_classes from "./LogIn.module.scss";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Link } from "react-router-dom";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import OTPInput, { ResendOTP } from "otp-input-react";
import swal from "sweetalert";
const Otp = (props) => {


  console.log("props========", props.location.mpbile);
  if(props.location.mpbile)
  {
    console.log("props=====11===", props);
  }
  else{
    props.history.push({ pathname: "/forgot_password"} );
    console.log("props====22====", props);
  }
    const token = props.location.data.data.token;
 // const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkZXZlbG9wZ…zc2fQ.Vd0acbhfeWD1JWKhoG9OxuCbCouo4SOPmfOF4gyqFK4';
  // console.log("token", token);
  const useid = props.location.data.data.id;
  //const useid = '630de4fded9cc130e4a6ab89';
  const [showPassword, setShowPassword] = useState(false);
  const [show, setShow] = useState(true);
  // console.log("show", show);
  const [otp, setOtp] = useState("");
  const [PoneNo, setPhone] = useState(props.location.mpbile);
 // const [PoneNo, setPhone] = useState('919999999999');
  const [password, setPassword] = useState({});

  const [inputOtp, setOTP] = useState("");



  useEffect(() => {
    async function sendOtp() {
      try {
        configureCaptcha();
        const phoneNumber = "+" + PoneNo;
      
        const appVerifier = window.recaptchaVerifier;
        firebase
          .auth()
          .signInWithPhoneNumber(phoneNumber, appVerifier)
          .then((confirmationResult) => {
            window.confirmationResult = confirmationResult;
      
           // setShow(false)
          })
          .catch((error) => {
            //setShow(false)
          
          });
      } catch (e) {
        console.log(e);
      }
    }
   

    if (PoneNo != "") {
      console.log("======1====1===")
      sendOtp();
    }
    else {
      console.log("======12====12==")
    }



  }, [PoneNo]);


  const configureCaptcha = () => {
    window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier("forgotPassword", {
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


  const handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      // [this.state.currency] : this.state.countryData[e.target.value]
    });
  };

  const onSubmitOTP = (e) => {
    e.preventDefault();
    const code = inputOtp;
   console.log("=========otpp==",code);
    window.confirmationResult.confirm(code).then((result) => {
      // User signed in successfully.

      console.log("=========otpp==",result)
      const user = result.user;

      setShow(false)
    })
    .catch((error) => {
      swal({
        icon: "warning",
        text: `${error.message}`,
      });
      console.log("===========otperror==", error.message);
    });
    
  };


  const [input, setInput] = useState({
    password: "",
    confirmpassword: "",
  });

  const [errors, setError] = useState({
    confirmpassword: "",
  });

  const handleInput = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
    // console.log("handleInput", handleInput);
  };

  const togglePassword = (e) => {
    if (showPassword) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  };

  const validateLogin = () => {
    let errors = {};
    let isValid = true;
    console.log("======212121===",input.confirmpassword)
    console.log("======212121===",input.password)
    if (input.confirmpassword !=input.password) {
      isValid = false;
      setError({
        ...errors,
        confirmpassword: "confirm password doesn't match.",
      });
    }
    return isValid;
  };

  const sendOtp = () => {
    console.log("===========otppp==");
    const phoneNumber = "+" + PoneNo;
   firebase.auth().signInWithPhoneNumber(phoneNumber,window.recaptchaVerifier)
   .then((confirmationResult) => {
   // SMS sent. Prompt user to type the code from the message, then sign the
   console.log(confirmationResult);
   window.confirmationResult  =  confirmationResult;
   console.log("OTP has been resent");
   console.log("===========333333==", confirmationResult);
   }).catch((error) => {

   // Error; SMS not sent
   console.log(error);
   console.log("SMS not sent");
   });

  }

  const authenticate = (e) => {
    e.preventDefault();
    const validate = validateLogin();
    if (validate) {
      console.log("===========pkkk==");
      login(input.confirmpassword);
    }
  };
  const login = async () => {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: token },
      body: JSON.stringify({
        userId: useid,
        newPassword: input.password,
      }),
    };
    // console.log("login_data", requestOptions);
    WebService.PostData("users/forGetChangePassword", requestOptions)
      .then((res) => res.json())
      .then((resJson) => {
        // console.log("hrjrhgjrh.........", resJson);
       // setPassword(resJson);

       if (resJson.status === "success") {
        console.log("===========otwewer111==", resJson);
     
        props.history.push({ pathname: "/" } );

      }
      else
      {
        swal({
          icon: "warning",
          text: `${resJson.message}`,
        });
      }

      });
  };
  return (
    <section className={sign_up_classes.yellow_bg}>
      <div className={sign_up_classes.sign_up_container}>
        <div className={sign_up_classes.black_bg}>
          <img src="./pickey_01_png.png" alt="pickey" />
        </div>
        <div className={sign_up_classes.form_container}>
          {show === true ? (
            <form onSubmit={onSubmitOTP}>
              <h1 className="title text-center m-4"> Verify OTP</h1>
              <div id="forgotPassword"></div>
              {/* Chnages  */}
              <div 
              // class="flex flex-col mt-4 p-2" 
              className={sign_up_classes.otp_container}>
                <div>Enter the OTP you received at</div>

                <div class="font-bold"> {PoneNo.slice(-4).padStart(12, "*")}</div>

              </div>

              <OTPInput
                value={inputOtp}
                onChange={setOTP}
                autoFocus
                OTPLength={6}
                otpType="number"
                disabled={false}
                style={{ textAlign: 'center', }}
              />
              <ResendOTP onResendClick={() => sendOtp()} handelResendClick={() => console.log("Resend clicked")} />

              {/* <input
                className="w-100 p-1 rounded"
                type="number"
                name="otp"
                placeholder="OTP Number"
                required
                onChange={handleChange}
              /> */}
              <button
                className="btn-block mt-4 mb-4 rounded w-100 p-2"
                type="submit"
              >
                Verify
              </button>
            </form>
          ) : (
            <div className={log_in_classes.form_container}>
              <form onSubmit={authenticate}>
                <h1> Change Password </h1>
                <label htmlFor="phone"> New Password </label>
                <div
                  className={log_in_classes.password_field}
                  style={{ border: "1px solid", borderRadius: "0.2rem" }}
                >
                  <input
                    className={log_in_classes.password_container}
                    style={{ width: "90%", border: "none" }}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    value={input.password}
                    onChange={(e) => handleInput(e)}
                    placeholder="Enter password"
                    id="new_password"
                  />
                  <button type="button" onClick={(e) => togglePassword(e)}>
                    {showPassword ? (
                      <RemoveRedEyeIcon style={{ color: "gray" }} />
                    ) : (
                      <VisibilityOffIcon style={{ color: "gray" }} />
                    )}
                  </button>
                </div>

              
                <label htmlFor="password"> Confirm Password </label>
                <div
                  className={log_in_classes.password_field}
                  style={{ border: "1px solid", borderRadius: "0.2rem" }}
                >
                  <input
                    className={log_in_classes.password_container}
                    style={{ width: "90%", border: "none" }}
                    type={showPassword ? "text" : "password"}
                    name="confirmpassword"
                    required
                    value={input.confirmpassword}
                    onChange={(e) => handleInput(e)}
                    placeholder="Enter password"
                    id="confirmpassword"
                  />
                   
                  <button type="button" onClick={(e) => togglePassword(e)}>
                    {showPassword ? (
                      <RemoveRedEyeIcon style={{ color: "gray" }} />
                    ) : (
                      <VisibilityOffIcon style={{ color: "gray" }} />
                    )}
                  </button>
                </div>
                <div className="text-danger">{errors.confirmpassword}</div>
                <div className="text-danger">{errors.password}</div>
                <div className="">
                  
                  {/* {password.status === "success" ? (
                    <Popup
                      contentStyle={{ width: "auto", padding: "5rem" }}
                      trigger={
                        <input
                          type="submit"
                          value="Submit"
                          style={{ marginTop: "2rem" }}
                        />
                      }
                      modal
                      nested
                    >
                      <div className="text-center">
                        <CheckCircleRoundedIcon
                          style={{
                            color: "green",
                            width: "10rem",
                            height: "5rem",
                          }}
                        />
                        <h5>{password.message}</h5>
                        <Link to="/">
                          <button
                            type="button"
                            className="btn btn-warning m-4 w-25 p-2"
                          >
                            Ok
                          </button>
                        </Link>
                      </div>
                    </Popup>
                  ) : ( */}
                    <input
                      type="submit"
                      value="Submit"
                      style={{ marginTop: "2rem" }}
                    />
                  {/* // )} */}
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Otp;

import React, { useEffect, useState, useContext } from "react";
import { baseUrl } from "../baseUrl";
import { useHistory } from "react-router-dom";
import { Link } from "react-router-dom";
//import Form from '../../utilities/Forms'
import { Button, Form } from "react-bootstrap";
import log_in_classes from "./LogIn.module.scss";
import WebService from "../service/WebService";
import { ConfigFile } from "../service/ConfigFile";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import PhoneInput from "react-phone-input-2";

import { Audio, Circles } from "react-loader-spinner";
import swal from "sweetalert";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
export default function LogIn() {
  const history = useHistory();
  // const [phone, setPhone] = React.useState('');
  // const [password, setPassword] = useState('');
  // const [remember, setRemember] = useState(false);
  // const [validate, setValidate] = useState({})
  const [loader, setLoader] = useState(false);
  const [status, setStatus] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [input, setInput] = useState({
    phone: "",
    password: "",
  });
  console.log("phoneNumber", input.phone);
  console.log("password", input.password);
  const [errors, setError] = useState({
    phone: "",
    password: "",
  });

  useEffect(() => {
    setInput({
      ...input,
      phone: "",
      password: "",
    });
    // setStatus(true);
  }, []);
  // const login = async () => {
  //   try {
  //     const data = {
  //       phone: input.phone,
  //       password: input.password,
  //     };
  //     console.log("data", data);
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };
  const handleChange = (event) => {
    console.log("event", event);
    // setInput(input => {
    //   ...input,
    //   [e.target.name]: e.target.value,
    // });
    // setInput({ ...input, [event.target.name]: event.target.value });
  };
  const login = async (phone1, password1) => {
    setLoader(true);
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: phone1,
        password: password1,
        userType: "user",
      }),
    };
    console.log("requestOptions", requestOptions.body);
    const response = await WebService.PostData("users/login", requestOptions);
    const json = await response.json();
    console.log("json", JSON.stringify(json));
    if (json.errors) {
      setLoader(false);
      swal({
        icon: "warning",
        text: `${json.errors[0].userMessage}`,
      });
    } else {
      if (json.auth_token) {
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("Authorization", json.auth_token);
        localStorage.setItem("useid", json.user.id);
        localStorage.setItem("profileData", JSON.stringify(json.user));
        localStorage.setItem(
          "stripeAccount",
          JSON.stringify(json.user.stripeAccount)
        );
        setLoader(false);

        history.push("/");
      }
    }
    //   setStatus(false);
    // } else {
    //   setStatus(true);
    //   if (json.auth_token) {
    //     localStorage.setItem("isAuthenticated", "true");
    //     localStorage.setItem("Authorization", json.auth_token);
    //     localStorage.setItem("useid", json.user.id);
    //     localStorage.setItem("profileData", JSON.stringify(json.user));
    //     localStorage.setItem(
    //       "stripeAccount",
    //       JSON.stringify(json.user.stripeAccount)
    //     );
    //     setStatus(false);

    //     history.push("/");
    //   }
    // }
  };
  const handleInput = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const validateLogin = () => {
    let errors = {};
    let isValid = true;
    if (!input.password) {
      isValid = false;
      setError({ ...errors, password: "Please Enter Your Password." });
    }
    //   var pattern = new RegExp(/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i);
    if (!input.phone) {
      isValid = false;
      setError({ ...errors, phone: "Please enter your phone number." });
    }
    if (typeof input.phone !== "undefined") {
      // var pattern = new RegExp( /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/);
      var pattern = new RegExp(
        /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/i
      );
      if (!pattern.test(input.phone)) {
        isValid = false;
        setError({ ...errors, phone: "Please Enter Only Number." });
      }

      // else if (input.phone.length != 12) {
      //   isValid = false;
      //   setError({ ...errors, phone: "Please enter valid phone number." });
      // }
    }
    return isValid;
  };
  const authenticate = (e) => {
    e.preventDefault();
    const validate = validateLogin();
    if (validate) {
      // setValidate({});
      login(input.phone, input.password);
      //setPhone('');
      //setPassword('');
    }
  };
  const togglePassword = (e) => {
    if (showPassword) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  };
  var text = input.phone;

  return (
    <>
      <section className={log_in_classes.yellow_bg}>
        <div className={log_in_classes.sign_in_container}>
          <div className={log_in_classes.black_bg}>
            <img src={ConfigFile.LocalUrl + "white_logo.png"} alt="pickey" />
          </div>
          {loader ? (
            <div className={log_in_classes.spinner_div}>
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
                className={log_in_classes.gifImage}
                // style={{ width: "3rem" }}
                // alt="search cars "
              />
            </div>
          ) : (
            <div className={log_in_classes.form_container}>
              <form onSubmit={authenticate}>
                <h1> Login </h1>
                <label htmlFor="phone"> Phone </label>
                <PhoneInput
                  inputProps={{
                    name: "phone",
                    id: "phone",
                    required: true,
                    autoFocus: true,
                  }}
                  inputStyle={{
                    width: "100%",
                    borderColor: "#746c6c",
                  }}
                  country={"in"}
                  value={input.phone}
                  onChange={(phone) => setInput({ phone })}
                />

                <div className="text-danger">{errors.phone}</div>
                <label htmlFor="password"> Password </label>
                <div className={log_in_classes.password_field}>
                  <input
                    className={log_in_classes.password_container}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={input.password}
                    onChange={(e) => handleInput(e)}
                    placeholder="Enter password"
                    id="password"
                  />
                  <button type="button" onClick={(e) => togglePassword(e)}>
                    {showPassword ? (
                      <RemoveRedEyeIcon style={{ color: "gray" }} />
                    ) : (
                      <VisibilityOffIcon style={{ color: "gray" }} />
                    )}
                  </button>
                </div>
                {/* {input.password.length >= 5 ? null : (
                  <span className="text-danger">
                    Please Enter Your Password
                  </span>
                )} */}

                <div className="text-danger">{errors.password}</div>
                {/* {loader ? (
                  <div className={log_in_classes.spinner}>
                    <Circles
                      height="80"
                      width="80"
                      color="yellow"
                      ariaLabel="circles-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                      visible={true}
                    />
                  </div>
                ) : ( */}
                <input type="submit" value="Submit" />
                {/* )} */}

                <Link to="/sign_up">
                  {" "}
                  <h1>
                    {" "}
                    Don’t have account? <span> Sign up </span>{" "}
                  </h1>{" "}
                </Link>
                <Link to="/forgot_password">
                  {" "}
                  <h1 style={{ color: "red" }}> Forgot Password </h1>
                </Link>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

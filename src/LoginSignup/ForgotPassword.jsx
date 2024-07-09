import React, { useEffect, useState, useContext } from "react";
import { baseUrl } from "../baseUrl";
import { useHistory } from "react-router-dom";
import { Link } from "react-router-dom";
//import Form from '../../utilities/Forms'
import { Button, Form } from "react-bootstrap";
import log_in_classes from "./LogIn.module.scss";
import WebService from "../service/WebService";
import { ConfigFile } from "../service/ConfigFile";
import { Audio, Circles } from "react-loader-spinner";
import PhoneInput from "react-phone-input-2";
import swal from "sweetalert";
const ForgotPassword = (props) => {
  console.log("props========", props);
  const [status, setStatus] = useState(false);
  const [state, setState] = useState("");

  const [input, setInput] = useState({
    phone: "",
  });

  const [errors, setError] = useState({
    phone: "",
  });


  useEffect(() => {
    
  });
  const validateLogin = () => {
    let errors = {};
    let isValid = true;
    if (!input.phone) {
      isValid = false;
      setError({ ...errors, phone: "confirm password doesn't match." });
    }
    return isValid;
  };


  const authenticate = (e) => {
    e.preventDefault();
    const validate = validateLogin();
    if (validate) {
      login(input.phone);
    }
  };
  const login = async () => {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mobileNumber: input.phone,
      }),
    };

    WebService.PostData("users/restPassWordMobile", requestOptions)
      .then((res) => res.json())
      .then((resJson) => {
        setState(resJson);
        console.log("===========otwewer111==", resJson);
        if (resJson.status === "success") {
          console.log("===========otwewer111==", resJson);
       
          props.history.push({ pathname: "/otp_screen",data: resJson,mpbile:input.phone} );
 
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
    <section className={log_in_classes.yellow_bg}>
      <div className={log_in_classes.sign_in_container}>
        <div className={log_in_classes.black_bg}>
          <img src={ConfigFile.LocalUrl + "white_logo.png"} alt="pickey" />
        </div>
        {status ? (
          <div className={log_in_classes.spinner_div}>
            <Circles
              height="100"
              width="100"
              color="yellow"
              ariaLabel="circles-loading"
              wrapperStyle={{}}
              wrapperClass=""
              visible={true}
            />
          </div>
        ) : (
          <div className={log_in_classes.form_container}>
            <form onSubmit={authenticate}>
              <h1> Forgot Password </h1>
              <label
                htmlFor="phone"
                style={{ marginBottom: "1rem", marginTop: "1rem" }}
              >
                {" "}
                Recovery Phone No.{" "}
              </label>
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
              <input type="submit" value="Submit" />
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgotPassword;

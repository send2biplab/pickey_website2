import React, { useState, useEffect } from "react";
import swal from "sweetalert";
import SearchNavigation from "../../shared/SearchNavigation";
import AccountSideNav from "../Component/AccountSideNav";
import { Container } from "react-bootstrap";
import Flex from "../../shared/Flex";
import payout_classes from "./PayOut.module.scss";
import Footer from "../../shared/Footer";
import WebService from "../../service/WebService";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useHistory } from "react-router-dom";
import { ConfigFile } from "../../service/ConfigFile";

export default function Password() {
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(false);
  const [loader, setLoader] = useState(false);
  const token = localStorage.getItem("Authorization");
  const userid = localStorage.getItem("useid");


  const history = useHistory();
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [data, setData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });
  console.log("confirm_password", data.confirm_password);
  const togglePassword = (e) => {
    if (showPassword) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  };
  const passwordChange = (e) => {
    if (newPassword) {
      setNewPassword(false);
    } else {
      setNewPassword(true);
    }
  };
  const confirmChange = (e) => {
    if (confirmPassword) {
      setConfirmPassword(false);
    } else {
      setConfirmPassword(true);
    }
  };

  const updateOldpassword = (e) => {
    setData({
      ...data,
      old_password: e.target.value,
    });
  };

  const updateNewpassword = (e) => {
    setData({
      ...data,
      new_password: e.target.value,
    });
  };
  const updateCnfpassword = (e) => {
    setData({
      ...data,
      confirm_password: e.target.value,
    });
  };


  const updatePassword = async (e) => {
    e.preventDefault();
    if (
      data.old_password.length === 0 ||
      data.new_password.length === 0 ||
      data.confirm_password.length === 0
    ) {
      swal({
        icon: "warning",
        text: "Please Enter All The Field",
      });
    }
    if (data.new_password != data.confirm_password) {
      swal({
        icon: "warning",
        text: "Your New Password And Confirm Password Are Not Same",
      });
    }
    if (
      data.old_password.length > 0 &&
      data.new_password.length > 0 &&
      data.confirm_password.length > 0 &&
      data.new_password === data.confirm_password
    ) {
      setLoader(true);
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify({
          userId: userid,
          oldPassword: data.old_password,
          currentPassword: data.new_password,
        }),
      };
      console.log("requestOptions", requestOptions.body);
      const response = await WebService.PostData(
        "users/changePassword",
        requestOptions
      );
      const getresponse = await response.json();
      if (getresponse.status === "failed") {
        setLoader(false);
        swal({
          icon: "warning",
          text: "Your Old Password don't match",
        });
      } else {
        if (getresponse.status === "success") {
          setLoader(false);
          swal({
            icon: "success",
            text: "Your Password Updated successfully",
          });
          setData({
            ...data,
            old_password: "",
            new_password: "",
            confirm_password: "",
          });
        }
      }
    }

  };

  return (
    <>
      <Container>
        <SearchNavigation profileData={getuserProfile} />

        <Flex>
          <div>
            {" "}
            <AccountSideNav />{" "}
          </div>

          <div className={payout_classes.center}>
            <div className={payout_classes.payout_container}>
              {loader ? (
                <div className={payout_classes.spinner_div}>
                
                  <img
                    src={ConfigFile.LocalUrl + "./4.gif"}
                    className={payout_classes.gifImage}
                   
                  />
                </div>
              ) : (
                <form>
                  <div className={payout_classes.accout_settings_form}>
                    <h2>Reset Password</h2>
                    <div className={payout_classes.password_container}>
                      <label htmlFor="old_password" >
                        {" "}
                        Old Password{" "}
                      </label>
                      <div className={payout_classes.outline}>
                        <input
                       
                          className={payout_classes.inputField}
                          name="old_password"
                          id="old_password"
                          type={showPassword ? "text" : "password"}
                          value={data.old_password}
                          onChange={(e) => updateOldpassword(e)}
                        />
                        <button
                          type="button"
                          onClick={(e) => togglePassword(e)}
                        >
                          {showPassword ? (
                            <RemoveRedEyeIcon style={{ color: "gray" }} />
                          ) : (
                            <VisibilityOffIcon style={{ color: "gray" }} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className={payout_classes.password_container}>
                      <label htmlFor="new_password" >
                        {" "}
                        New Password{" "}
                      </label>

                      <div className={payout_classes.outline}>
                        <input
                          className={payout_classes.inputField}
                          name="new_password"
                          id="new_password"
                          value={data.new_password}
                          type={newPassword ? "text" : "password"}
                          onChange={(e) => updateNewpassword(e)}
                        />
                        <button
                          type="button"
                          onClick={(e) => passwordChange(e)}
                        >
                          {newPassword ? (
                            <RemoveRedEyeIcon style={{ color: "gray" }} />
                          ) : (
                            <VisibilityOffIcon style={{ color: "gray" }} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className={payout_classes.password_container}>
                      <label htmlFor="new_password" >
                        {" "}
                        Confirm Password{" "}
                      </label>

                      <div className={payout_classes.outline}>
                        <input
                          className={payout_classes.inputField}
                          name="new_password"
                          id="new_password"
                          value={data.confirm_password}
                          type={confirmPassword ? "text" : "password"}
                          onChange={(e) => updateCnfpassword(e)}
                        />
                        <button type="button" onClick={(e) => confirmChange(e)}>
                          {confirmPassword ? (
                            <RemoveRedEyeIcon style={{ color: "gray" }} />
                          ) : (
                            <VisibilityOffIcon style={{ color: "gray" }} />
                          )}
                        </button>
                      </div>
                    </div>
                  

                    <div className={payout_classes.password_container}>
                      <div className={payout_classes.password}>
                        <input
                          type="submit"
                          value="Save Changes"
                          className="p-2 border-0 ml-12 rounded-pill mb-4"
                          onClick={(e) => updatePassword(e)}
                        />
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Flex>

        <Footer />
      </Container>
    </>
  );
}

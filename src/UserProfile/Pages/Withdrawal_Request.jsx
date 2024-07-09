import React, { useEffect, useState } from "react";
import SearchNavigation from "../../shared/SearchNavigation";
import AccountSideNav from "../Component/AccountSideNav";
import { Container } from "react-bootstrap";
import Flex from "../../shared/Flex";
import payout_classNamees from "./PayOut.module.scss";
import Footer from "../../shared/Footer";
import WebService from "../../service/WebService";
import FlexLeft from "../../shared/FlexLeft";
import swal from "sweetalert";
import moment from "moment";
import {
  getOrderStateColor,
  getSettlementStatusText,
} from "../../service/MainFunction";

export default function Withdrawal_Request() {
  const [wallet, setWallet] = useState([]);
  const [WalletData, setWalletData] = useState({});
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [data, setData] = useState({
    requestAmount: "",
  });

  const [status, setStatus] = useState(false);

  // const { stripeAccountNumber } = JSON.parse(
  //   localStorage.getItem("profileData")
  // );
  const isAuthenticated = localStorage.getItem("Authorization");
  const userId = localStorage.getItem("useid");
  const stripeAccount = localStorage.getItem("stripeAccount");
  const account = JSON.parse(stripeAccount);
  console.log("account", account.length);
  //const token = localStorage.getItem("Authorization");
  //const userid = localStorage.getItem("useid");

  useEffect(() => {
    // setStatus(true)
    fetchMyAPI2();
    fetchMyAPI();
  }, []);

  async function fetchMyAPI2() {
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: isAuthenticated,
      },
      body: JSON.stringify({
        userId: userId,
        accountNumber: JSON.parse(stripeAccount),
        userType: "user",
      }),
    };

    WebService.PostData(`users/retrieveAccount`, requestOptions)
      .then((response) => response.json())
      .then((response) => {
        console.log("stripeAccountNumber", response);

        setStatus(response.payoutStatus);
      });
  }

  async function fetchMyAPI() {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: isAuthenticated,
      },
    };

    WebService.PostData(`users/payOutlistUser?userId=${userId}`, requestOptions)
      .then((response) => response.json())
      .then((response) => {
        console.log("myPassbookUser", response);
        setWallet(response.data);
        setWalletData(response);
        //setWallet(response.wallet)
      });
  }

  const requestAmount = (e) => {
    setData({
      ...data,
      requestAmount: e.target.value,
    });
  };

  const linkAccount = async (e) => {
    if (account.length > 0) {
      const requestOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: isAuthenticated,
        },
        body: JSON.stringify({
          userId: userId,
          accountNumber: JSON.parse(stripeAccount),
          userType: "user",
        }),
      };
      console.log("requestOptions", requestOptions.body);
      WebService.PostData(`users/linkMyAccount`, requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("myPassbookUserData", response);

          if (response.status === "success") {
            window.location.replace(response.data.url);
            console.log("myPassbookUserData", response.data.url);
          } else {
            swal({
              text: response.Message,
              icon: "warning",
            });
          }

          // accountNumber: accountNumber,
          // userId: userId,
          // userType: 'user',
        });
    } else {
      swal({
        icon: "error",
        text: "You Dont Have Any Account Plaese Create Your Account",
      });
    }
  };

  const requestSend = async (e) => {
    e.preventDefault();

    console.log("=======233=323===");
    if (data.requestAmount == "") {
      swal({
        text: "Enter Withdrawal Amount.",
        icon: "warning",
      });
    } else {
      const requestOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: isAuthenticated,
        },
        body: JSON.stringify({
          user_id: userId,
          amount: data.requestAmount,
          currency: WalletData.currency,
        }),
      };

      console.log("requestOptions", requestOptions);
      WebService.PostData(`users/withdrawRequest`, requestOptions)
        .then((response) => response.json())
        .then((response) => {
          console.log("myPassbookUser", response);

          if (response.status === "success") {
            swal({
              text: response.Message,
              icon: "success",
            }).then((willDelete) => {
              if (willDelete) {
                console.log("======34343434========");
                //  fetchMyAPI()
                setData({
                  ...data,
                  requestAmount: "",
                });
              }
            });
          } else {
            swal({
              text: response.Message,
              icon: "warning",
            });
          }
        });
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

          <div className="w-100">
            <div className="text-center mt-4 ">
              <h5>Available Balance</h5>

              <h5>
                {WalletData.currency ? WalletData.currency.icon : ""}
                {WalletData.availableBlance}
              </h5>
            </div>

            <div className={payout_classNamees.centerDiv}>
              {status ? (
                <form>
                  <div className={payout_classNamees.wrequest}>
                    <FlexLeft>
                      <label htmlFor="new_password" className="m-4 ">
                        {" "}
                        Enter Amount{" "}
                      </label>

                      <div className={payout_classNamees.outline}>
                        <input
                          name="amount"
                          id="amount"
                          required
                          type="number"
                          value={data.requestAmount}
                          onChange={(e) => requestAmount(e)}
                        />
                      </div>
                    </FlexLeft>

                    <div className={payout_classNamees.centerDiv}>
                      <div>
                        <input
                          type="submit"
                          value="Cash Out"
                          className="p-2 border-0 ml-12 rounded-pill mb-4"
                          onClick={(e) => requestSend(e)}
                        />
                      </div>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="w-100">
                  <div className="text-center mt-4 ">
                    <h5> Sorry Your Bank Account is not Linked </h5>

                    <h5>
                      <div className={payout_classNamees.payout_container}>
                        <button
                          onClick={(e) => linkAccount(e)}
                          style={{ background: getOrderStateColor("Link") }}
                        >
                          Active Account
                        </button>{" "}
                      </div>
                    </h5>
                  </div>
                </div>
              )}
            </div>
            <div className={payout_classNamees.payout_container}>
              <hr />

              <table className="w-100">
                <tr>
                  <th> Date </th>
                  <th> Amount </th>
                  <th> Status </th>
                </tr>

                {wallet.map((data, index) => {
                  return (
                    <tr key={index}>
                      <td>
                        {" "}
                        {moment(data.created_at)
                          .subtract(1, "months")
                          .format("MMMM Do YYYY")}{" "}
                      </td>

                      <td>{data.requestamount} </td>

                      <td>
                        {" "}
                        <button
                          style={{
                            background: getOrderStateColor(data.status),
                          }}
                        >
                          {" "}
                          {getSettlementStatusText(data.status)}
                        </button>{" "}
                      </td>
                    </tr>
                  );
                })}
              </table>
            </div>
          </div>
        </Flex>

        <Footer />
      </Container>
    </>
  );
}

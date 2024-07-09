import React, { useEffect, useState } from "react";
import SearchNavigation from "../../shared/SearchNavigation";
import AccountSideNav from "../Component/AccountSideNav";
import { Container } from "react-bootstrap";
import Flex from "../../shared/Flex";
import payout_classNamees from "./PayOut.module.scss";
import Footer from "../../shared/Footer";
import WebService from "../../service/WebService";
import {
  getOrderStateColor,
  getOrderStateTextForCustomer,
} from "../../service/MainFunction";

export default function PayOut() {
  const [wallet, setWallet] = useState([]);
  const [WalletData, setWalletData] = useState({});
  let currency = localStorage.getItem("profileData");
  let geticon = JSON.parse(currency);
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);

  // console.log('currency',geticon.currency.icon);
  const token = localStorage.getItem("Authorization");
  const userid = localStorage.getItem("useid");
  useEffect(() => {
    async function fetchMyAPI() {
      const requestOptions = {
        method: "GET",
        headers: { "Content-Type": "application/json", Authorization: token },
      };
      console.log("user_id", requestOptions);
      WebService.PostData(
        `users/myPassbookUser?userid=${userid}`,
        requestOptions
      )
        .then((response) => response.json())
        .then((response) => {
          console.log("myPassbookUser", response);
          setWallet(response.data);
          setWalletData(response);
          //setWallet(response.wallet)
        });
    }
    // setStatus(true)

    fetchMyAPI();
  }, []);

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
                {WalletData.wallet}
              </h5>
            </div>

            <div className={payout_classNamees.payout_container}>
              <hr />

              <table className="w-100">
                <tr>
                  <th> Order id </th>

                  <th> Amount </th>

                  <th> Status </th>
                </tr>

                {wallet.map((data, index) => {
                  return (
                    <tr key={index}>
                      <td> {data.remark} </td>

                      <td>
                        {data.currency ? data.currency.icon : ""}{" "}
                        {data.userAmount}{" "}
                      </td>

                      <td>
                        {" "}
                        <button
                          style={{
                            background: getOrderStateColor(data.transType),
                          }}
                        >
                          {" "}
                          {getOrderStateTextForCustomer(data.transType)}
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

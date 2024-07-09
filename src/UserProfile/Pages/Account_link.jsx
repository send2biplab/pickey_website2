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
import {getOrderStateColor,getSettlementStatusText} from "../../service/MainFunction";

export default function Account_link() {

  const [status, setStatus] = useState([]);
  const [WalletData, setWalletData] = useState({});




  ///const token = localStorage.getItem("Authorization");
  //const userid = localStorage.getItem("useid");

  const {stripeAccountNumber,_id,token} =  JSON.parse(localStorage.getItem("profileData"));

  useEffect(() => {
  
    // setStatus(true)

    fetchMyAPI();
  }, []);

  async function fetchMyAPI() {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token }, 
        body: JSON.stringify({
        userId: _id,
        accountNumber: stripeAccountNumber,
        userType: 'user',
    
      }),
    };

    WebService.PostData(
      `users/retrieveAccount`,
      requestOptions
    )
      .then((response) => response.json())
      .then((response) => {
        console.log("stripeAccountNumber", response);
        setStatus(response.wallet)

      });
  }



  // const requestSend = async (e) => {
  //   e.preventDefault();

  //   console.log("=======233=323===",)
  //   if(data.requestAmount=="")
  //   {
  //     swal({
  //       text: "Enter Withdrawal Amount.",
  //       icon: "warning",
  //     });
  //   }
  //   else{
  //     const requestOptions = {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json", Authorization: token },
  //       body: JSON.stringify({
  //         user_id: _id,
  //         amount: data.requestAmount,
  //       }),
  //     };
  
  //     console.log("requestOptions", requestOptions);
  //     WebService.PostData(`users/withdrawRequest`, requestOptions)
  //       .then((response) => response.json())
  //       .then((response) => {
  //         console.log("myPassbookUser", response);
  
  //         if (response.status === "success") {
  //           swal({
  //             text: response.Message,
  //             icon: "success",
  //           }).then((willDelete) => {
  //             if (willDelete) {
  //               console.log("======34343434========");
  //             //  fetchMyAPI()
  //             setData({
  //               ...data,
  //               requestAmount: "",
  //             });
  //             }
  //           });
  //         } else {
  //           swal({
  //             text: response.Message,
  //             icon: "warning",
  //           });
  //         }
  //       });
  //   }
    
  
  // };

  return (
    <>
      <Container>
        <SearchNavigation />

        <Flex>
          <div>
            {" "}
            <AccountSideNav />{" "}
          </div>

          <div className="w-100">
            <div className="text-center mt-4 ">
              <h5> </h5>

              <h5>
            
              </h5>
            </div>

          
          </div>
        </Flex>

        <Footer />
      </Container>
    </>
  );
}

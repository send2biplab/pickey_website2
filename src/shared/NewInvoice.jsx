import React, { useEffect, useState, useRef } from "react";
import WebService from "../service/WebService";
import { Button } from "react-bootstrap";
import ReactToPrint from "react-to-print";
import { ConfigFile } from "../service/ConfigFile";
import moment from "moment";

import { convertNumberToWords } from "../service/MainFunction";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { ToWords } from "to-words";

export default function NewInvoice() {
  const pathname = window.location.pathname;
  const productid = pathname.substring(pathname.lastIndexOf("/") + 1);
  const lastPart = window.location.pathname.split("/");
  var parts = lastPart[2].split("/");
  var partItem = parts[0];
  let componentRef = useRef();

  const [data, setData] = useState([]);
  const [status, setStatus] = useState(false);

  const {
    Userfirstname,
    Userlastname,
    phone,
    address,
    orderData,
    type,
    orderAmount,
    title,
    currency,
    OrderId,
    carNumber,
    extraMileCost,
  } = data;

  const toWordsIn = new ToWords({
    localeCode: "en-IN",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
      currencyOptions: {
        name: "Rupee",
        plural: "Rupees",
        symbol: "₹",
        fractionalUnit: {
          name: "Paisa",
          plural: "Paise",
          symbol: "",
        },
      },
    },
  });

  const toWordsUSD = new ToWords({
    localeCode: "en-US",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
      currencyOptions: {
        name: "Dollar",
        plural: "Dollars",
        symbol: "$",
        fractionalUnit: {
          name: "Cents",
          plural: "Cents",
          symbol: "",
        },
      },
    },
  });

  useEffect(() => {
    //console.log("======tttttttttttt====", convertNumberToWords(600))
    async function fetchMyAPI() {
      try {
        WebService.GetData(
          `products/getOrderDetailsID?orderId=${partItem}&productID=${productid}`
          // 'products/getOrderDetailsID?productID=62bd8f1920a0c3255800a799'
        )
          .then((res) => res.json())
          .then((resJson) => {
            setData(resJson.data[0]);
            console.log("======tttttttttttt====", resJson.data);
            setStatus(true);
          });
      } catch (e) {
        console.log(e);
      }
    }
    fetchMyAPI();
  }, []);
  const inputRef = useRef(null);
  const printDocument = () => {
    html2canvas(inputRef.current).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      pdf.addImage(imgData, "JPEG", 0, 0);
      pdf.save("download.pdf");
    });
  };
  return (
    <>
      {status ? (
            <div className="container mt-5">
              <div
                className="row d-flex m-auto"
                id="divToPrint"
                ref={inputRef}
              >
                <div   
                  className="col-md-8 shadow p-3  bg-white rounded "
                  // style={{marginLeft:'1.5rem'}}
                  id="divToPrint"
                  ref={inputRef}
                >
                  <div className="card" ref={(el) => (componentRef = el)}>
                    <div className="d-flex flex-row p-2 justify-content-between">
                      {" "}
                      <div className="d-flex flex-column">
                        {" "}
                        <span
                          className="font-weight-bold important text-uppercase"
                          style={{ fontWeight: "bold" }}
                        >
                          ENTERX INC.
                        </span>{" "}
                        <small>
                          Address : 1992 Lewis turner Blvd <br />
                          Suite 1067, Fort Walton Beach, FL, USA 32547
                        </small>{" "}
                        <small
                          className="font-weight-bold text-uppercase"
                          style={{ fontWeight: "bold" }}
                        >
                          EIN : 87-1358960
                        </small>
                      </div>
                      <div className="">
                        <img
                          className="img-fluid"
                          src={ConfigFile.LocalUrl + "./color_logo.png"}
                          style={{ width: "18rem" }}
                        />
                      </div>
                    </div>
                    <div className="border border-1 border-secondary p-2 text-center mt-4 ">
                      <span
                        className="font-weight-bold text-uppercase"
                        style={{ fontWeight: "bold" }}
                      >
                        -: INVOICE :-
                      </span>
                    </div>
                    <div
                      className="table-responsive"
                      style={{ padding: "0.8rem" }}
                    >
                      <table className="table table-border">
                        <tbody>
                          <tr className="content">
                            <td className="font-weight-bold text-capitalize w-50">
                              Party Details: {Userfirstname}
                              {Userlastname} <br />
                              Ph No : {phone}
                              <br />
                              Address : {address}
                            </td>
                            <td className="font-weight-bold text-capitalize">
                              {" "}
                              Invoice No:#1 <br />
                              Invoice Date :
                              {moment(orderData[0].orderDetails.endDate).format(
                                "MMMM Do YYYY"
                              )}
                              <br />
                              Order Id : {OrderId}
                              <br />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="products p-2">
                      <table
                        className="table table-border border-bottom"
                        style={{
                          marginTop: "-1.5rem",
                          display: "grid",
                          gridTemplateColumns: "35% 30% 35%",
                          padding: "0.5rem",
                          textAlign: "left",
                        }}
                      >
                        <td style={{ display: "grid" }}>
                          <span>Start Date</span>
                          <span>
                            {" "}
                            {moment(orderData[0].orderDetails.startDate).format(
                              "MMMM Do YYYY"
                            )}
                          </span>
                        </td>

                        <td style={{ display: "grid" }}>
                          {type === "EXP" ? (
                            <span>Hours</span>
                          ) : (
                            <span>No. of Days</span>
                          )}
                          <span>
                            {orderData[0].orderDetails.noOfDaysBooking}
                          </span>
                        </td>
                        <td style={{ display: "grid" }}>
                          <span>End Date</span>
                          <span>
                            {" "}
                            {moment(orderData[0].orderDetails.endDate).format(
                              "MMMM Do YYYY"
                            )}
                          </span>
                        </td>
                        {/* <td style={{ display: "grid", paddingTop: 15 }}>
                          <span>Date of Issue</span>
                          <span>September 11tth 2022</span>
                        </td>
                        <td style={{ display: "grid", paddingTop: 15 }}>
                          <span>Order Amount</span>
                          <span>
                            {currency.icon} {Number(orderAmount).toFixed(2)}
                          </span>
                        </td> */}
                      </table>
                    </div>
                    <div className="products p-2">
                      <table className="table table-borderless">
                        <tbody>
                          <tr
                            className="bg-warning"
                            style={{ fontWeight: "bold" }}
                          >
                            <td>Description</td>
                            {type === "EXP" ? <td>hours</td> : <td>Days</td>}
                            {type === "EXP" ? (
                              <td>Per hour cost</td>
                            ) : (
                              <td>Per day cost</td>
                            )}
                            <td className="text-center">Total</td>
                          </tr>
                          <tr className="content border">
                            <td>
                              {" "}
                              {title} {carNumber ? " - " + carNumber : ""}
                            </td>
                            <td>{orderData[0].orderDetails.noOfDaysBooking}</td>
                            <td>
                              {currency.icon}{" "}
                              {Number(
                                orderData[0].orderDetails.perDayPrice
                              ).toFixed(2)}
                            </td>
                            <td className="text-center">
                              {currency.icon}{" "}
                              {Number(
                                orderData[0].orderDetails.daysBookingPrice
                              ).toFixed(2)}
                            </td>
                          </tr>
                          {extraMileCost ? (
                            <tr className="content border">
                              <td>Extra Cost</td>
                              <td></td>
                              <td></td>
                              <td className="text-center">
                                {currency.icon}{" "}
                                {Number(extraMileCost).toFixed(2)}
                                <br />
                                {/* {Number(
                                orderData[0].orderDetails.deposit
                              ).toFixed(2)} */}
                              </td>
                            </tr>
                          ) : null}
                          {type === "car" ? (
                            <tr className="content border">
                              <td>Insurence</td>
                              <td></td>
                              <td></td>
                              <td className="text-center">
                                {currency.icon}{" "}
                                {Number(
                                  orderData[2].hostPayment.insurence
                                ).toFixed(2)}
                              </td>
                            </tr>
                          ) : null}

                          {type === "car" &&
                          orderData[2].hostPayment.youngDriverFee ? (
                            <tr className="content border">
                              <td>Young Driver Fee</td>
                              <td></td>
                              <td></td>
                              <td className="text-center">
                                {currency.icon}{" "}
                                {Number(
                                  orderData[2].hostPayment.youngDriverFee
                                ).toFixed(2)}
                              </td>
                            </tr>
                          ) : null}
                          {type === "car" ? (
                            <tr className="content border">
                              <td>Delivery</td>
                              <td></td>
                              <td></td>
                              <td className="text-center">
                                {currency.icon}{" "}
                                {Number(
                                  orderData[2].hostPayment.delivery
                                ).toFixed(2)}
                              </td>
                            </tr>
                          ) : null}

                          {type === "car" && orderData[2].hostPayment.petFee ? (
                            <tr className="content border">
                              <td>Pet Fee</td>
                              <td></td>
                              <td></td>
                              <td className="text-center">
                                {currency.icon}{" "}
                                {Number(
                                  orderData[2].hostPayment.petFee
                                ).toFixed(2)}
                              </td>
                            </tr>
                          ) : null}

                          {type === "home" ? (
                            <tr className="content border">
                              <td>Others</td>
                              <td></td>
                              <td></td>
                              <td className="text-center">
                                {currency.icon}{" "}
                                {orderData[2].hostPayment.homeCleaning +
                                  orderData[2].hostPayment.petFee}
                              </td>
                            </tr>
                          ) : null}
                          <tr className="content border">
                            <td>Service fee (20%)</td>
                            <td></td>
                            <td></td>
                            <td className="text-center">
                              {currency.icon}
                              {Number(
                                orderData[1].adminPayment.serviceFee
                              ).toFixed(2)}
                            </td>
                          </tr>
                          <tr className="content border">
                            <td>TAX (18%)</td>
                            <td></td>
                            <td></td>
                            <td className="text-center">
                              {currency.icon}{" "}
                              {Number(orderData[1].adminPayment.Tax).toFixed(2)}
                            </td>
                          </tr>
                          <tr
                            className="content border bg-warning"
                            style={{ fontWeight: "bold" }}
                          >
                            <td>Total Amount</td>
                            <td></td>
                            <td></td>
                            <td className="text-center">
                              {currency.icon}
                              {extraMileCost !== 0
                                ? Number(
                                    orderAmount +
                                      extraMileCost -
                                      orderData[0].orderDetails.deposit
                                  ).toFixed(2)
                                : Number(
                                    orderAmount -
                                      orderData[0].orderDetails.deposit
                                  ).toFixed(2)}
                            </td>
                            {/* {data[0].type === "car" ? (
                      <td className="text-center">
                        {data[0].orderData[0].orderDetails
                          .daysBookingPrice +
                          data[0].orderData[0].orderDetails.deposit +
                          (data[0].orderData[0].orderDetails
                            .daysBookingPrice *
                            20) /
                            100 +
                          (data[0].orderData[0].orderDetails
                            .daysBookingPrice *
                            18) /
                            100 +
                          data[0].orderData[2].hostPayment.insurence +
                          data[0].orderData[2].hostPayment.youngDriverFee +
                          data[0].orderData[2].hostPayment.delivery}
                        .00 
                      </td>
                    ) : null}
                    {data[0].type === "home" ? (
                      <td className="text-center">
                        {data[0].orderData[0].orderDetails
                          .daysBookingPrice +
                          data[0].orderData[0].orderDetails.deposit +
                          (data[0].orderData[0].orderDetails
                            .daysBookingPrice *
                            20) /
                            100 +
                          (data[0].orderData[0].orderDetails
                            .daysBookingPrice *
                            18) /
                            100 +
                          data[0].orderData[2].hostPayment.homeCleaning +
                          data[0].orderData[2].hostPayment.petFee}
                        .00
                      </td>
                    ) : null}
                    {data[0].type === "EXP" ? (
                      <td className="text-center">
                        {data[0].orderData[0].orderDetails
                          .daysBookingPrice +
                          data[0].orderData[0].orderDetails.deposit +
                          (data[0].orderData[0].orderDetails
                            .daysBookingPrice *
                            20) /
                            100 +
                          (data[0].orderData[0].orderDetails
                            .daysBookingPrice *
                            18) /
                            100}
                        .00
                      </td>
                    ) : null} */}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="border p-2 m-2">
                      <small className="font-weight-bold text-capitalize">
                        Total Amount(In Words) :
                        {currency.countrycode === "INR"
                          ? toWordsIn.convert(orderAmount, { currency: true })
                          : toWordsUSD.convert(orderAmount, { currency: true })}
                        {/* Total Amount(In Words) : {convertNumberToWords(orderAmount)}
                       
                        Rupees Only
                        <br /> */}
                        <br />
                      </small>
                    </div>
                    <small className="p-2">
                      *This is system genarated Invoice . Signaure is not
                      required
                    </small>
                  </div>
                </div>
              </div>
              <div className=" d-flex justify-content-center  mt-5">
                <Button onClick={printDocument}>Print this out!</Button>
                {/* <ReactToPrint
                  trigger={() => <Button>Print this out!</Button>}
                  content={() => componentRef}
                /> */}
              </div>
              <div className=" d-flex justify-content-center  mt-5"></div>
            </div>
      ) : (
        <div className=""></div>
      )}
    </>
  );
}

// import React, { useEffect, useState, useRef } from "react";
// import WebService from "../service/WebService";
// import moment from "moment";
// import { ConfigFile } from "../service/ConfigFile";
// //import ReactDOMServer from "react-dom/server";
// import { ReactToPrint } from "react-to-print";
// import Reacttoprint from "../testpage/component/Reacttoprint";
// // import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
// const NewInvoice = (props) => {
//   const [data, setData] = useState([]);
//   const [status, setStatus] = useState(false);

//   const pathname = window.location.pathname;
//   const productid = pathname.substring(pathname.lastIndexOf("/") + 1);

//   const lastPart = window.location.pathname.split("/");
//   var parts = lastPart[2].split("/");
//   var partItem = parts[0];

//   // var numberToWords = require("number-to-words");
//   const componentRef = useRef();
//   // const handlePrint = Reacttoprint({
//   //   content: () => componentRef.current,
//   // });

//   useEffect(() => {
//     async function fetchMyAPI() {
//       try {
//         WebService.GetData(
//           `products/getOrderDetailsID?orderId=${partItem}&productID=${productid}`
//           // 'products/getOrderDetailsID?productID=62bd8f1920a0c3255800a799'
//         )
//           .then((res) => res.json())
//           .then((resJson) => {
//             setData(resJson.data);
//             setStatus(true);
//           });
//       } catch (e) {
//         console.log(e);
//       }
//     }
//     fetchMyAPI();
//   }, []);

//   // const handlePrint = ReactToPrint({
//   //   content: () => componentRef.current,

//   // });

//   return (
//     <>
//     <div>
//       <ReactToPrint
//         trigger={() => <button>Print this out!</button>}
//         content={() => componentRef.current}
//       />
//       <Reacttoprint ref={componentRef} />
//     </div>
//       {/* {status ? (
//         <div className="container">

//           <div className="row d-flex justify-content-center" >
//             <div className="col-md-8 shadow p-3  bg-white rounded mt-5 ">
//               <div className="card">
//                 <div className="d-flex flex-row p-2 justify-content-between">
//                   {" "}
//                   <div className="d-flex flex-column">
//                     {" "}
//                     <span className="font-weight-bold text-uppercase">
//                       ENTERX INC.
//                     </span>{" "}
//                     <small>
//                       Address : 1992 Lewis turner Blvd Suite <br /> 1067 Fort
//                       Walton Beach, FL, USA 32547
//                     </small>{" "}
//                     <small className="font-weight-bold text-uppercase">
//                       GSTIN : 38AISPH300HAFDV
//                     </small>
//                   </div>
//                   <div className="">
//                     <img
//                       className="img-fluid"
//                       src={
//                         ConfigFile.LocalUrl + "./Color logo - no background.png"
//                       }
//                       style={{ width: "18rem" }}
//                     />
//                   </div>
//                 </div>
//                 <div className="border border-1 border-secondary p-2 text-center mt-4 ">
//                   <span className="font-weight-bold text-uppercase ">
//                     TAX INVOICE
//                   </span>
//                 </div>
//                 <div className="table-responsive" style={{ padding: "0.8rem" }}>
//                   <table className="table table-border">
//                     <tbody>
//                       <tr className="content">
//                         <td className="font-weight-bold text-capitalize w-50">
//                           Party Details: {data[0].Userfirstname}
//                           {data[0].Userlastname} <br />
//                           GSTIN : JJJJKLO555668ET <br />
//                           Ph No : 9855556556565
//                           <br />
//                           Australia
//                         </td>
//                         <td className="font-weight-bold text-capitalize">
//                           {" "}
//                           Invoice No:#1 <br />
//                           Invoice Date : 14-09-2022
//                           <br />
//                           Australia
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </div>
//                 <div className="products p-2">
//                   <table
//                     className="table table-border border-bottom"
//                     style={{
//                       marginTop: "-1.5rem",
//                       display: "grid",
//                       gridTemplateColumns: "35% 30% 35%",
//                       padding: "0.5rem",
//                       textAlign: "left",
//                     }}
//                   >
//                     <td style={{ display: "grid" }}>
//                       <span>Trip Starts</span>
//                       <span>
//                         {" "}
//                         {moment(
//                           data[0].orderData[0].orderDetails.startDate
//                         ).format("MMMM Do YYYY")}
//                       </span>
//                     </td>

//                     <td style={{ display: "grid" }}>
//                       {data[0].type === "EXP" ? (
//                         <span>hours</span>
//                       ) : (
//                         <span>No. of Days</span>
//                       )}
//                       <span>
//                         {data[0].orderData[0].orderDetails.noOfDaysBooking}
//                       </span>
//                     </td>
//                     <td style={{ display: "grid" }}>
//                       <span>Trip Ends</span>
//                       <span>
//                         {" "}
//                         {moment(
//                           data[0].orderData[0].orderDetails.endDate
//                         ).format("MMMM Do YYYY")}
//                       </span>
//                     </td>
//                     <td style={{ display: "grid", paddingTop: 15 }}>
//                       <span>Date of Issue</span>
//                       <span>September 11tth 2022</span>
//                     </td>
//                     <td style={{ display: "grid", paddingTop: 15 }}>
//                       <span>Order Amount</span>
//                       <span>{data[0].orderAmount}.00</span>
//                     </td>
//                   </table>
//                 </div>
//                 <div className="products p-2">
//                   <table className="table table-borderless">
//                     <tbody>
//                       <tr>
//                         <td>Description</td>
//                         {data[0].type === "EXP" ? (
//                           <td>hours</td>
//                         ) : (
//                           <td>Days</td>
//                         )}
//                         {data[0].type === "EXP" ? (
//                           <td>Per hour cost</td>
//                         ) : (
//                           <td>Per day cost</td>
//                         )}
//                         <td className="text-center">Total</td>
//                       </tr>
//                       <tr className="content">
//                         <td>{data[0].title}</td>
//                         <td>
//                           {data[0].orderData[0].orderDetails.noOfDaysBooking}
//                         </td>
//                         <td>{data[0].orderData[0].orderDetails.perDayPrice}</td>
//                         <td className="text-center">
//                           {data[0].orderData[0].orderDetails.daysBookingPrice}
//                           .00
//                         </td>
//                       </tr>
//                       <tr className="content border">
//                         <td>Deposit Amount</td>
//                         <td></td>
//                         <td></td>
//                         <td className="text-center">
//                           {data[0].orderData[0].orderDetails.deposit}.00
//                         </td>
//                       </tr>
//                       {data[0].type === "car" ? (
//                         <tr className="content border">
//                           <td>Others</td>
//                           <td></td>
//                           <td></td>
//                           <td className="text-center">
//                             {data[0].orderData[2].hostPayment.insurence +
//                               data[0].orderData[2].hostPayment.youngDriverFee +
//                               data[0].orderData[2].hostPayment.delivery}
//                             .00
//                           </td>
//                         </tr>
//                       ) : null}
//                       {data[0].type === "home" ? (
//                         <tr className="content border">
//                           <td>Others</td>
//                           <td></td>
//                           <td></td>
//                           <td className="text-center">
//                             {data[0].orderData[2].hostPayment.homeCleaning +
//                               data[0].orderData[2].hostPayment.petFee}
//                             .00
//                           </td>
//                         </tr>
//                       ) : null}
//                       <tr className="content border">
//                         <td>Service fee (20%)</td>
//                         <td></td>
//                         <td></td>
//                         <td className="text-center">
//                           {(data[0].orderData[0].orderDetails.daysBookingPrice *
//                             20) /
//                             100}
//                           .00
//                         </td>
//                       </tr>
//                       <tr className="content border">
//                         <td>IGST (18%)</td>
//                         <td></td>
//                         <td></td>
//                         <td className="text-center">
//                           {(data[0].orderData[0].orderDetails.daysBookingPrice *
//                             18) /
//                             100}
//                           .00
//                         </td>
//                       </tr>
//                       <tr className="content border bg-warning">
//                         <td>Total Amount</td>
//                         <td></td>
//                         <td></td>
//                         {data[0].type === "car" ? (
//                           <td className="text-center">
//                             {data[0].orderData[0].orderDetails
//                               .daysBookingPrice +
//                               data[0].orderData[0].orderDetails.deposit +
//                               (data[0].orderData[0].orderDetails
//                                 .daysBookingPrice *
//                                 20) /
//                                 100 +
//                               (data[0].orderData[0].orderDetails
//                                 .daysBookingPrice *
//                                 18) /
//                                 100 +
//                               data[0].orderData[2].hostPayment.insurence +
//                               data[0].orderData[2].hostPayment.youngDriverFee +
//                               data[0].orderData[2].hostPayment.delivery}
//                             .00
//                           </td>
//                         ) : null}
//                         {data[0].type === "home" ? (
//                           <td className="text-center">
//                             {data[0].orderData[0].orderDetails
//                               .daysBookingPrice +
//                               data[0].orderData[0].orderDetails.deposit +
//                               (data[0].orderData[0].orderDetails
//                                 .daysBookingPrice *
//                                 20) /
//                                 100 +
//                               (data[0].orderData[0].orderDetails
//                                 .daysBookingPrice *
//                                 18) /
//                                 100 +
//                               data[0].orderData[2].hostPayment.homeCleaning +
//                               data[0].orderData[2].hostPayment.petFee}
//                             .00
//                           </td>
//                         ) : null}
//                         {data[0].type === "EXP" ? (
//                           <td className="text-center">
//                             {data[0].orderData[0].orderDetails
//                               .daysBookingPrice +
//                               data[0].orderData[0].orderDetails.deposit +
//                               (data[0].orderData[0].orderDetails
//                                 .daysBookingPrice *
//                                 20) /
//                                 100 +
//                               (data[0].orderData[0].orderDetails
//                                 .daysBookingPrice *
//                                 18) /
//                                 100}
//                             .00
//                           </td>
//                         ) : null}
//                       </tr>
//                     </tbody>
//                   </table>
//                 </div>
//                 <div className="border p-2 m-2">
//                   <small className="font-weight-bold text-capitalize">
//                     Total Amount(In Words) :
//                     <br />

//                     Rupees
//                   </small>
//                 </div>
//                 <small className="p-2">
//                   *This is system genarated Invoice . Signaure is not required
//                 </small>
//               </div>
//             </div>

//           </div>

//         </div>
//       ) : (
//         <div className=""></div>
//       )} */}
//     </>
//   );
// };

// export default NewInvoice;

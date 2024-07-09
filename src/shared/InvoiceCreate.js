// import React, { useRef } from "react";
// import { Button } from "react-bootstrap";
// import ReactToPrint from "react-to-print";

// class ComponentToPrint extends React.Component {
//   render() {
//     return (
//       <div>
//         <h2 style={{color: "green"}}>Attendance</h2>
//         <table>
//           <thead>
//             <th>S/N</th>
//             <th>Name</th>
//             <th>Email</th>
//           </thead>
//           <tbody>
//             <tr>
//               <td>1</td>
//               <td>Njoku Samson</td>
//               <td>samson@yahoo.com</td>
//             </tr>
//             <tr>
//               <td>2</td>
//               <td>Ebere Plenty</td>
//               <td>ebere@gmail.com</td>
//             </tr>
//             <tr>
//               <td>3</td>
//               <td>Undefined</td>
//               <td>No Email</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     );
//   }
// }

// export default function NewInvoice() {
//   let componentRef = useRef();

//   return (
//     <>
//       <div>
//         {/* button to trigger printing of target component */}
//         <ReactToPrint
//           trigger={() => <Button>Print this out!</Button>}
//           content={() => componentRef}
//         />

//         {/* component to be printed */}
//         <ComponentToPrint ref={(el) => (componentRef = el)} />
//       </div>
//     </>
//   );
// }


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


// // import React from "react";
// // import ReactToPrint from "react-to-print";
// // import PropTypes from "prop-types";

// // class InvoiceCreate extends React.Component {
// //     render() {
// //       return (
// //         <table>
// //           <thead>
// //             <th>column 1</th>
// //             <th>column 2</th>
// //             <th>column 3</th>
// //           </thead>
// //           <tbody>
// //             <tr>
// //               <td>data 1</td>
// //               <td>data 2</td>
// //               <td>data 3</td>
// //             </tr>
// //             <tr>
// //               <td>data 1</td>
// //               <td>data 2</td>
// //               <td>data 3</td>
// //             </tr>
// //             <tr>
// //               <td>data 1</td>
// //               <td>data 2</td>
// //               <td>data 3</td>
// //             </tr>
// //           </tbody>
// //         </table>
// //       );
// //     }
// //   }
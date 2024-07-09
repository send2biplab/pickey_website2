import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";

import car_list from "./cars/pages/CarList";
import CarDetails from "./cars/pages/CarDetails";
import LogIn from "./LoginSignup/LogIn";
import SignUp from "./LoginSignup/SignUP";
import CarFilter from "./cars/pages/CarFilter";
import BecameAHost_form from "./BecameAHost/pages/BecameAHost_form";
import SuccessPage from "./BecameAHost/pages/SuccessPage";
import ReviewCard from "./shared/ReviewCard";
// import HotelLlist from "./hotel/pages/HotelList";
//import HotelDetails from "./hotel/pages/HotelDetails";
//import HotelFilter from "./hotel/pages/HotelFilter";
import AccountSettings from "./UserProfile/Pages/AccountSettings";
import Notification from "./UserProfile/Pages/Notification";
import BookingPage from "./shared/BookingPage";
import PayOut from "./UserProfile/Pages/PayOut";
import Withdrawal_Request from "./UserProfile/Pages/Withdrawal_Request";
import Account_link from "./UserProfile/Pages/Account_link";
import ListPage from "./testpage/ListPage";
import Payment from "./testpage/Payment";
import Password from "./UserProfile/Pages/Password";
import Orderdetails from "./shared/Orderdetails";
import Orderlist from "./shared/Orderlist";
import About from "./UserProfile/Pages/About";
import Terms from "./UserProfile/Pages/Terms";
import Policy from "./UserProfile/Pages/Policy";
import PayOutCard from "./shared/PayOutCard";
import NewInvoice from "./shared/NewInvoice";
import ForgotPassword from "./LoginSignup/ForgotPassword";
import Otp from "./LoginSignup/Otp";
import SuccessFullPage from "./cars/pages/Successpage";
//import DateRange from "./cars/pages/ReactDateRenge";
import Canceled from "./cars/pages/Canceled";
import HomePage from "./cars/pages/HomePage";
import LinkMyAccount from "./UserProfile/LinkMyAccount";
import StripeAccount from "./UserProfile/StripeAccount";
import FavouriteList from "./shared/FavouriteList";
import EventCalender from "./UserProfile/EventCalender";
import Career from "./UserProfile/Pages/Career";

export default function App() {
  return (
    <div className="App">
      <Router>
        <Switch>
          {/* <Route exact path="/" component={CarsHome} /> */}
          <Route exact path="/" component={HomePage} />
          <Route path="/LogIn" component={LogIn} />
          <Route path="/sign_up" component={SignUp} />
          {/* <Route exact path="/car" component={CarsHome} /> */}
          <Route path="/car_list" component={car_list} />
          <Route path="/car_details" component={CarDetails} />
          <Route exact path="/car_filter/:seviceId" component={CarFilter} />
          <Route
            exact
            path="/became_a_host_form"
            component={BecameAHost_form}
          />

          <Route path="/success_page" component={SuccessPage} />

         
          <Route exact path="/test" component={ReviewCard} />
          {/* <Route exact path="/hotel_list" component={HotelLlist} /> */}
          {/* <Route exact path="/hotel_details" component={HotelDetails} /> */}
          {/* <Route exact path="/hotel_filter" component={HotelFilter} /> */}
          {/* <Route exact path='/user_profile' component={UserProfile} /> */}
          <Route exact path="/user_profile" component={AccountSettings} />
          <Route exact path="/notification" component={Notification} />
          <Route path="/booking_page" component={BookingPage} />
          <Route exact path="/payout" component={PayOut} />
          <Route exact path="/Account_link" component={Account_link} />
          <Route exact path="/Favourite_list" component={FavouriteList} />
          <Route exact path="/Event_Calender" component={EventCalender} />
          <Route
            exact
            path="/link_account/:userid/:accountNumber"
            component={LinkMyAccount}
          />
          <Route
            exact
            path="/Stripe_Account/:userId/:accountNumber"
            component={StripeAccount}
          />
          <Route
            exact
            path="/Withdrawal_Request"
            component={Withdrawal_Request}
          />
          <Route exact path="/password" component={Password} />
          <Route exact path="/listpage" component={ListPage} />
          <Route exact path="/payment" component={Payment}></Route>
          <Route path="/order_details" component={Orderdetails} />
          <Route exact path="/orderlist" component={Orderlist} />
          <Route exact path="/about" component={About} />
          <Route exact path="/privacy" component={Terms} />
          <Route exact path="/support" component={Policy} />
          <Route exact path="/career" component={Career} />
          <Route exact path="/card_payout" component={PayOutCard} />
          <Route path="/NewInvoice" component={NewInvoice} />
          <Route path="/forgot_password" component={ForgotPassword} />
          <Route path="/otp_screen" component={Otp} />
          <Route path="/SuccessFullPage" component={SuccessFullPage} />
         
          <Route path="/Canceled" component={Canceled} />

          <Redirect to="/" />
        </Switch>
      </Router>
    </div>
  );
}

import React, { useEffect, useState, useRef } from "react";
import cars_header_classes from "./CarHeader.module.scss";
import Navigation from "../../shared/Navigation";
import WebService from "../../service/WebService";
import { ConfigFile } from "../../service/ConfigFile";
import Autocomplete from "react-google-autocomplete";
import swal from "sweetalert";
import DtPicker from "react-calendar-datetime-picker";
import "react-calendar-datetime-picker/dist/index.css";
import moment from "moment";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { Link, useHistory } from "react-router-dom";
import Slider from "react-slick";

import { Container } from "react-bootstrap";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import DatePicker from "react-datepicker";
import CategoryIcon from "@mui/icons-material/Category";

export default function CarHeader({
  sendDataToParent,
  categoryData,
  subCat,
  subCatData,
}) {

  const subCatValue = [];
  subCatValue.push(subCatData);
  var settings = {
    dots: false,
    infinite: true,
    // speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
  };
  const [data, setData] = useState([]);
  const [startDate1, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [slider, setSlider] = useState([]);
  const [service, setService] = useState("");
  const [selected, setSelected] = useState("");
  const [locationInput, setLocationInput] = useState([]);
  const [subCatItemData, setSubCatItemData] = useState([]);
  const history = useHistory();
  const [status, setStatus] = useState(false);
  const isAuthenticated = localStorage.getItem("isAuthenticated");
  const current = new Date();
  const mpnthh = current.getMonth() + 1;

  const address = JSON.parse(window.sessionStorage.getItem("bookingDetails"));
  const defaultValue = {
    from: address
      ? address.startdate
      : {
          year: current.getFullYear(),
          month: mpnthh,
          day: current.getDate(),
        },
    to: address
      ? address.endDate
      : { year: current.getFullYear(), month: mpnthh, day: current.getDate() },
  };


  const [bookDetails, setBookDetails] = useState({
    startdate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    service_name: "",
    seviceId: "",
    startDateTime: "",
    endDateTime: "",
  });
  const [date, setDate] = useState(defaultValue);
  useEffect(() => {
    setStatus(true);
    async function fetchMyAPI() {
      const locationData = localStorage.getItem("location");
      const loadedLocation = JSON.parse(locationData);
      if (loadedLocation) {
        setLocation(loadedLocation);
      }
      const heroSection = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "HeroSlider" }),
      };
      WebService.PostData("products/common_getdata", heroSection)
        .then((response) => response.json())
        .then((response) => {
          let markers = [];
          for (var i = 0; i < response.data.length; i++) {
            if (response.data[i].imageType === "web") {
              markers.push({
                title: response.data[i].title,
                description: response.data[i].description,
                image: response.data[i].image,
              });
            }
          }
          setSlider(markers);
        });

      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "category" }),
      };
      WebService.PostData("products/common_getdata", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          // console.log("responseDataVal", response.data);
          setData(response.data);
          setBookDetails({
            ...bookDetails,
            service_name: response.data[0].value,
            seviceId: response.data[0]._id,
            startdate: defaultValue.from,
            endDate: defaultValue.to,
          });
          const bookingData1 = {
            startdate: defaultValue.from,
            endDate: defaultValue.to,
            startTime: "",
            endTime: "",
            service_name: response.data[0].value,
            seviceId: response.data[0]._id,
          };

          setSelected(response.data[0]._id);

          setService(response.data[0].value);
          sendDataToParent(response.data[0]);
          window.sessionStorage.setItem(
            "bookingDetails",
            JSON.stringify(bookingData1)
          );
        });
      setStatus(false);
    }
    setLocationInput(
      JSON.parse(window.sessionStorage.getItem("selectedAddress"))
    );
    fetchMyAPI();
  }, []);
  const handleCalendarClose = () => {
    if (date === null) {
    } else {
      const stdate = moment(startDate1).format("HH:mm").split(":");
      const enddate = moment(endDate).format("HH:mm").split(":");
      date.from["hour"] = stdate[0];
      date.from["minute"] = stdate[1];
      date.to["hour"] = enddate[0];
      date.to["minute"] = enddate[1];
      const newstartDate = moment(date.from).subtract(1, "month").format(); ///start
      const newendDate = moment(date.to).subtract(1, "month").format();
      var date1 = new Date(newstartDate);
      var date2 = new Date(newendDate);
      const startDate11 = moment(date1.getTime());
      const timeEnd1 = moment(date2.getTime());
      const diff = timeEnd1.diff(startDate11);
      const diffDuration = moment.duration(diff);
      setBookDetails({
        ...bookDetails,
        startdate: date.from,
        endDate: date.to,
        startTime: stdate,
        endTime: enddate,
        startDateTime: date1,
        endDateTime: date2,
      });
    }
  };
  const handleLocation = (place) => {
    setLocationInput(place);
  };
  const loadedLocation = localStorage.getItem("location")
    ? JSON.parse(localStorage.getItem("location"))
    : [];
  const [location, setLocation] = useState(loadedLocation);
  const FindCar = async () => {
    if (!locationInput.formatted_address == "") {
      window.sessionStorage.setItem(
        "selectedAddress",
        JSON.stringify(locationInput)
      );
      window.sessionStorage.setItem(
        "bookingDetails",
        JSON.stringify(bookDetails)
      );
      history.push({
        pathname: "/car_filter/" + bookDetails.seviceId,
        state: {
          subCatID: subCatItemData.length === 0 ? subCatValue : subCatItemData,
          catName: bookDetails.service_name,
        },
      });
    } else {
      swal({
        text: " Wrong Input!, Please Select Location. ",
      });
      return false;
    }
  };
  // <Link to={"/booking_page/" + props.data._id}>
  // </Link>
  const minDate = {
    year: moment().toDate().getFullYear(),
    month: moment().toDate().getMonth() + 1,
    day: moment().toDate().getDate(),
  };
  const filterPassedTime = (time) => {
    const currentDate = new Date();
    const blockDate = new Date(bookDetails.startdate);
    const selectedDate = new Date(time);
    if (
      currentDate.getDate() === blockDate.getDate() &&
      currentDate.getMonth() === blockDate.getMonth() &&
      currentDate.getFullYear() === blockDate.getFullYear()
    ) {
      return currentDate.getTime() < selectedDate.getTime();
    } else {
      return "00.00";
    }
  };

  const categorySclected = async (e, name, value) => {
    setStatus(true);
    setBookDetails({
      ...bookDetails,
      service_name: value,
      seviceId: e._id,
    });

    sendDataToParent(e);

    setSelected(e._id);

    setService(value);

    setStatus(false);
  };
  const setCatId = (e) => {
    const storeCatId = e.target.value;
    const subItemData = categoryData.find((u) => u._id === storeCatId);
    let itemvALUE = [];
    itemvALUE.push(subItemData);
    setSubCatItemData(itemvALUE);
    // console.log("itemvALUE", itemvALUE);
    // setSubCatId(storeCatId);

    // let subItem = subItemData;

    // setSubCatItemData(subItem);
    // let itemvALUE = [];
    // itemvALUE.push(subItem);
    // console.log("itemvALUE", itemvALUE);
    // setItemData(itemvALUE);
    // console.log("subItem", subItem);
    // subItem.push(subItemData);
    // setSubCatItemData(subItem);

    // setSubCatId(storeCatId);
  };

  return (
    <>
      <section className={cars_header_classes.header_container}>
        <nav className={cars_header_classes.navigation_container}>
          <Navigation
            loginstatus={isAuthenticated}
            locatioData={location}
            className={cars_header_classes.ipad_view}
          />
        </nav>
        <Slider {...settings}>
          {slider.map((item, index) => (
            <div key={index}>
              <img
                src={ConfigFile.BaseUrl + item.image[0].path}
                alt=""
                className={cars_header_classes.slick_image}
              />
            </div>
          ))}
        </Slider>
        <div className={cars_header_classes.header_links_container}>
          <div className={cars_header_classes.header_links}>
            {data.map((item, index) => (
              <div
                key={index}
                onClick={(e) => categorySclected(item, item.name, item.value)}
              >
                <div
                  className={`${
                    selected === item._id ? "selected" : "unselected"
                  }`}
                  id={item._id}
                >
                  <div>
                    {" "}
                    <img
                      src={ConfigFile.BaseUrl + item.image.path}
                      // style={{ height: 70 }}
                      alt=""
                    />{" "}
                    <p className={cars_header_classes.itemText}>{item.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {categoryData.length === 0 || status ? null : (
        <Container>
          <section className={cars_header_classes.searchSection}>
            <div className={cars_header_classes.grid_container}>
              {/* <div></div> */}
              <div className={cars_header_classes.auto_complete}>
                <div className="d-flex">
                  <div className={cars_header_classes.icon_margin}>
                    <LocationOnIcon style={{ color: "#000", width: "16px" }} />
                  </div>
                  <div className={cars_header_classes.margin_up}>
                    <label> Where </label>
                  </div>
                </div>
                <Autocomplete
                  apiKey={ConfigFile.GoogleAuto}
                  defaultValue={
                    locationInput ? locationInput.formatted_address : ""
                  }
                  className={cars_header_classes.autoComplete}
                  onPlaceSelected={(place) => handleLocation(place)}
                  options={{
                    types: ["(regions)"],
                    componentRestrictions: {
                      country: ["us", "in", "pak", "ca"],
                    },
                  }}
                />
              </div>
              <div className={cars_header_classes.date_picker_margin}>
                <div className={cars_header_classes.date_picker}>
                  <div className="d-flex">
                    <div className={cars_header_classes.icon_margin}>
                      <CalendarMonthIcon
                        style={{ color: "#000", width: "16px" }}
                      />
                    </div>
                    <div className={cars_header_classes.margin_up}>
                      <label> Select date </label>
                    </div>
                  </div>
                  <DtPicker
                    type="range"
                    minDate={minDate}
                    initValue={defaultValue}
                    fromLabel="Start"
                    autoClose={false}
                    onChange={setDate}
                    onCalenderHide={handleCalendarClose}
                  />
                </div>
              </div>
              <div className={cars_header_classes.display_time}>
                <div className={cars_header_classes.date_picker_margin}>
                  <div className={cars_header_classes.date_picker}>
                    <div className="d-flex">
                      <div className={cars_header_classes.icon_margin}>
                        <QueryBuilderIcon
                          style={{ color: "#000", width: "16px" }}
                        />
                      </div>
                      <div className={cars_header_classes.margin_up}>
                        <label> Start time </label>
                      </div>
                    </div>
                    <div className={cars_header_classes.displayfles}>
                      <div className={cars_header_classes.marginright}>
                        <DatePicker
                          selected={startDate1}
                          onChange={(date) => setStartDate(date)}
                          placeholderText="Click to select a Start date"
                          showTimeSelect
                          filterTime={filterPassedTime}
                          showTimeSelectOnly
                          timeIntervals={30}
                          timeCaption="Start Time"
                          dateFormat="h:mm aa"
                          onCalendarClose={handleCalendarClose}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={cars_header_classes.date_picker_margin}>
                  <div className={cars_header_classes.date_picker}>
                    <div className="d-flex">
                      <div className={cars_header_classes.icon_margin}>
                        <QueryBuilderIcon
                          style={{ color: "#000", width: "16px" }}
                        />
                      </div>
                      <div className={cars_header_classes.margin_up}>
                        <label> End time </label>
                      </div>
                    </div>
                    <div className={cars_header_classes.displayfles}>
                      <div className={cars_header_classes.marginright}>
                        <DatePicker
                          selected={endDate}
                          onChange={(date) => setEndDate(date)}
                          placeholderText="Click to select a End date"
                          showTimeSelect
                          showTimeSelectOnly
                          timeIntervals={30}
                          timeCaption="End Time"
                          dateFormat="h:mm aa"
                          onCalendarClose={handleCalendarClose}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={cars_header_classes.category_section}>
                <div className="d-flex">
                  <div className={cars_header_classes.icon_margin}>
                    <CategoryIcon style={{ color: "#000", width: "16px" }} />
                  </div>
                  <div className={cars_header_classes.margin_up}>
                    <label>Choose Category</label>
                  </div>
                </div>
                <div className={cars_header_classes.dropdown_container}>
                  <select
                    name="cars"
                    id="cars"
                    className={cars_header_classes.dropdown_toggle}
                    onChange={(e) => setCatId(e)}
                  >
                    {categoryData.map((item, key) => (
                      <option value={item._id} key={key}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className={cars_header_classes.searchButtonContainer}>
              {/* <Link to={"/car_filter/" + bookDetails.seviceId}> */}
              <button
                onClick={FindCar}
                type="button"
                className={cars_header_classes.searchButton}
              >
                Search
                <ArrowRightAltIcon style={{ color: "yellow" }} />
              </button>
              {/* </Link> */}
            </div>
          </section>
        </Container>
      )}
    </>
  );
}

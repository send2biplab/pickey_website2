import React, { useEffect, useState, useRef } from "react";
import Responsive from "../../shared/Responsive";
import CarCard from "../../shared/CarCard";
import all_cars_classes from "./AllCars.module.scss";
import cars_header_classes from "./CarHeader.module.scss";
import SpaceBetween from "../../shared/SpaceBetween";
import WebService from "../../service/WebService";
import { ConfigFile } from "../../service/ConfigFile";
import Autocomplete from "react-google-autocomplete";
import DtPicker from "react-calendar-datetime-picker";
import { Container } from "react-bootstrap";
import moment from "moment";
import swal from "sweetalert";
import { useHistory } from "react-router-dom";
import DatePicker from "react-datepicker";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import CategoryIcon from "@mui/icons-material/Category";

export default function AllCars(props) {
  const history = useHistory();
  const pathname = history.location.pathname;
  const lastItem = pathname.substring(pathname.lastIndexOf("/") + 1);
  const ser = pathname.split("/");
  const seviceId = ser[2];
  const catName = ser[3];
  const makeVal = lastItem === "Make" ? ser[4] : null;
  const carId = lastItem === "Subcat" ? ser[4] : null;
  const [status, setStatus] = useState(false);
  const [subCatItemData, setSubCatItemData] = useState([]);
  const [carData, setCarData] = useState([]);

  const [location, setLocation] = useState({});
  const [locationInput, setLocationInput] = useState([]);
  const [date, setDate] = useState(null);

  const handleLocation = (place) => {
    setLocationInput(place);
  };
  const bookingg = window.sessionStorage.getItem("bookingDetails");
  const selectedAddress = window.sessionStorage.getItem("selectedAddress");

  const address = JSON.parse(selectedAddress);
  const [startDate1, setStartDate] = useState(new Date());
  const [categoryData, setCategoryData] = useState([]);
  const [endDate, setEndDate] = useState(new Date());
  const oldlocation = window.sessionStorage.getItem("selectedAddress");
  const oldLocationData = JSON.parse(oldlocation);
  const loadingSubCatData = [];
  const loadingSubCatZero = categoryData?.[0] || false;
  loadingSubCatData.push(loadingSubCatZero);
  const {
    service_name,
    // seviceId,
    endDate: oldEnddate,
    startdate: oldStartdate,
  } = JSON.parse(window.sessionStorage.getItem("bookingDetails"));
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
        pathname: "/car_filter/" + seviceId,
        // pathname: routes.userDetails,
        state: {
          subCatID:
            subCatItemData.length > 0 ? subCatItemData : loadingSubCatData,
          serviceId: seviceId,
          catName: catName,
        },
      });
    } else {
      swal({
        text: " Wrong Input!, Please Select Location. ",
      });
      return false;
    }
  };
  const setCatId = (e) => {
    const storeCatId = e.target.value;
    const subItemData = categoryData.find((u) => u._id === storeCatId);
    let itemvALUE = [];
    itemvALUE.push(subItemData);
    setSubCatItemData(itemvALUE);
  };
  //const bookingg=JSON.parse(booking);
  const [bookDetails, setBookDetails] = useState({
    startdate: oldStartdate,
    endDate: oldEnddate,
    startTime: "",
    endTime: "",
    service_name: service_name,
    seviceId: "",
    startDateTime: "",
    endDateTime: "",
    brandId: "",
  });

  const checkLocalData = true;
  const defaultValue = {
    from: oldStartdate,
    to: oldEnddate,
  };
  const handleCalendarClose = () => {
    if (date.to === null) {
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
  useEffect(() => {
    setLocation(oldLocationData);
    async function fetchMyAPI() {
      const categoryValue = window.sessionStorage.getItem("categoryDataValue");
      const getcategoryData = JSON.parse(categoryValue);
      setCategoryData(getcategoryData);
      if (checkLocalData) {
       
        const { geometry } = address;
        const { lat, lng } = geometry.location;
        const filterCar = [];
        if (makeVal) {
          let vehicleData = {
            make: makeVal,
          };
          filterCar.push(vehicleData);
        }
        if (carId) {
          let subCat = {
            carType: carId,
          };
          filterCar.push(subCat);
        }
        const filterHome = [];
        if (carId) {
          const proptype = {
            homeTypeData: carId,
          };
          filterHome.push(proptype);
        }
        if (makeVal) {
          const property = {
            propertyType: makeVal,
          };
          filterHome.push(property);
        }
        const filterExp = [];
        if (carId) {
          const expId = {
            expType: carId,
          };
          filterExp.push(expId);
        }
       

        let filter = [];
        switch (catName) {
          case "car":
            filter = filterCar;
            break;
          case "home":
            filter = filterHome;
            break;
          case "EXP":
            filter = filterExp;
            break;
          default:
            filter = [];
        }
        const optionData = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lat,
            lng,
            startDate: moment(bookDetails.startdate).format(),
            endDate: moment(bookDetails.endDate).format(),
            startTime: bookDetails.startTime,
            endTime: bookDetails.endTime,
            type: catName,
            skip: 0,
            limit: 50,
            filter,
          }),
        };
  
        WebService.PostData("products/nearbyme", optionData)
          .then((res) => res.json())
          .then((resJson) => {
            if (resJson.status === "success") {
              setCarData(resJson.data);
              setStatus(true);
            }
          });
      }
      setLocationInput(
        JSON.parse(window.sessionStorage.getItem("selectedAddress"))
      );
    }
    fetchMyAPI();
  }, []);



  const minDate = {
    year: moment().toDate().getFullYear(),
    month: moment().toDate().getMonth() + 1,
    day: moment().toDate().getDate(),
  };

  return (
    <>
      {status ? (
        <section className={all_cars_classes.all_cars_container}>
       
          <h3>
            {" "}
           
          </h3>
          <Container>
            <section className={cars_header_classes.searchSection}>
              <div className={cars_header_classes.grid_container}>
               
                <div className={cars_header_classes.auto_complete}>
                  <div className="d-flex">
                    <div className={cars_header_classes.icon_margin}>
                      <LocationOnIcon
                        style={{ color: "#000", width: "16px" }}
                      />
                    </div>
                    <div className={cars_header_classes.margin_up}>
                      <label> Where </label>
                    </div>
                  </div>
                  <Autocomplete
                    apiKey={ConfigFile.GoogleAuto}
                    defaultValue={location ? location.formatted_address : ""}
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
                <button
                  onClick={() => FindCar()}
                  type="button"
                  className={cars_header_classes.searchButton}
                >
                  Search
                  <ArrowRightAltIcon style={{ color: "yellow" }} />
                </button>
              </div>
            </section>
          </Container>

          <div className={all_cars_classes.add_filter_container}>
            <SpaceBetween>
              <div>
                {" "}
               
              </div>
              <div>
                {" "}
               
              </div>
            </SpaceBetween>
          </div>

          {carData.length === 0 ? (
            <div>
              <h2 className={all_cars_classes.no_more_heading}>
                {" "}
                No more result{" "}
              </h2>
            </div>
          ) : (
            <Responsive>
              {carData.map((item, index) => (
                <div className={all_cars_classes.list_responcive} key={index}>
                  <CarCard
                    car_image
                    src={ConfigFile.BaseUrl + item.uploadedImage[0].path}
                    title={item.title}
                    star="4"
                    currencyIcon={item.currency.icon}
                    rentHour={item.perhour}
                    rent={item.price_perday}
                    id={item._id}
                    cat_type={item.cat_type}
                  />
                </div>
              ))}
            </Responsive>
          )}
          
        </section>
      ) : (
        <section>
          <SkeletonTheme>
            <Skeleton />

            <Skeleton
              width={1100}
              height={100}
              style={{ marginBottom: "1rem" }}
            />

            <Skeleton width={500} />

            {carData.length === 0 ? (
              <div className="d-flex justify-content-center m-4">
                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />

                <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              </div>
            ) : (
              <div className="d-flex justify-content-center">
                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />

                <Skeleton width={150} height={180} style={{ margin: "1rem" }} />
              </div>
            )}
          </SkeletonTheme>

          <Skeleton
            width={1150}
            height={300}
            style={{ marginBottom: "0.5rem" }}
          />
        </section>
      )}
    </>
  );
}

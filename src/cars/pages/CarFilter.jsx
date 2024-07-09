import React, { useEffect, useState, useRef, useParams } from "react";

import Responsive from "../../shared/Responsive";
import { Link, useHistory } from "react-router-dom";
import WebService from "../../service/WebService";
import all_cars_classes from "../components/AllCars.module.scss";
import cars_header_classes from "../components/CarHeader.module.scss";
import Autocomplete from "react-google-autocomplete";
import DtPicker from "react-calendar-datetime-picker";
import "react-calendar-datetime-picker/dist/index.css";
import CarCard from "../../shared/CarCard";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
// import NavBar from "../../shared/NavBar";
import { Audio, Circles, ColorRing } from "react-loader-spinner";
import SearchNavigation from "../../shared/SearchNavigation";
import car_filter_classes from "./CarFilter.module.scss";
import { Accordion, Container, ListGroup } from "react-bootstrap";
import AccordionHeader from "react-bootstrap/esm/AccordionHeader";
import AccordionBody from "react-bootstrap/esm/AccordionBody";
import AccordionItem from "react-bootstrap/esm/AccordionItem";
// import ToggleIcon from "../../shared/ToggleIcon";
import SpaceBetween from "../../shared/SpaceBetween";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
// import GoogleMapReact from "google-map-react";
import RoomIcon from "@mui/icons-material/Room";
import LoadingPage from "../../shared/LoadingPage";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import test_page_classes from "../../../src/testpage/TestPage.module.scss";
// import SearchIcon from "@material-ui/icons/Search";
import CategoryIcon from "@mui/icons-material/Category";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import { Range } from "react-range";
import { Slider } from "@material-ui/core";
// import Slider, { Range } from "rc-slider";
import "react-loading-skeleton/dist/skeleton.css";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  LoadScript,
} from "@react-google-maps/api";
import { ConfigFile } from "../../service/ConfigFile";

import Switch from "react-switch";

import "reactjs-popup/dist/index.css";
import Footer from "../../shared/Footer";
import MapIcon from "@mui/icons-material/Map";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import TuneIcon from "@mui/icons-material/Tune";

export default function CarFilter(props) {
  const history = useHistory();
  const pathname = history.location.pathname;
  const lastItem = pathname.substring(pathname.lastIndexOf("/") + 1);
  const filterCar = [
    { featureValue: [] },
    { vehicale: {} },
    { carTypeId: [history.location.state.subCatID[0]._id] },
    { price: {} },
    { distance: {} },
    { carData: { teansmission: null, seat: null, isElectrical: false } },
  ];
  const homeFilter = [
    {
      homeType: [history.location.state.subCatID[0]._id],
    },
    {
      propertyType: [],
    },
    {
      homeFeatures: [],
    },
    { price: {} },
    {
      homeData: { placeType: "", guest: "", bathroomType: "" },
    },
  ];
  const expFilter = [
    { expType: [history.location.state.subCatID[0]._id] },
    { price: {} },
  ];
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "AIzaSyBCszp5-Zs8ICl6hczTUjJ6CVbjwj581-Q",
  });
  const [searchprogress, setsearchprogress] = useState(false);

  const [search, setSearch] = useState(true);
  const [price, setPrice] = useState({
    min: "",
    max: "",
    minDistance: "",
    maxDistance: "",
  });
  const [responseLoader, setResponseLoader] = useState(false);
  const [searchMap, setSearchMap] = useState(false);
  const [modal, setModal] = useState([]);
  const [data, setData] = useState([]);
  const [make, setMake] = useState([]);
  const [checked, setchecked] = useState(false);
  const [value, setValue] = useState("");
  const [carSaetvalue, setCarSeatValue] = useState("");
  const [placeType, setPlaceType] = useState("");
  const [bedroom, setBedroom] = useState("");
  const [bathroom, setBathroom] = useState("");
  const [bathroomType, setBathroomType] = useState("");
  const [guestNo, setGuestNo] = useState("");
  const [pushData, setPushData] = useState([]);
  const [pushProperty, setPushProperty] = useState([]);
  const [showMap, setShowMap] = useState(false);
  const [showList, setShowList] = useState(true);
  const [showFilter, setShowFilter] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minDistance, setMinDistance] = useState("");
  const [maxDistance, setMaxDistance] = useState("");
  const [pushCarTypeData, setPushCarTypeData] = useState([]);
  const [brand, setBrand] = useState("");
  const [selected, setSelected] = useState({});
  const carId = selected?.data?._id || false;
  const [status, setStatus] = useState(false);
  const [made, setMade] = useState("");
  const [option, setOption] = useState({});
  const [carType, setCarType] = useState([]);
  const [modaldata, setModaldata] = useState([]);
  const [multipleLocation, setMultipleLocation] = useState([]);
  console.log("multipleLocation", JSON.stringify(multipleLocation));
  const [valuesData, setValuesData] = useState([100, 1000]);
  const [distanceData, setDistanceData] = useState([100, 1000]);
  const [carData, setCarData] = useState([]);
  const [location, setLocation] = useState({});
  const [date, setDate] = useState(null);
  const [open, setOpen] = useState(false);
  const refOne = useRef(null);
  const bookingg = window.sessionStorage.getItem("bookingDetails");
  const selectedAddress = window.sessionStorage.getItem("selectedAddress");
  const booking = JSON.parse(bookingg);
  const address = JSON.parse(selectedAddress);
  const [startDate1, setStartDate] = useState(new Date());
  const [endDate2, setEndDate] = useState(new Date());
  const [storedata, setStoredata] = useState();
  const [propertyData, setPropertyData] = useState([]);
  const [selectedFile, setSelectedFile] = useState({});
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const currencyIcon = getuserProfile?.currency?.icon || false;
  const [defaultCurrency, setDefaultCurrency] = useState("");
  const [profiledata, setProfileData] = useState({});
  const {
    service_name,
    endDate: oldEnddate,
    startdate: oldStartdate,
  } = JSON.parse(window.sessionStorage.getItem("bookingDetails"));
  const [bookDetails, setBookDetails] = useState({
    startdate: oldStartdate,
    endDate: oldEnddate,
    startTime: "",
    endTime: "",
    service_name: history.location.state.catName,
    seviceId: "",
    startDateTime: "",
    endDateTime: "",
  });
  const startdate = moment(bookDetails.startdate).format();
  const endDate = moment(bookDetails.endDate).format();
  const checkLocalData = true;
  const defaultValue = {
    from: oldStartdate,
    to: oldEnddate,
  };
  const handleCalendarClose = () => {
    if (date.to === null) {
    } else {
      const stdate = moment(startDate1).format("HH:mm").split(":");
      const enddate = moment(endDate2).format("HH:mm").split(":");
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
  // const checklocationSet = location?.geometry?.location || false;

  // const DatacationSet = JSON.stringify(location?.geometry?.location);
  // const { lat, lng } = JSON.parse(DatacationSet);
  const dataFilter = () => {
    setPushCarTypeData([]);
    setPushData([]);
    setPushProperty([]);
    const checklocationSet = location?.geometry?.location || false;
    if (checklocationSet) {
      const DatacationSet = JSON.stringify(location?.geometry?.location);
      const { lat, lng } = JSON.parse(DatacationSet);
      const defaultProps = {
        center: {
          // lat: 22.642,
          // lng: 88.4312,
          lat: lat,
          lng: lng,
        },
        zoom: 11,
      };
      setDefaultLoacation(defaultProps);
      let filter = [];
      // switch (service_name) {
      switch (history.location.state.catName) {
        case "car":
          filter = filterCar;
          break;
        case "home":
          filter = homeFilter;
          break;
        case "EXP":
          filter = expFilter;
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
          type: history.location.state.catName,
          startDate: startdate,
          endDate: endDate,
          car_type: history.location.state.subCatID[0]._id,
          brand: made,
          skip: 0,
          limit: 0,
          filter: filter,
        }),
      };
      WebService.PostData("products/productfilter", optionData)
        .then((response) => response.json())
        .then((resJson) => {
          if (resJson.status === "success") {
            setDefaultCurrency(resJson?.data?.[0]?.currency?.icon);
            const markers = [];
            for (let i = 0; i < resJson.data.length; i++) {
              if (resJson.data[i].location) {
                markers.push({
                  location: {
                    lat: resJson.data[i].location.coordinates[0],
                    lng: resJson.data[i].location.coordinates[1],
                  },
                  data: {
                    _id: resJson.data[i]._id,
                    user_id: resJson.data[i].user_id,
                    cat_type: resJson.data[i].cat_type,
                    seater: resJson.data[i].cat_type.seater,
                    car_features: resJson.data[i].car_features,
                    desc: resJson.data[i].desc,
                    price_perday: resJson.data[i].price_perday,
                    rentHour: resJson.data[i].perhour,
                    title: resJson.data[i].title,
                    uploadedImage: resJson.data[i].uploadedImage,
                    currency: resJson.data[i].currency.icon,
                  },
                });
              }
            }
            setMultipleLocation(markers);
          }
        });
    }
  };
  const setLocationData = (place) => {
    setLocation(place);
  };
  const minDate = {
    year: moment().toDate().getFullYear(),
    month: moment().toDate().getMonth() + 1,
    day: moment().toDate().getDate(),
  };
  const containerStyle = {
    width: "auto",
    height: "100%",
  };
  const filterPassedTime = (time) => {
    const currentDate = new Date();
    const selectedDate = new Date(time);
    const { year, month, day } = bookDetails.startdate;
    const compareCurrentDate = moment(currentDate).format("YYYY-MM-DD");
    const selectedstartDate = moment(year + "-" + month + "-" + day).format(
      "YYYY-MM-DD"
    );
    if (compareCurrentDate === selectedstartDate) {
      return currentDate.getTime() < selectedDate.getTime();
    } else {
      return currentDate.getTime();
    }
  };
  const { seviceId } = JSON.parse(
    window.sessionStorage.getItem("bookingDetails")
  );
  const { geometry } = JSON.parse(
    window.sessionStorage.getItem("selectedAddress")
  );
  const defaultProps = {
    center: {
      // lat: 22.642,
      // lng: 88.4312,
      lat: geometry.location.lat,
      lng: geometry.location.lng,
    },
    zoom: 11,
  };
  const [defaultLocation, setDefaultLoacation] = useState(defaultProps);
  const onSelect = (item) => {
    setSelected(item);
  };
  const userid = localStorage.getItem("useid");
  const token = localStorage.getItem("Authorization");
  useEffect(() => {
    // setCarType(history.location.state.subCatItem);
    async function fetchMyAPI() {
      setPushCarTypeData(history.location.state.subCatID);
      setLocation(address);
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: history.location.state.catName }),
      };
      WebService.PostData("products/getAllCarfeactures", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          setData(response.data);
          setStatus(true);
        });
      const requestData = {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      };
      WebService.PostData(
        `products/getSubcategoryByid?fkCatId=${lastItem}`,
        requestData
      )
        .then((res) => res.json())
        .then((resJson) => {
          if (resJson.status === "success") {
            setCarType(resJson.data);
          }
        });
      WebService.GetData("products/getAllcar_brand")
        .then((res) => res.json())
        .then((resJson) => {
          setMake(resJson.data);
        });
      const homePropertyOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ table_name: "HomeType" }),
      };
      const homePropertyresponse = await WebService.PostData(
        "products/common_getdata",
        homePropertyOptions
      );
      const getPropertyJson = await homePropertyresponse.json();
      if (getPropertyJson.status === "success") {
        setPropertyData(getPropertyJson.data);
      }
    }
    fetchMyAPI();
    _load();
    // onFilterData();
  }, []);
  const _load = () => {
    setSearchMap(false);
    try {
      let filter = [];
      // switch (service_name) {
      switch (history.location.state.catName) {
        case "car":
          filter = filterCar;
          break;
        case "home":
          filter = homeFilter;
          break;
        case "EXP":
          filter = expFilter;
          break;
        default:
          filter = [];
      }
      const reqData = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lat: geometry.location.lat,
          lng: geometry.location.lng,
          type: history.location.state.catName,
          skip: 0,
          // startDate: oldStartdate,
          // endDate: oldEnddate,
          startDate: moment(oldStartdate).format(),
          endDate: moment(oldEnddate).format(),
          // car_type: get_type.bookingDetails.subCatid,
          car_type: history.location.state.subCatID[0]._id,
          brand: made,
          limit: 0,
          filter: filter,
        }),
      };
      console.log("reqDataLoad", reqData.body);
      WebService.PostData("products/productfilter", reqData)
        .then((response) => response.json())
        .then((resJson) => {
          console.log("resJson", JSON.stringify(resJson));
          if (resJson.status === "success") {
            setDefaultCurrency(resJson?.data?.[0]?.currency?.icon);
            const markers = [];
            for (let i = 0; i < resJson.data.length; i++) {
              if (resJson.data[i].location) {
                markers.push({
                  location: {
                    lat: resJson.data[i].location.coordinates[0],
                    lng: resJson.data[i].location.coordinates[1],
                  },
                  data: {
                    _id: resJson.data[i]._id,
                    user_id: resJson.data[i].user_id,
                    cat_type: resJson.data[i].cat_type,
                    seater: resJson.data[i].cat_type.seater,
                    car_features: resJson.data[i].car_features,
                    desc: resJson.data[i].desc,
                    price_perday: resJson.data[i].price_perday,
                    rentHour: resJson.data[i].perhour,
                    title: resJson.data[i].title,
                    uploadedImage: resJson.data[i].uploadedImage,
                    currency: resJson.data[i].currency.icon,
                  },
                });
              }
            }
            setMultipleLocation(markers);
          }
        });
    } catch (e) {
      console.log(e);
    }
  };
  const handleChanged = (checked) => {
    setchecked(checked);
  };
  const onFeature = (data) => {
    const check_index = pushData.findIndex((Item) => Item._id === data._id);
    if (check_index !== -1) {
      const newData = pushData.filter((Item) => Item._id != data._id);
      setPushData(newData);
    } else {
      setPushData([...pushData, data]);
    }
  };
  const onPropertyFeature = (data) => {
    const check_index = pushProperty.findIndex((Item) => Item._id === data._id);
    if (check_index !== -1) {
      const newData = pushProperty.filter((Item) => Item._id != data._id);
      setPushProperty(newData);
    } else {
      setPushProperty([...pushProperty, data]);
    }
  };
  const onChangeCheck = (data) => {
    const check_index = pushData.findIndex((Item) => Item._id === data._id);
    if (check_index !== -1) {
      return true;
    } else {
      return false;
    }
  };
  const onChangeProperyCheck = (data) => {
    const check_index = pushProperty.findIndex((Item) => Item._id === data._id);
    if (check_index !== -1) {
      return true;
    } else {
      return false;
    }
  };
  const onCarType = (data) => {
    const check_index = pushCarTypeData.findIndex(
      (Item) => Item._id === data._id
    );
    if (check_index !== -1) {
      const newData = pushCarTypeData.filter((Item) => Item._id != data._id);

      setPushCarTypeData(newData);
    } else {
      setPushCarTypeData([...pushCarTypeData, data]);
    }
  };
  const onChangeCarTypeCheck = (data) => {
    const check_index = pushCarTypeData.findIndex(
      (Item) => Item._id === data._id
    );
    if (check_index !== -1) {
      return true;
    } else {
      return false;
    }
  };
  const handleChange = (event) => {
    setValue(event.target.value);
  };
  const seathandleChange = (event) => {
    setCarSeatValue(event.target.value);
  };
  const onChangePlace = (event) => {
    setPlaceType(event.target.value);
  };
  const onChangeBedroom = (event) => {
    setBedroom(event.target.value);
  };
  const onChangeBathroom = (event) => {
    setBathroomType(event.target.value);
  };
  const onChangeBathroomCount = (event) => {
    setBathroom(event.target.value);
  };
  const onChangeGuest = (event) => {
    setGuestNo(event.target.value);
  };
  const minhandleChange = (event) => {
    setMinPrice(event.target.value);
  };
  const maxhandleChange = (event) => {
    setMaxPrice(event.target.value);
  };
  const handleChangeMin = (event) => {
    setPrice({ ...price, min: event.target.value });
  };
  const handleChangeMax = (event) => {
    setPrice({ ...price, max: event.target.value });
  };
  const handleChangeMinDistance = (event) => {
    setPrice({ ...price, minDistance: event.target.value });
  };
  const handleChangeMaxDistance = (event) => {
    setPrice({ ...price, maxDistance: event.target.value });
  };
  const minDishandleChange = (event) => {
    setMinDistance(event.target.value);
  };
  const maxDishandleChange = (event) => {
    setMaxDistance(event.target.value);
  };
  const setCarmodaldata = (e) => {
    let storeModalId = e.target.value;
    setBrand(storeModalId);
  };
  const updateRange = (e, data) => {
    setValuesData(data);
  };
  const updateDistance = (e, data) => {
    setDistanceData(data);
  };

  const onKeyMax = (event) => {
    setPrice({ ...price, max: event.target.value });
  };
  const onKeyMinDistance = (event) => {
    setPrice({ ...price, minDistance: event.target.value });
  };
  const onKeyMaxDistance = (event) => {
    setPrice({ ...price, maxDistance: event.target.value });
  };
  const onKeyMin = (event) => {
    setPrice({ ...price, min: event.target.value });
  };
  const setCarmodal = (e) => {
    let storeId = e.target.value;
    setMade(storeId);
    setOption(modal[e.target.value]);
    let requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brand_id: storeId }),
    };
    WebService.PostData("products/GetModelBybrandID", requestOptions)
      .then((res) => res.json())
      .then((resJson) => {
        setModaldata(resJson.data);
        setBrand(resJson.data[0]._id);
      });
  };
  const onFilterData = async () => {
    setResponseLoader(true);
    setSearchMap(false);
    let filterData = [];
    let data = {
      featuresData: pushData,
    };
    const arrayData = data.featuresData;
    arrayData.forEach((object) => {
      delete object["type"];
      delete object["status"];
    });
    const values = arrayData.map((object) => object._id);
    let newData = {
      featureValue: values,
    };
    filterData.push(newData);
    let vehicleData = {
      vehicale: {
        ["make"]: made,
        ["modal"]: brand,
      },
    };
    filterData.push(vehicleData);
    let vehicleType = {
      car_type: {
        type: pushCarTypeData,
      },
    };
    const carTypeData = vehicleType.car_type.type;
    carTypeData.forEach((object) => {
      delete object["catId"];
    });
    const valueData = carTypeData.map((object) => object._id);
    let newTypeData = {
      carTypeId: valueData,
    };
    filterData.push(newTypeData);
    const priceValue = {
      price: {
        min: price.min,
        max: price.max,
      },
    };
    filterData.push(priceValue);
    const distanceRenge = {
      distance: {
        ["min"]: price.minDistance,
        ["max"]: price.maxDistance,
      },
    };
    filterData.push(distanceRenge);
    let othersData = {
      carData: {
        teansmission: value,
        seat: carSaetvalue,
        isElectrical: checked,
      },
    };
    filterData.push(othersData);

    let filterHomeData = [];
    let homeType = {
      car_type: {
        type: pushCarTypeData,
      },
    };
    const homeTypeData = homeType.car_type.type;
    homeTypeData.forEach((object) => {
      delete object["catId"];
      // delete object["image"];
    });
    const valueHomeData = homeTypeData.map((object) => object._id);
    let newHomeTypeData = {
      homeType: valueHomeData,
    };
    filterHomeData.push(newHomeTypeData);
    let propertydata = {
      property: {
        propertyData: pushProperty,
      },
    };
    const arrayPropertyData = propertydata.property.propertyData;
    arrayPropertyData.forEach((object) => {
      delete object["status"];
    });
    const propertyvalues = arrayPropertyData.map((object) => object._id);
    let newPropertyData = {
      propertyType: propertyvalues,
    };
    filterHomeData.push(newPropertyData);

    let Homedata = {
      featuresData: pushData,
    };
    const arrayHomeData = Homedata.featuresData;
    arrayHomeData.forEach((object) => {
      delete object["type"];
      delete object["status"];
    });
    const homevalues = arrayHomeData.map((object) => object._id);
    let newHomeData = {
      homeFeatures: homevalues,
    };
    filterHomeData.push(newHomeData);
    const priceHomeValue = {
      price: {
        ["min"]: price.min,
        ["max"]: price.max,
      },
    };
    filterHomeData.push(priceHomeValue);
    let othersHomeData = {
      homeData: {
        placeType: placeType,
        guest: guestNo,
        bathroomType: bathroomType,
        bedroomCount: bedroom,
        bathroomCount: bathroom,
      },
    };
    filterHomeData.push(othersHomeData);
    let filterExpData = [];
    let expType = {
      car_type: {
        type: pushCarTypeData,
      },
    };
    const expTypeData = expType.car_type.type;
    expTypeData.forEach((object) => {
      delete object["catId"];
    });
    const valueExpData = expTypeData.map((object) => object._id);
    let newExpTypeData = {
      expType: valueExpData,
    };
    filterExpData.push(newExpTypeData);
    const priceExpValue = {
      price: {
        ["min"]: price.min,
        ["max"]: price.max,
      },
    };
    filterExpData.push(priceExpValue);
    let url = [];
    switch (history.location.state.catName) {
      case "car":
        url = filterData;
        break;
      case "home":
        url = filterHomeData;
        break;
      case "EXP":
        url = filterExpData;
        break;
      default:
        url = [];
    }
    const reqData = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lat: geometry.location.lat,
        lng: geometry.location.lng,
        type: history.location.state.catName,
        skip: 0,
        car_type: history.location.state.subCatID[0]._id,
        brand: made,
        limit: 0,
        filter: url,
      }),
    };
    console.log("reqData", reqData.body);
    WebService.PostData("products/productfilter", reqData)
      .then((response) => response.json())
      .then((resJson) => {
        if (resJson.status === "success") {
          setDefaultCurrency(resJson?.data?.[0]?.currency?.icon);
          const markers = [];
          for (let i = 0; i < resJson.data.length; i++) {
            if (resJson.data[i].location) {
              markers.push({
                location: {
                  lat: resJson.data[i].location.coordinates[0],
                  lng: resJson.data[i].location.coordinates[1],
                },
                data: {
                  _id: resJson.data[i]._id,
                  user_id: resJson.data[i].user_id,
                  cat_type: resJson.data[i].cat_type,
                  seater: resJson.data[i].cat_type.seater,
                  car_features: resJson.data[i].car_features,
                  desc: resJson.data[i].desc,
                  price_perday: resJson.data[i].price_perday,
                  rentHour: resJson.data[i].perhour,
                  title: resJson.data[i].title,
                  uploadedImage: resJson.data[i].uploadedImage,
                  currency: resJson.data[i].currency.icon,
                },
              });
            }
          }
          setMultipleLocation(markers);
          setShowList(true);
          setShowFilter(false);
          setResponseLoader(false);
        }
      });
  };
  const handleClickMap = () => {
    setShowMap(true);
    setShowList(false);
    setShowFilter(false);
  };
  const handlePressFilter = () => {
    setShowFilter(true);
    setShowList(false);
    setShowMap(false);
  };
  const handleClickList = () => {
    setShowList(true);
    setShowMap(false);
    setShowFilter(false);
  };
  const onSearch = () => {
    setSearch(false);
  };
  const onClose = () => {
    setSearch(true);
  };
  // const onChangeLocation = (e) => {
  //   console.log("eventval", e);
  // };
  const mapRef = useRef(null);
  const [position, setPosition] = useState(defaultLocation.center);
  console.log("position", position);
  function handleLoad(map) {
    mapRef.current = map;
  }
  function handleCenterChanged() {
    if (!mapRef.current) return;
    const newPos = mapRef.current.getCenter().toJSON();
    setPosition(newPos);
  }
  const onChangeCenter = () => {
    setResponseLoader(true);
    setSearchMap(true);
    setsearchprogress(true);
    setPushCarTypeData([]);
    setPushData([]);
    setPushProperty([]);
    try {
      let filter = [];
      // switch (service_name) {
      switch (history.location.state.catName) {
        case "car":
          filter = filterCar;
          break;
        case "home":
          filter = homeFilter;
          break;
        case "EXP":
          filter = expFilter;
          break;
        default:
          filter = [];
      }
      const reqData = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lat: position.lat,
          lng: position.lng,
          type: history.location.state.catName,
          skip: 0,
          // startDate: oldStartdate,
          // endDate: oldEnddate,
          startDate: moment(oldStartdate).format(),
          endDate: moment(oldEnddate).format(),
          // car_type: get_type.bookingDetails.subCatid,
          car_type: history.location.state.subCatID[0]._id,
          brand: made,
          limit: 0,
          filter: filter,
        }),
      };
      console.log("reqDataLoad", reqData.body);
      WebService.PostData("products/productfilter", reqData)
        .then((response) => response.json())
        .then((resJson) => {
          console.log("changecenter", JSON.stringify(resJson));
          if (resJson.status === "success") {
            setDefaultCurrency(resJson?.data?.[0]?.currency?.icon);
            const markers = [];
            for (let i = 0; i < resJson.data.length; i++) {
              if (resJson.data[i].location) {
                markers.push({
                  location: {
                    lat: resJson.data[i].location.coordinates[0],
                    lng: resJson.data[i].location.coordinates[1],
                  },
                  data: {
                    _id: resJson.data[i]._id,
                    user_id: resJson.data[i].user_id,
                    cat_type: resJson.data[i].cat_type,
                    seater: resJson.data[i].cat_type.seater,
                    car_features: resJson.data[i].car_features,
                    desc: resJson.data[i].desc,
                    price_perday: resJson.data[i].price_perday,
                    rentHour: resJson.data[i].perhour,
                    title: resJson.data[i].title,
                    uploadedImage: resJson.data[i].uploadedImage,
                    currency: resJson.data[i].currency.icon,
                  },
                });
              }
            }
            setMultipleLocation(markers);
            setsearchprogress(false);
            setResponseLoader(false);
          }
        });
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <>
      {status ? (
        <Container className={car_filter_classes.large_container}>
          <SearchNavigation profileData={getuserProfile} />
          <section>
            <div className={car_filter_classes.searchButton}>
              {search ? (
                <div onClick={() => onSearch()}>
                  <CloseIcon className={car_filter_classes.searchImg} />
                </div>
              ) : (
                <div onClick={() => onClose()}>
                  <SearchIcon className={car_filter_classes.searchImg} />
                </div>
              )}
            </div>
            {search ? (
              <div className={all_cars_classes.search_cars_containerresponsive}>
                <div className={all_cars_classes.grid_container}>
                  <div className={all_cars_classes.autocomplete_sec}>
                    <div className={all_cars_classes.locatioPart}>
                      <div>
                        <div className="d-flex">
                          <div className={cars_header_classes.icon_margin}>
                            <LocationOnIcon
                              style={{ color: "#000", width: "16px" }}
                            />
                          </div>
                          <div className={cars_header_classes.margin_up}>
                            <label htmlFor="where"> Where </label>
                          </div>
                        </div>
                        <Autocomplete
                          apiKey="AIzaSyBCszp5-Zs8ICl6hczTUjJ6CVbjwj581-Q"
                          style={{ width: "100%", height: "30px" }}
                          defaultValue={
                            location ? location.formatted_address : ""
                          }
                          onPlaceSelected={(place) => setLocationData(place)}
                          options={{
                            types: ["(regions)"],
                            componentRestrictions: {
                              country: ["us", "in", "pak", "ca"],
                            },
                          }}
                          onChange={(e, value) => setStoredata(value)}
                          value={storedata}
                        />
                      </div>
                    </div>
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
                        toLabel="End"
                        autoClose={false}
                        onChange={setDate}
                        onCalenderHide={handleCalendarClose}
                        showWeekend
                      />
                    </div>
                  </div>
                  <div className={all_cars_classes.display_time}>
                    <div className={all_cars_classes.date_picker_margin}>
                      <div className={cars_header_classes.date_picker}>
                        <div className="d-flex">
                          <div className={cars_header_classes.icon_margin}>
                            <QueryBuilderIcon
                              style={{ color: "#000", width: "16px" }}
                            />
                          </div>
                          <div className={cars_header_classes.margin_up}>
                            <label> Start time 4</label>
                          </div>
                        </div>
                        <div className={cars_header_classes.displayfles}>
                          <div className={all_cars_classes.marginright}>
                            <DatePicker
                              selected={startDate1}
                              onChange={(date) => setStartDate(date)}
                              placeholderText="Click to select a Start date"
                              showTimeSelect
                              showTimeSelectOnly
                              timeIntervals={30}
                              filterTime={filterPassedTime}
                              timeCaption="Start Time"
                              dateFormat="h:mm aa"
                              onCalendarClose={handleCalendarClose}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={all_cars_classes.date_picker_margin}>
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
                          <div className={all_cars_classes.marginright}>
                            <DatePicker
                              selected={endDate2}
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
                  <div
                    className={all_cars_classes.search_btn}
                    // onClick={() => dataFilter()}
                    style={{ textAlign: "end", cursor: "pointer" }}
                  >
                    <img
                      src={ConfigFile.LocalUrl + "./yellow_search.png"}
                      style={{ width: "3rem" }}
                      alt="search cars "
                      onClick={() => dataFilter()}
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </section>
          <section className={car_filter_classes.car_filter_grid}>
            <div>
              <div className={all_cars_classes.search_cars_containerFilter}>
                <div className={all_cars_classes.grid_container}>
                  <div className={all_cars_classes.autocomplete_sec}>
                    <div className={all_cars_classes.locatioPart}>
                      <div>
                        <div className="d-flex">
                          <div className={cars_header_classes.icon_margin}>
                            <LocationOnIcon
                              style={{ color: "#000", width: "16px" }}
                            />
                          </div>
                          <div className={cars_header_classes.margin_up}>
                            <label htmlFor="where"> Where </label>
                          </div>
                        </div>
                        <Autocomplete
                          apiKey="AIzaSyBCszp5-Zs8ICl6hczTUjJ6CVbjwj581-Q"
                          style={{ width: "100%", height: "30px" }}
                          defaultValue={
                            location ? location.formatted_address : ""
                          }
                          onPlaceSelected={(place) => setLocationData(place)}
                          options={{
                            types: ["(regions)"],
                            componentRestrictions: {
                              country: ["us", "in", "pak", "ca"],
                            },
                          }}
                          onChange={(e, value) => setStoredata(value)}
                          value={storedata}
                        />
                      </div>
                    </div>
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
                        toLabel="End"
                        autoClose={false}
                        onChange={setDate}
                        onCalenderHide={handleCalendarClose}
                        showWeekend
                      />
                    </div>
                  </div>
                  <div className={all_cars_classes.display_time}>
                    <div className={all_cars_classes.date_picker_margin}>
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
                          <div className={all_cars_classes.marginright}>
                            <DatePicker
                              selected={startDate1}
                              onChange={(date) => setStartDate(date)}
                              placeholderText="Click to select a Start date"
                              showTimeSelect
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
                    <div className={all_cars_classes.date_picker_margin}>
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
                          <div className={all_cars_classes.marginright}>
                            <DatePicker
                              selected={endDate2}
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
                  <div
                    className={all_cars_classes.search_btn}
                    onClick={() => dataFilter()}
                    style={{ textAlign: "end", cursor: "pointer" }}
                  >
                    <img
                      src={ConfigFile.LocalUrl + "./yellow_search.png"}
                      style={{ width: "3rem" }}
                      alt="search cars "
                      onClick={() => dataFilter()}
                    />
                  </div>
                </div>
              </div>
              <div className={car_filter_classes.flex_item}>
                <div className={car_filter_classes.car_filter_container}>
                  <div className={car_filter_classes.filter_scroll_container}>
                    <div className={car_filter_classes.car_filter_sidenav}>
                      <h6> Show all accessbility </h6>
                      <Accordion
                        defaultActiveKey={0}
                        style={{ marginBottom: 10 }}
                      >
                        <AccordionItem>
                          <AccordionHeader>Type</AccordionHeader>
                          <AccordionBody>
                            <ListGroup>
                              {carType.map((data, index) => {
                                const checkedvalue = onChangeCarTypeCheck(data);
                                return (
                                  <ListGroup.Item
                                    style={{
                                      backgroundColor: checkedvalue
                                        ? " #fcdc1f"
                                        : "#fff",
                                    }}
                                    key={index}
                                    onClick={() => onCarType(data)}
                                  >
                                    {data.name}
                                    <img
                                      src={ConfigFile.BaseUrl + data.image.path}
                                      alt=""
                                      className={
                                        car_filter_classes.accordion_image
                                      }
                                    />
                                  </ListGroup.Item>
                                );
                              })}
                            </ListGroup>
                          </AccordionBody>
                        </AccordionItem>
                      </Accordion>
                      <Accordion defaultActiveKey={0}>
                        <AccordionItem>
                          <AccordionHeader> Features </AccordionHeader>
                          <AccordionBody>
                            <ListGroup>
                              {data.map((data, index) => {
                                const checkvalue = onChangeCheck(data);
                                return (
                                  <ListGroup.Item
                                    style={{
                                      backgroundColor: checkvalue
                                        ? "#fcdc1f"
                                        : "#fff",
                                    }}
                                    key={index}
                                    onClick={() => onFeature(data)}
                                  >
                                    {data.name}
                                    <img
                                      src={ConfigFile.BaseUrl + data.icon.path}
                                      alt=""
                                      className={
                                        car_filter_classes.accordion_image
                                      }
                                    />
                                  </ListGroup.Item>
                                );
                              })}
                            </ListGroup>
                          </AccordionBody>
                        </AccordionItem>
                      </Accordion>
                      {history.location.state.catName === "home" ? (
                        <Accordion
                          defaultActiveKey={0}
                          style={{ marginTop: 10 }}
                        >
                          <AccordionItem>
                            <AccordionHeader>Property Type</AccordionHeader>
                            <AccordionBody>
                              <ListGroup>
                                {propertyData.map((data, index) => {
                                  const propertycheckvalue =
                                    onChangeProperyCheck(data);
                                  return (
                                    <ListGroup.Item
                                      style={{
                                        backgroundColor: propertycheckvalue
                                          ? "#fcdc1f"
                                          : "#fff",
                                      }}
                                      key={index}
                                      onClick={() => onPropertyFeature(data)}
                                    >
                                      {data.name}
                                      <img
                                        src={
                                          ConfigFile.BaseUrl + data.image.path
                                        }
                                        alt=""
                                        className={
                                          car_filter_classes.accordion_image
                                        }
                                      />
                                    </ListGroup.Item>
                                  );
                                })}
                              </ListGroup>
                            </AccordionBody>
                          </AccordionItem>
                        </Accordion>
                      ) : null}
                      {history.location.state.catName === "car" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            onChange={(e) => setCarmodal(e)}
                          >
                            <option value=""> Select Car Make </option>
                            {make.map((item, index) => (
                              <option key={index} value={item._id}>
                                {" "}
                                {item.name}{" "}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "car" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={brand}
                            onChange={(e) => setCarmodaldata(e)}
                          >
                            <option value=""> Select An Option </option>

                            {modaldata.map((item, index) => (
                              <option key={index} value={item._id}>
                                {" "}
                                {item.model}{" "}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "car" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={value}
                            onChange={handleChange}
                          >
                            <option value=""> Select Transmission </option>
                            <option value="Automatic"> Automatic </option>
                            <option value="Manual"> Manual </option>
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "car" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={carSaetvalue}
                            onChange={seathandleChange}
                          >
                            <option value=""> Select Car Seat </option>
                            <option value="2"> 2 </option>
                            <option value="4"> 4 </option>
                            <option value="6"> 6 </option>
                            <option value="8"> 8 </option>
                            <option value="10"> 10 </option>
                            <option value="12"> 12 </option>
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "home" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={placeType}
                            onChange={onChangePlace}
                          >
                            <option value=""> Select PlaceType </option>
                            <option value="private"> Private </option>
                            <option value="shared"> Shared </option>
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "home" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={bedroom}
                            onChange={onChangeBedroom}
                          >
                            <option value=""> Select No Of Bedroom </option>
                            <option value="1"> 1 </option>
                            <option value="2"> 2 </option>
                            <option value="3"> 3 </option>
                            <option value="4"> 4 </option>
                            <option value="5"> 5 </option>
                            <option value="6"> 6 </option>
                            <option value="7"> 7 </option>
                            <option value="8"> 8 </option>
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "home" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={bathroom}
                            onChange={onChangeBathroomCount}
                          >
                            <option value=""> Select No Of Bathroom </option>
                            <option value="1"> 1 </option>
                            <option value="2"> 2 </option>
                            <option value="3"> 3 </option>
                            <option value="4"> 4 </option>
                            <option value="5"> 5 </option>
                            <option value="6"> 6 </option>
                            <option value="7"> 7 </option>
                            <option value="8"> 8 </option>
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "home" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={bathroomType}
                            onChange={onChangeBathroom}
                          >
                            <option value=""> Select Bathroom Type </option>
                            <option value="private"> Private </option>
                            <option value="shared"> Shared </option>
                          </select>
                        </div>
                      ) : null}
                      {history.location.state.catName === "home" ? (
                        <div>
                          <select
                            className={car_filter_classes.dropdown}
                            name="modaldata"
                            id="modaldata"
                            value={guestNo}
                            onChange={onChangeGuest}
                          >
                            <option value=""> Select No Of Guest </option>
                            <option value="5"> 5 </option>
                            <option value="10"> 10 </option>
                            <option value="15"> 15 </option>
                            <option value="20"> 20 </option>
                          </select>
                        </div>
                      ) : null}
                      <h6 style={{ margin: 5 }}> Price </h6>
                      <div className={car_filter_classes.sidebyside}>
                        <div>
                          <div className={car_filter_classes.inside}>
                            <p
                              style={{
                                color: "#000",
                                width: "35%",
                                marginRight: 0,
                              }}
                            >
                              Min&nbsp;
                              {defaultCurrency ? defaultCurrency : null}
                            </p>
                            <input
                              className={car_filter_classes.inputSize}
                              type="text"
                              value={price.min}
                              onChange={handleChangeMin}
                              onKeyUp={onKeyMin}
                            />
                          </div>
                        </div>
                        <div className={car_filter_classes.flexSize}>
                          <div className={car_filter_classes.inside}>
                            <p
                              style={{
                                color: "#000",
                                width: "35%",
                                marginRight: 0,
                              }}
                            >
                              Max&nbsp;
                              {defaultCurrency ? defaultCurrency : null}
                            </p>
                            <input
                              className={car_filter_classes.inputSize}
                              type="text"
                              value={price.max}
                              onChange={handleChangeMax}
                              onKeyUp={onKeyMax}
                            />
                          </div>
                        </div>
                      </div>
                      <p>
                        {" "}
                        A selection of places to stay varified for quality and
                        comfort{" "}
                      </p>
                      {history.location.state.catName === "car" ? (
                        <React.Fragment>
                          <h6 style={{ margin: 5 }}>Distance</h6>
                          <div className={car_filter_classes.sidebyside}>
                            <div>
                              <div className={car_filter_classes.inside}>
                                <p
                                  style={{
                                    color: "#000",
                                    width: "35%",
                                    marginRight: 0,
                                  }}
                                >
                                  Min
                                </p>
                                <input
                                  className={car_filter_classes.inputSize}
                                  type="text"
                                  value={price.minDistance}
                                  onChange={handleChangeMinDistance}
                                  onKeyUp={onKeyMinDistance}
                                />
                              </div>
                            </div>
                            <div className={car_filter_classes.flexSize}>
                              <div className={car_filter_classes.inside}>
                                <p
                                  style={{
                                    color: "#000",
                                    width: "35%",
                                    marginRight: 0,
                                  }}
                                >
                                  Max
                                </p>
                                <input
                                  className={car_filter_classes.inputSize}
                                  type="text"
                                  value={price.maxDistance}
                                  onChange={handleChangeMaxDistance}
                                  onKeyUp={onKeyMaxDistance}
                                />
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      ) : null}
                      <div className={car_filter_classes.toggleMargin}>
                        {history.location.state.catName === "car" ? (
                          <SpaceBetween>
                            <React.Fragment>
                              <h6> IsElectric </h6>
                              <label>
                                <Switch
                                  onChange={handleChanged}
                                  checked={checked}
                                />
                              </label>
                            </React.Fragment>
                          </SpaceBetween>
                        ) : null}
                      </div>
                      <br />
                      <button
                        type="button"
                        className={car_filter_classes.btn}
                        onClick={() => onFilterData()}
                      >
                        Apply For Filter
                      </button>
                    </div>
                    <div className={car_filter_classes.mainDiv}>
                      {multipleLocation.length > 0 ? (
                        <Responsive data={responseLoader}>
                          {multipleLocation.map((data, index) => (
                            <CarCard
                              key={index}
                              selected_car_link={data.data.selected_car_link}
                              car_image
                              src={
                                ConfigFile.BaseUrl +
                                data.data.uploadedImage[0].path
                              }
                              car_name={data.data.title}
                              rating={data.data.rating}
                              trips={data.data.trips}
                              star={data.data.star}
                              cat_type={data.data.cat_type}
                              rent={data.data.price_perday}
                              rentHour={data.data.rentHour}
                              currencyIcon={data.data.currency}
                              id={data.data._id}
                            />
                          ))}
                        </Responsive>
                      ) : null}
                      {multipleLocation.length === 0 ? (
                        <div className={car_filter_classes.margin}>
                          <span className={test_page_classes.test_history}>
                            <img
                            style={{width:350}}
                              src={ConfigFile.LocalUrl + "search.png"}
                              alt=""
                            />{" "}
                          </span>
                          <h1 className={car_filter_classes.noDataFound}>
                            No Data Found
                          </h1>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  {multipleLocation.length > 0 || searchMap ? (
                    <div className={[car_filter_classes.map_responsive]}>
                      {isLoaded ? (
                        <GoogleMap
                          mapContainerStyle={containerStyle}
                          zoom={10}
                          center={defaultLocation.center}
                          // onCenterChanged={(e) => onChangeLocation(e)}
                          onLoad={handleLoad}
                          onCenterChanged={handleCenterChanged}
                        >
                          <button
                            className={car_filter_classes.map_button}
                            onClick={() => onChangeCenter()}
                          >
                            {searchprogress ? (
                              <ColorRing
                                // class="m-0"
                                visible={true}
                                height="40"
                                width="40"
                                ariaLabel="blocks-loading"
                                wrapperStyle={{}}
                                wrapperClass="blocks-wrapper"
                                colors={[
                                  "#e15b64",
                                  "#f47e60",
                                  "#f8b26a",
                                  "#abbd81",
                                  "#849b87",
                                ]}
                              />
                            ) : (
                              <p class="m-0">Search this area</p>
                            )}
                            {/* <input type="button" name="name" placeholder="Search this area" /> */}
                          </button>
                          {multipleLocation.map((item, index) => {
                            return (
                              <Marker
                                key={index}
                                position={item.location}
                                icon={{
                                  url: ConfigFile.LocalUrl + "favicon.png",
                                  scale: 0.5,
                                }}
                                onClick={() => onSelect(item)} ////rightone
                              />
                            );
                          })}
                          <Link
                            to={{
                              pathname: "/car_details/" + carId,
                            }}
                          >
                            {selected.location && (
                              <InfoWindow
                                position={selected.location}
                                clickable={true}
                                onCloseClick={() => setSelected({})}
                              >
                                <div>
                                  <img
                                    src={
                                      ConfigFile.BaseUrl +
                                      selected.data.uploadedImage[0].path
                                    }
                                    style={{
                                      height: 150,
                                      width: 200,
                                      display: "block",
                                    }}
                                  />{" "}
                                  <div>
                                    <p className={car_filter_classes.paraData}>
                                      {selected.data.title}
                                    </p>
                                    <div
                                      className={car_filter_classes.border}
                                    ></div>
                                    <p className={car_filter_classes.smallData}>
                                      {selected.data.price_perday}/day
                                    </p>
                                  </div>
                                </div>
                              </InfoWindow>
                            )}
                          </Link>
                        </GoogleMap>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
            {showFilter ? (
              <div className={car_filter_classes.car_filter_show}>
                <h6> Show all accessbility </h6>
                <Accordion>
                  <AccordionItem>
                    <AccordionHeader>Type</AccordionHeader>
                    <AccordionBody>
                      <ListGroup>
                        {carType.map((data, index) => {
                          const checkedvalue = onChangeCarTypeCheck(data);
                          return (
                            <ListGroup.Item
                              style={{
                                backgroundColor: checkedvalue
                                  ? " #fcdc1f"
                                  : "#fff",
                              }}
                              key={index}
                              onClick={() => onCarType(data)}
                            >
                              {data.name}
                              <img
                                src={ConfigFile.BaseUrl + data.image.path}
                                alt=""
                                className={car_filter_classes.accordion_image}
                              />
                            </ListGroup.Item>
                          );
                        })}
                      </ListGroup>
                    </AccordionBody>
                  </AccordionItem>
                </Accordion>
                <Accordion>
                  <AccordionItem>
                    <AccordionHeader> Features </AccordionHeader>
                    <AccordionBody>
                      <ListGroup>
                        {data.map((data, index) => {
                          const checkvalue = onChangeCheck(data);
                          return (
                            <ListGroup.Item
                              style={{
                                backgroundColor: checkvalue
                                  ? "#fcdc1f"
                                  : "#fff",
                              }}
                              key={index}
                              onClick={() => onFeature(data)}
                            >
                              {data.name}
                              <img
                                src={ConfigFile.BaseUrl + data.icon.path}
                                alt=""
                                className={car_filter_classes.accordion_image}
                              />
                            </ListGroup.Item>
                          );
                        })}
                      </ListGroup>
                    </AccordionBody>
                  </AccordionItem>
                </Accordion>
                {history.location.state.catName === "home" ? (
                  <Accordion>
                    <AccordionItem>
                      <AccordionHeader> Property Type </AccordionHeader>
                      <AccordionBody>
                        <ListGroup>
                          {propertyData.map((data, index) => {
                            const propertycheckvalue =
                              onChangeProperyCheck(data);
                            return (
                              <ListGroup.Item
                                style={{
                                  backgroundColor: propertycheckvalue
                                    ? "#fcdc1f"
                                    : "#fff",
                                }}
                                key={index}
                                onClick={() => onPropertyFeature(data)}
                              >
                                {data.name}
                                <img
                                  src={ConfigFile.BaseUrl + data.image.path}
                                  alt=""
                                  className={car_filter_classes.accordion_image}
                                />
                              </ListGroup.Item>
                            );
                          })}
                        </ListGroup>
                      </AccordionBody>
                    </AccordionItem>
                  </Accordion>
                ) : null}
                {history.location.state.catName === "car" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      onChange={(e) => setCarmodal(e)}
                    >
                      <option value=""> Select Car Make </option>
                      {make.map((item, index) => (
                        <option key={index} value={item._id}>
                          {" "}
                          {item.name}{" "}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "car" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={brand}
                      onChange={(e) => setCarmodaldata(e)}
                    >
                      <option value=""> Select An Option </option>
                      {modaldata.map((item, index) => (
                        <option key={index} value={item._id}>
                          {" "}
                          {item.model}{" "}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "car" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={value}
                      onChange={handleChange}
                    >
                      <option value=""> Select Transmission </option>
                      <option value="Automatic"> Automatic </option>
                      <option value="Manual"> Manual </option>
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "car" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={carSaetvalue}
                      onChange={seathandleChange}
                    >
                      <option value=""> Select Car Seat </option>
                      <option value="2"> 2 </option>
                      <option value="4"> 4 </option>
                      <option value="6"> 6 </option>
                      <option value="8"> 8 </option>
                      <option value="10"> 10 </option>
                      <option value="12"> 12 </option>
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "home" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={placeType}
                      onChange={onChangePlace}
                    >
                      <option value=""> Select PlaceType </option>
                      <option value="private"> Private </option>
                      <option value="shared"> Shared </option>
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "home" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={bedroom}
                      onChange={onChangeBedroom}
                    >
                      <option value=""> Select No Of Bedroom </option>
                      <option value="1"> 1 </option>
                      <option value="2"> 2 </option>
                      <option value="3"> 3 </option>
                      <option value="4"> 4 </option>
                      <option value="5"> 5 </option>
                      <option value="6"> 6 </option>
                      <option value="7"> 7 </option>
                      <option value="8"> 8 </option>
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "home" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={bathroom}
                      onChange={onChangeBathroomCount}
                    >
                      <option value=""> Select No Of Bathroom </option>
                      <option value="1"> 1 </option>
                      <option value="2"> 2 </option>
                      <option value="3"> 3 </option>
                      <option value="4"> 4 </option>
                      <option value="5"> 5 </option>
                      <option value="6"> 6 </option>
                      <option value="7"> 7 </option>
                      <option value="8"> 8 </option>
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "home" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={bathroomType}
                      onChange={onChangeBathroom}
                    >
                      <option value=""> Select Bathroom Type </option>
                      <option value="private"> Private </option>
                      <option value="shared"> Shared </option>
                    </select>
                  </div>
                ) : null}
                {history.location.state.catName === "home" ? (
                  <div>
                    <select
                      className={car_filter_classes.dropdown}
                      name="modaldata"
                      id="modaldata"
                      value={guestNo}
                      onChange={onChangeGuest}
                    >
                      <option value=""> Select No Of Guest </option>
                      <option value="5"> 5 </option>
                      <option value="10"> 10 </option>
                      <option value="15"> 15 </option>
                      <option value="20"> 20 </option>
                    </select>
                  </div>
                ) : null}
                <h6 style={{ margin: 5 }}> Price </h6>
                <div className={car_filter_classes.sidebyside}>
                  <div>
                    <div className={car_filter_classes.inside}>
                      <p
                        style={{
                          color: "#000",
                          width: "35%",
                          marginRight: 0,
                        }}
                      >
                        Min&nbsp;{defaultCurrency ? defaultCurrency : null}
                      </p>
                      <input
                        className={car_filter_classes.inputSize}
                        type="text"
                        value={price.min}
                        onChange={handleChangeMin}
                        onKeyUp={onKeyMin}
                      />
                    </div>
                  </div>
                  <div className={car_filter_classes.flexSize}>
                    <div className={car_filter_classes.inside}>
                      <p
                        style={{
                          color: "#000",
                          width: "35%",
                          marginRight: 0,
                        }}
                      >
                        Max&nbsp;{defaultCurrency ? defaultCurrency : null}
                      </p>
                      <input
                        className={car_filter_classes.inputSize}
                        type="text"
                        value={price.max}
                        onChange={handleChangeMax}
                        onKeyUp={onKeyMax}
                      />
                    </div>
                  </div>
                </div>
                <p>
                  {" "}
                  A selection of places to stay varified for quality and comfort{" "}
                </p>
                {history.location.state.catName === "car" ? (
                  <React.Fragment>
                    <h6 style={{ margin: 5 }}>Distance</h6>
                    <div className={car_filter_classes.sidebyside}>
                      <div>
                        <div className={car_filter_classes.inside}>
                          <p
                            style={{
                              color: "#000",
                              width: "35%",
                              marginRight: 0,
                            }}
                          >
                            Min
                          </p>
                          <input
                            className={car_filter_classes.inputSize}
                            type="text"
                            value={price.minDistance}
                            onChange={handleChangeMinDistance}
                            onKeyUp={onKeyMinDistance}
                          />
                        </div>
                      </div>
                      <div className={car_filter_classes.flexSize}>
                        <div className={car_filter_classes.inside}>
                          <p
                            style={{
                              color: "#000",
                              width: "35%",
                              marginRight: 0,
                            }}
                          >
                            Max
                          </p>
                          <input
                            className={car_filter_classes.inputSize}
                            type="text"
                            value={price.maxDistance}
                            onChange={handleChangeMaxDistance}
                            onKeyUp={onKeyMaxDistance}
                          />
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                ) : null}
                <div className={car_filter_classes.toggleMargin}>
                  {history.location.state.catName === "car" ? (
                    <SpaceBetween>
                      <React.Fragment>
                        <h6> IsElectric </h6>
                        <label>
                          <Switch onChange={handleChanged} checked={checked} />
                        </label>
                      </React.Fragment>
                    </SpaceBetween>
                  ) : null}
                </div>
                <br />
                <button
                  type="button"
                  className={car_filter_classes.btn}
                  onClick={() => onFilterData()}
                >
                  Apply For Filter
                </button>
              </div>
            ) : null}
            {showList ? (
              <div className={car_filter_classes.mainDiv_show}>
                {multipleLocation.length > 0 || searchMap ? (
                  <React.Fragment>
                    <Responsive>
                      {multipleLocation.map((data, index) => (
                        <CarCard
                          key={index}
                          selected_car_link={data.data.selected_car_link}
                          car_image
                          src={
                            ConfigFile.BaseUrl + data.data.uploadedImage[0].path
                          }
                          car_name={data.data.title}
                          rating={data.data.rating}
                          trips={data.data.trips}
                          star={data.data.star}
                          cat_type={data.data.cat_type}
                          currencyIcon={data.data.currency}
                          rent={data.data.price_perday}
                          rentHour={data.data.rentHour}
                          id={data.data._id}
                        />
                      ))}
                    </Responsive>
                  </React.Fragment>
                ) : null}
                <React.Fragment>
                  <React.Fragment>
                    {multipleLocation.length === 0 ? (
                      <div className="">
                        <span className={test_page_classes.test_history}>
                          <img
                          style={{width:350}}
                            src={ConfigFile.LocalUrl + "search.png"}
                            alt=""
                            // className={test_page_classes.test_history}
                            // style={{ height: 100, width: 100 }}
                          />{" "}
                        </span>
                        <h1 className={car_filter_classes.noDataFound}>
                          No Data Found
                        </h1>
                      </div>
                    ) : null}
                    {/* {multipleLocation.length === 0 ? null : (
                      <div className={car_filter_classes.load_btn}>
                        <h6
                          style={{
                            textAlign: "center",
                            fontStyle: "normal",
                            fontSize: 15,
                          }}
                        >
                          {" "}
                          Load more{" "}
                        </h6>
                      </div>
                    )} */}
                  </React.Fragment>
                </React.Fragment>
              </div>
            ) : null}
            {multipleLocation.length > 0 || searchMap ? (
              <div>
                {showMap ? (
                  <React.Fragment>
                    {search ? (
                      <div className={car_filter_classes.responsiveMapView}>
                        {isLoaded ? (
                          <GoogleMap
                            mapContainerStyle={containerStyle}
                            zoom={10}
                            center={defaultLocation.center}
                            onLoad={handleLoad}
                            onCenterChanged={handleCenterChanged}
                          >
                            <button
                              className={car_filter_classes.map_button}
                              onClick={() => onChangeCenter()}
                            >
                              {searchprogress ? (
                                <ColorRing
                                  // class="m-0"
                                  visible={true}
                                  height="15"
                                  width="15"
                                  ariaLabel="blocks-loading"
                                  wrapperStyle={{}}
                                  wrapperClass="blocks-wrapper"
                                  colors={[
                                    "#e15b64",
                                    "#f47e60",
                                    "#f8b26a",
                                    "#abbd81",
                                    "#849b87",
                                  ]}
                                />
                              ) : (
                                <p class="m-0">Search this area</p>
                              )}
                            </button>
                            {multipleLocation.map((item, index) => {
                              return (
                                <Marker
                                  key={index}
                                  position={item.location}
                                  icon={{
                                    url: ConfigFile.LocalUrl + "favicon1.png",
                                    scale: 0.5,
                                  }}
                                  onClick={() => onSelect(item)}
                                />
                              );
                            })}
                            <Link
                              to={{
                                pathname: "/car_details/" + carId,
                              }}
                            >
                              {selected.location && (
                                <InfoWindow
                                  position={selected.location}
                                  clickable={true}
                                  onCloseClick={() => setSelected({})}
                                >
                                  <div>
                                    <img
                                      src={
                                        ConfigFile.BaseUrl +
                                        selected.data.uploadedImage[0].path
                                      }
                                      style={{
                                        height: 150,
                                        width: 200,
                                        display: "block",
                                      }}
                                    />{" "}
                                    <div>
                                      <p
                                        className={car_filter_classes.paraData}
                                      >
                                        {selected.data.title}
                                      </p>
                                      <div
                                        className={car_filter_classes.border}
                                      ></div>
                                      <p
                                        className={car_filter_classes.smallData}
                                      >
                                        {selected.data.price_perday}/day
                                      </p>
                                    </div>
                                  </div>
                                </InfoWindow>
                              )}
                            </Link>
                          </GoogleMap>
                        ) : null}
                      </div>
                    ) : (
                      <div className={car_filter_classes.responsiveMap}>
                        {isLoaded ? (
                          <GoogleMap
                            mapContainerStyle={containerStyle}
                            zoom={10}
                            center={defaultLocation.center}
                            onLoad={handleLoad}
                            onCenterChanged={handleCenterChanged}
                          >
                            <button
                              className={car_filter_classes.map_button}
                              onClick={() => onChangeCenter()}
                            >
                              {searchprogress ? (
                                <ColorRing
                                  // class="m-0"
                                  visible={true}
                                  height="15"
                                  width="15"
                                  ariaLabel="blocks-loading"
                                  wrapperStyle={{}}
                                  wrapperClass="blocks-wrapper"
                                  colors={[
                                    "#e15b64",
                                    "#f47e60",
                                    "#f8b26a",
                                    "#abbd81",
                                    "#849b87",
                                  ]}
                                />
                              ) : (
                                <p class="m-0">Search this area</p>
                              )}
                            </button>
                            {multipleLocation.map((item, index) => {
                              return (
                                <Marker
                                  key={index}
                                  position={item.location}
                                  icon={{
                                    url: ConfigFile.LocalUrl + "favicon1.png",
                                    scale: 0.5,
                                  }}
                                  onClick={() => onSelect(item)}
                                />
                              );
                            })}
                            <Link
                              to={{
                                pathname: "/car_details/" + carId,
                              }}
                            >
                              {selected.location && (
                                <InfoWindow
                                  position={selected.location}
                                  clickable={true}
                                  onCloseClick={() => setSelected({})}
                                >
                                  <div>
                                    <img
                                      src={
                                        ConfigFile.BaseUrl +
                                        selected.data.uploadedImage[0].path
                                      }
                                      style={{
                                        height: 150,
                                        width: 200,
                                        display: "block",
                                      }}
                                    />{" "}
                                    <div>
                                      <p
                                        className={car_filter_classes.paraData}
                                      >
                                        {selected.data.title}
                                      </p>
                                      <div
                                        className={car_filter_classes.border}
                                      ></div>
                                      <p
                                        className={car_filter_classes.smallData}
                                      >
                                        {selected.data.price_perday}/day
                                      </p>
                                    </div>
                                  </div>
                                </InfoWindow>
                              )}
                            </Link>
                          </GoogleMap>
                        ) : null}
                      </div>
                    )}
                  </React.Fragment>
                ) : null}
              </div>
            ) : null}
            {showMap ? (
              <div className={[car_filter_classes.button_group]}>
                <button
                  className={car_filter_classes.button_select}
                  onClick={() => handleClickList()}
                >
                  <FormatListBulletedIcon />
                  <h2>LIST</h2>
                </button>
                <button
                  className={car_filter_classes.button_select}
                  onClick={() => handlePressFilter()}
                >
                  <TuneIcon />
                  <h2>FILTERS</h2>
                </button>
              </div>
            ) : (
              <div className={[car_filter_classes.button_group]}>
                <button
                  className={car_filter_classes.button_select}
                  onClick={() => handleClickMap()}
                >
                  <MapIcon />
                  <h2>MAP</h2>
                </button>
                <button
                  className={car_filter_classes.button_select}
                  onClick={() => handlePressFilter()}
                >
                  <TuneIcon />
                  <h2>FILTERS</h2>
                </button>
              </div>
            )}
          </section>
          <div className={car_filter_classes.footerDisplay}>
            <Footer />
          </div>
        </Container>
      ) : (
        <Container>
          <Skeleton width={1100} height={100} />
          <section className="d-inline-flex mt-4">
            <Skeleton width={150} height={30} style={{ margin: "0.5rem" }} />
            <Skeleton width={150} height={30} style={{ margin: "0.5rem" }} />
            <Skeleton width={150} height={30} style={{ margin: "0.5rem" }} />
            <Skeleton width={150} height={30} style={{ margin: "0.5rem" }} />
            <Skeleton width={150} height={30} style={{ margin: "0.5rem" }} />
          </section>
          <div className="d-inline-flex mt-2 ">
            <Skeleton width={300} height={500} style={{ margin: "0.5rem" }} />
            <div className="flex-column bd-highlight mb-3">
              <section className="d-inline-flex mt-4">
                <Skeleton
                  width={200}
                  height={200}
                  style={{ margin: "0.5rem" }}
                />
                <Skeleton
                  width={200}
                  height={200}
                  style={{ margin: "0.5rem" }}
                />
              </section>
              <section className="d-inline-flex mt-4">
                <Skeleton
                  width={200}
                  height={200}
                  style={{ margin: "0.5rem" }}
                />
                <Skeleton
                  width={200}
                  height={200}
                  style={{ margin: "0.5rem" }}
                />
              </section>
            </div>
            <Skeleton width={400} height={500} style={{ margin: "0.5rem" }} />
          </div>
        </Container>
      )}
    </>
  );
}

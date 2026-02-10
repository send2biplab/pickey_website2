import React, { useEffect, useState } from "react";
import Header from "../../shared/Header";
import cars_header_classes from "../../cars/components/CarHeader.module.scss";
import your_drive_classes from "../../cars/components/FindYourDrive.module.scss";
import card_classes from "../../shared/CardWithImg.module.scss";
import YellowHeadingWithParagraph from "../../shared/YellowHeadingWithParagraph";
import book_and_host_classes from "../../shared/BookAndHostGrid.module.scss";
import MainHeading from "../../shared/MainHeading";
import Slider from "react-slick";
import { Link, useHistory } from "react-router-dom";
import { ConfigFile } from "../../service/ConfigFile";
import { Container } from "react-bootstrap";
import swal from "sweetalert";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import Autocomplete from "react-google-autocomplete";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import DatePicker from "react-datepicker";
import CategoryIcon from "@mui/icons-material/Category";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import DtPicker from "react-calendar-datetime-picker";
import "react-calendar-datetime-picker/dist/index.css";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import moment from "moment";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import BookAndHostGrid from "../../shared/BookAndHostGrid";
import FrequentlyAskedQuestions from "../../shared/FrequentlyAskedQuestions";
import Footer from "../../shared/Footer";
import WebService from "../../service/WebService";
const HomePage = (props) => {
  const history = useHistory();
  const [loader, setLoader] = useState(true);
  const [selected, setSelected] = useState("");
  const [mainCaregory, setMainCategory] = useState([]);
  const [subCatdata, setSubCatData] = useState([]);
  const loadingSubCatData = [];
  const loadingSubCatZero = subCatdata?.[0] || false;
  loadingSubCatData.push(loadingSubCatZero);
  const [maketype, setMakeType] = useState([]);
  const [catValue, setCatValue] = useState("");
  const [heroSlider, setHeroslider] = useState([]);
  const [staticBanner, setStaticBanner] = useState([]);
  const [cmsData, setCmsData] = useState([]);
  const [selectionName, setSelectionName] = useState("cars_home_bg");
  const [locationInput, setLocationInput] = useState([]);
  const [subCatItemData, setSubCatItemData] = useState([]);
  const [startDate1, setStartDate] = useState(new Date());
  console.log("startDate1", startDate1);
  const [endDate, setEndDate] = useState(new Date());
  const bannerArr = staticBanner.filter((item) => item.catType === selected);
  const staticBannerImg = bannerArr[0] ? bannerArr[0]?.image[0]?.path : false;
  const [selectedFile, setSelectedFile] = useState({});
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  const [data, setData] = useState({});
  const [bookDetails, setBookDetails] = useState({
    startdate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    service_name: "",
    seviceId: "",
    startDateTime: "",
    endDateTime: "",
    selectedStartTime: new Date(),
    selectedEndTime: new Date(),
  });
  console.log("bookDetails", JSON.stringify(bookDetails));
  const oldlocation = JSON.parse(
    window.sessionStorage.getItem("selectedAddress")
  );
  const formatLocation = oldlocation?.formatted_address || false;
  const ImageSlider = [
    {
      id: "1",
      image: "carrental.png",
    },
    {
      id: "2",
      image: "carrental(2).png",
    },
    {
      id: "3",
      image: "homerent2.png",
    },
  ];
  var settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
  };
  var settingsone = {
    className: "center",
    centerMode: true,
    infinite: true,

    slidesToShow: subCatdata.length > 5 ? 5 : subCatdata.length,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 1.5,
        },
      },
    ],
  };
  const minDate = {
    year: moment().toDate().getFullYear(),
    month: moment().toDate().getMonth() + 1,
    day: moment().toDate().getDate(),
  };
  const current = new Date();
  const mpnthh = current.getMonth() + 1;
  const defaultValue = {
    from: {
      year: current.getFullYear(),
      month: mpnthh,
      day: current.getDate(),
    },
    to: {
      year: current.getFullYear(),
      month: mpnthh,
      day: current.getDate() + 1,
    },
  };
  var settingstwo = {
    className: "center",
    centerMode: true,
    infinite: true,
    slidesToShow: maketype.length > 5 ? 5 : maketype.length,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 1.5,
        },
      },
    ],
  };
  const [date, setDate] = useState(defaultValue);
  useEffect(() => {
    _load();
  }, []);
  const userid = localStorage.getItem("useid");
  const token = localStorage.getItem("Authorization");
  const _load = async () => {
    try {
      setLoader(true);
      if (userid && token) {
        const requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: token },
          body: JSON.stringify({ user_id: userid }),
        };
        WebService.PostData("users/profile", requestOptions)
          .then((response) => response.json())
          .then((response) => {
            if (response.status === "success") {
              setData(response.data);

              let accountDetails = localStorage.setItem(
                "profileData",
                JSON.stringify(response.data)
              );

              setSelectedFile(response.data.profilePic);
              // setStatus(true);
            }
          });
      }
      const stdate = moment(startDate1).format("HH:mm").split(":");
      const defaultStart = {
        year: defaultValue.from.year,
        month: defaultValue.from.month,
        day: defaultValue.from.day,
        hour: stdate[0],
        minute: stdate[1],
        // year: date.from.year,
        // month: date.from.month,
        // day: date.from.day,
        // hour: stdate[0],
        // minute: stdate[1],
      };
      console.log("defaultStartfafaf", JSON.stringify(defaultStart));
      const enddate = moment(endDate).format("HH:mm").split(":");
      const defaultEnd = {
        year: defaultValue.to.year,
        month: defaultValue.to.month,
        day: defaultValue.to.day,
        // year: date.to.year,
        // month: date.to.month,
        // day: date.to.day,
        hour: enddate[0],
        minute: enddate[1],
      };
      const heroSection = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "HeroSlider" }),
      };
      const heroresponse = await WebService.PostData(
        "products/common_getdata",
        heroSection
      );
      const getheroResponse = await heroresponse.json();
      if (getheroResponse.status === "success") {
        let sliderImage = [];
        for (let i = 0; i < getheroResponse.data.length; i++) {
          if (getheroResponse.data[i].imageType === "web") {
            sliderImage.push({
              id: getheroResponse?.data[i]?._id,
              title: getheroResponse?.data[i]?.title,
              image: getheroResponse?.data[i]?.image,
            });
          }
        }
        setHeroslider(sliderImage);
      }
      const requestOptionsBanner = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "staticBanner" }),
      };
      const responseBanner = await WebService.PostData(
        "products/common_getdata",
        requestOptionsBanner
      );
      const getresponseBanner = await responseBanner.json();
      if (getresponseBanner.status === "success") {
        setStaticBanner(getresponseBanner.data);
      }
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "category" }),
      };
      const responseCategory = await WebService.PostData(
        "products/common_getdata",
        requestOptions
      );
      const getresponseCategory = await responseCategory.json();
      if (getresponseCategory.status === "success") {
        // setBookDetails({
        //   ...bookDetails,
        //   startdate: defaultStart,
        //   endDate: defaultEnd,
        // });
        const responseSubCat = await WebService.GetData(
          `products/getSubcategoryByid?fkCatId=${getresponseCategory.data[0]._id}`
        );
        const getresponseSubCat = await responseSubCat.json();
        if (getresponseSubCat.status === "success") {
          setSubCatData(getresponseSubCat.data);
        }
        const responseMakeType = await WebService.GetData(
          "products/get_brandType?type=" + getresponseCategory.data[0].value
        );
        const getresponseMakeType = await responseMakeType.json();
        if (getresponseMakeType.status === "success") {
          setMakeType(getresponseMakeType.data);
        }
        const requestOptionscms = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pageName: "Home" }),
        };
        const responseCms = await WebService.PostData(
          "homepage/cmslist",
          requestOptionscms
        );
        const getresponseCms = await responseCms.json();
        if (getresponseCms.status === "success") {
          const cmsArr = [];
          for (let i = 0; i < getresponseCms.data.length; i++) {
            if (
              getresponseCms.data[i].catId === getresponseCategory.data[0]._id
            ) {
              cmsArr.push({
                id: getresponseCms.data[i]._id,
                title: getresponseCms.data[i]?.title,
                description: getresponseCms.data[i]?.description,
                image: getresponseCms.data[i]?.image,
              });
            }
          }
          setCmsData(cmsArr);
        }
        setBookDetails({
          ...bookDetails,
          service_name: getresponseCategory.data[0].value,
          seviceId: getresponseCategory.data[0]._id,
          // startdate: defaultValue.from,
          // endDate: defaultValue.to,
          startdate: defaultStart,
          endDate: defaultEnd,
        });
        const bookingData1 = {
          startdate: defaultStart,
          endDate: defaultEnd,
          // startdate: defaultValue.from,
          // endDate: defaultValue.to,
          startTime: "",
          endTime: "",
          service_name: getresponseCategory.data[0].value,
          seviceId: getresponseCategory.data[0]._id,
          selectedStartTime: startDate1,
          selectedEndTime: endDate,
        };
        window.sessionStorage.setItem(
          "bookingDetails",
          JSON.stringify(bookingData1)
        );
        setLocationInput(
          JSON.parse(window.sessionStorage.getItem("selectedAddress"))
        );
        setMainCategory(getresponseCategory.data);
        setSelected(getresponseCategory.data[0]._id);
        setCatValue(getresponseCategory.data[0].value);
        setLoader(false);
      }
    } catch (e) {
      console.log(e);
    }
  };
  const categorySclected = async (e, name, value) => {
    try {
      // setDate(defaultValue);
      const stdate = moment(startDate1).format("HH:mm").split(":");
      const defaultStart = {
        // year: defaultValue.from.year,
        // month: defaultValue.from.month,
        // day: defaultValue.from.day,
        // hour: stdate[0],
        // minute: stdate[1],
        year: date.from.year,
        month: date.from.month,
        day: date.from.day,
        hour: date.from.hour ? date.from.hour : stdate[0],
        minute: date.from.minute ? date.from.minute : stdate[1],
      };
      const enddate = moment(endDate).format("HH:mm").split(":");
      const defaultEnd = {
        // year: defaultValue.to.year,
        // month: defaultValue.to.month,
        // day: defaultValue.to.day,
        // hour: enddate[0],
        // minute: enddate[1],
        year: date.to.year,
        month: date.to.month,
        day: date.to.day,
        hour: date.to.hour ? date.to.hour : enddate[0],
        minute: date.to.minute ? date.to.minute : enddate[1],
      };
      const onChangeDefault = {
        from: {
          year: defaultStart.year,
          month: defaultStart.month,
          day: defaultStart.day,
        },
        to: {
          year: defaultEnd.year,
          month: defaultEnd.month,
          day: defaultEnd.day,
        },
      };
      setDate(onChangeDefault);
      // setBookDetails({...bookDetails ,
      //   startdate: defaultStart,
      //   endDate: defaultEnd,
      // })
      setSubCatItemData([]);
      if (value === "car") {
        setSelectionName("cars_home_bg");
      } else if (value == "home") {
        setSelectionName("hotel_home_bg");
      } else if (value == "EXP") {
        setSelectionName("experience_home_bg");
      } else {
        setSelectionName("cars_home_bg");
      }
      setBookDetails({
        ...bookDetails,
        service_name: value,
        seviceId: e._id,
        // startdate: defaultValue.from,
        // endDate: defaultValue.to,
        startdate: defaultStart,
        endDate: defaultEnd,
      });
      const bookingData1 = {
        // startdate: defaultValue.from,
        // endDate: defaultValue.to,
        startdate: defaultStart,
        endDate: defaultEnd,
        startTime: "",
        endTime: "",
        service_name: value,
        seviceId: e._id,
      };
      // console.log("bookingData1", JSON.stringify(bookingData1));
      window.sessionStorage.setItem(
        "bookingDetails",
        JSON.stringify(bookingData1)
      );
      setCatValue(value);
      const responseSubCat = await WebService.GetData(
        `products/getSubcategoryByid?fkCatId=${e._id}`
      );
      const getresponseSubCat = await responseSubCat.json();
      if (getresponseSubCat.status === "success") {
        const requestOptionscms = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pageName: "Home" }),
        };
        const responseCms = await WebService.PostData(
          "homepage/cmslist",
          requestOptionscms
        );
        const getresponseCms = await responseCms.json();
        if (getresponseCms.status === "success") {
          const cmsArr = [];
          for (let i = 0; i < getresponseCms.data.length; i++) {
            if (getresponseCms.data[i].catId === e._id) {
              cmsArr.push({
                id: getresponseCms.data[i]._id,
                title: getresponseCms.data[i].title,
                description: getresponseCms.data[i].description,
                image: getresponseCms.data[i].image,
              });
            }
          }
          setCmsData(cmsArr);
        }
        setSubCatData(getresponseSubCat.data);
        setSelected(e._id);
      }
      const responseMakeType = await WebService.GetData(
        "products/get_brandType?type=" + e.value
      );
      const getresponseMakeType = await responseMakeType.json();
      if (getresponseMakeType.status === "success") {
        setMakeType(getresponseMakeType.data);
      }
    } catch (e) {
      console.log(e);
    }
  };
  const handleLocation = (place) => {
    setLocationInput(place);
  };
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
        selectedStartTime: startDate1,
        selectedEndTime: endDate,
      });
    }
  };
  const FindCar = async () => {
    if (locationInput) {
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
          subCatID:
            subCatItemData.length > 0 ? subCatItemData : loadingSubCatData,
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
  const onSubClick = (e, item) => {
    window.sessionStorage.setItem(
      "bookingDetails",
      JSON.stringify(bookDetails)
    );
    window.sessionStorage.setItem(
      "categoryDataValue",
      JSON.stringify(subCatdata)
    );
    history.push({
      pathname:
        "/car_list/" +
        bookDetails.seviceId +
        "/" +
        bookDetails.service_name +
        "/" +
        item._id +
        "/" +
        "Subcat",
    });
  };
  const onSubClickAddLocation = (e, item) => {
    window.sessionStorage.setItem(
      "bookingDetails",
      JSON.stringify(bookDetails)
    );
    window.sessionStorage.setItem(
      "categoryDataValue",
      JSON.stringify(subCatdata)
    );
    window.sessionStorage.setItem(
      "selectedAddress",
      JSON.stringify(locationInput)
    );
    history.push({
      pathname:
        "/car_list/" +
        bookDetails.seviceId +
        "/" +
        bookDetails.service_name +
        "/" +
        item._id +
        "/" +
        "Subcat",
    });
  };
  const setbrandLocation = (e, item) => {
    window.sessionStorage.setItem(
      "bookingDetails",
      JSON.stringify(bookDetails)
    );
    window.sessionStorage.setItem(
      "categoryDataValue",
      JSON.stringify(subCatdata)
    );
    history.push({
      pathname:
        "/car_list/" +
        bookDetails.seviceId +
        "/" +
        bookDetails.service_name +
        "/" +
        item._id +
        "/" +
        "Make",
    });
  };
  const setbrandLocation1 = (e, item) => {
    window.sessionStorage.setItem(
      "bookingDetails",
      JSON.stringify(bookDetails)
    );
    window.sessionStorage.setItem(
      "categoryDataValue",
      JSON.stringify(subCatdata)
    );
    window.sessionStorage.setItem(
      "selectedAddress",
      JSON.stringify(locationInput)
    );
    history.push({
      pathname:
        "/car_list/" +
        bookDetails.seviceId +
        "/" +
        bookDetails.service_name +
        "/" +
        item._id +
        "/" +
        "Make",
    });
  };
  // const filterPassedTime = (time) => {
  //   const currentDate = new Date();
  //   const selectedDate = new Date(time);
  //   const { year, month, day } = bookDetails.startdate;
  //   const compareCurrentDate = moment(currentDate).format("YYYY-MM-DD");
  //   const selectedstartDate = moment(year + "-" + month + "-" + day).format(
  //     "YYYY-MM-DD"
  //   );

  //   if (compareCurrentDate === selectedstartDate) {
  //     return currentDate.getTime() < selectedDate.getTime();
  //   } else {
  //     return currentDate.getTime();
  //   }
  // };
  const setCatId = (e) => {
    const storeCatId = e.target.value;

    const subItemData = subCatdata.find((u) => u._id === storeCatId);
    let itemvALUE = [];
    itemvALUE.push(subItemData);
    setSubCatItemData(itemvALUE);
  };
  return (
    <>
      {loader ? (
        <Container>
          <section>
            <SkeletonTheme>
              <section className={cars_header_classes.header_container}>
                <Skeleton
                  width={1150}
                  height={300}
                  style={{ marginBottom: "4rem" }}
                ></Skeleton>
              </section>
            </SkeletonTheme>
            <Skeleton
              // width={1290}
              height={80}
              style={{ marginBottom: "0.5rem" }}
            />
            {/* {banner.length === 0 ? ( */}
            <div className="d-flex justify-content-center m-4">
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
              <Skeleton width={200} height={250} style={{ margin: "1rem" }} />
            </div>
            <SkeletonTheme>
              <Skeleton
                // width={1150}
                height={300}
                style={{ marginBottom: "1rem" }}
              />
              <div>
                <Skeleton
                  // width={1150}
                  height={80}
                />

                <Skeleton
                  // width={1150}
                  height={200}
                />
              </div>
            </SkeletonTheme>
            <SkeletonTheme>
              <section className={book_and_host_classes.book_and_host_grid}>
                <div>
                  <Skeleton
                    width={400}
                    height={350}
                    style={{ margin: "0.5rem" }}
                  />
                </div>
                <div>
                  <Skeleton
                    width={400}
                    height={350}
                    style={{ margin: "0.5rem" }}
                  />
                </div>
              </section>
            </SkeletonTheme>
            <Skeleton
              // width={1150}
              height={300}
              style={{ marginBottom: "0.5rem" }}
            />
          </section>
        </Container>
      ) : (
        <React.Fragment>
          <section className={cars_header_classes.header_container}>
            <nav className={cars_header_classes.navigation_container}>
              <Header location={formatLocation} profile={selectedFile} />
            </nav>
            <Slider {...settings}>
              {heroSlider.map((item, index) => (
                <div key={index}>
                  <img
                    src={ConfigFile.ImageBaseUrl + item.image[0].path}
                    alt=""
                    className={cars_header_classes.slick_image}
                  />
                </div>
              ))}
            </Slider>
            <div className={cars_header_classes.header_links_container}>
              <div className={cars_header_classes.header_links}>
                {mainCaregory.map((item, index) => (
                  <div
                    key={index}
                    onClick={(e) =>
                      categorySclected(item, item.name, item.value)
                    }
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
                          src={ConfigFile.ImageBaseUrl + item?.image?.path}
                          alt=""
                        />{" "}
                        <p className={cars_header_classes.itemText}>
                          {item.name}
                        </p>
                      </div>
                    </div>{" "}
                  </div>
                ))}
              </div>
            </div>
          </section>
          <Container>
            <section className={cars_header_classes.searchSectionhome}>
              <div className={cars_header_classes.grid_container}>
                {/* <div></div> */}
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
                      onChange={setDate}
                      type="range"
                      minDate={minDate}
                      initValue={defaultValue}
                      autoClose={false}
                      onCalenderHide={handleCalendarClose}
                      // withTime
                      showWeekend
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
                            // filterTime={filterPassedTime}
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
                      {subCatdata.map((item, key) => (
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
          <Container>
            <section className={your_drive_classes.find_your_drive_container}>
              {catValue === "car" ? (
                <YellowHeadingWithParagraph
                  heading="Find Your Drive"
                  paragraph="Explore the world's largest Car sharing marketplace"
                />
              ) : null}
              {catValue === "home" ? (
                <YellowHeadingWithParagraph
                  heading="Find Your Home"
                  paragraph="Explore the world's largest Home sharing marketplace"
                />
              ) : null}
              {catValue === "EXP" ? (
                <YellowHeadingWithParagraph
                  heading="Find Your Exprience"
                  paragraph="Explore the world's largest Exprience sharing marketplace"
                />
              ) : null}
              {oldlocation ? (
                <Slider {...settingsone} className="sleek_carouel">
                  {subCatdata.map((item, index) => (
                    <div key={index}>
                      <div
                        className={card_classes.cars_card}
                        onClick={(e) => onSubClick(e, item)}
                      >
                        <img
                          src={ConfigFile.BaseUrl + item?.image?.path}
                          alt=""
                          onError={({ currentTarget }) => {
                            currentTarget.onerror = null;
                            //currentTarget.src = ConfigFile.ImageBaseUrl + "noimage.png";
                          }}
                        />
                        <div
                          className=" p-2 border-0"
                          style={{
                            fontFamily: "sans-serif",
                            fontSize: "14px",
                            color: "black",
                            fontWeight: "600",
                          }}
                        >
                          {" "}
                          {item.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              ) : (
                <Slider {...settingsone} className="sleek_carouel">
                  {subCatdata.map((item, index) => (
                    <Popup
                      contentStyle={{ width: "auto" }}
                      key={index}
                      trigger={
                        <div>
                          <div className={card_classes.cars_card}>
                            <img
                              src={ConfigFile.BaseUrl + item.image.path}
                              alt=""
                              onError={({ currentTarget }) => {
                                currentTarget.onerror = null;
                                //currentTarget.src = ConfigFile.ImageBaseUrl + "noimage.png";
                              }}
                            />
                            <button className=" p-2 border-0">
                              {" "}
                              {item.name}
                            </button>
                          </div>
                        </div>
                      }
                      modal
                      nested
                    >
                      <div className="m-4 text-center">
                        <div className="header m-4"> Search Location </div>
                        <Autocomplete
                          apiKey={ConfigFile.GoogleAuto}
                          style={{ width: "90%", height: 45 }}
                          onPlaceSelected={(place) => {
                            setLocationInput(place);
                          }}
                          options={{
                            types: ["(regions)"],
                            componentRestrictions: { country: "in" },
                          }}
                        />
                        <button
                          className="m-4 btn btn-warning"
                          onClick={(e) => onSubClickAddLocation(e, item)}
                        >
                          Submit
                        </button>
                      </div>
                    </Popup>
                  ))}
                </Slider>
              )}
              <Link to="/">
                <img
                  className={your_drive_classes.browse_car_img}
                  //src="./browse_cars_png.png"
                  src={ConfigFile.ImageBaseUrl + staticBannerImg}
                  alt="browse_car"
                />
                {/* )} */}
              </Link>
            </section>
          </Container>
          <Container>
            {catValue === "EXP" ? null : (
              <React.Fragment>

                <MainHeading
                  main_heading={catValue=== "car"? "Browse by Make" : "Browse by property"}
                  destination_link="/"
                />
                {oldlocation ? (
                  <Slider {...settingstwo} className="sleek_carouel">
                    {maketype.map((item, index) => (
                      <div key={index}>
                        <div
                          className={card_classes.cars_card}
                          onClick={(e) => setbrandLocation(e, item)}
                        >
                          <div>
                            {" "}
                            <img
                              src={ConfigFile.ImageBaseUrl + item?.image?.path}
                              // alt={props.destination_name}
                            />{" "}
                            <button
                              className="p-2 border-0"
                              style={{
                                fontFamily: "sans-serif",
                                fontSize: "14px",
                                color: "black",
                                fontWeight: "600",
                              }}
                            >
                              {item.name}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                ) : (
                  <Slider {...settingstwo} className="sleek_carouel">
                    {maketype.map((item, index) => (
                      <Popup
                        contentStyle={{ width: "auto" }}
                        key={index}
                        trigger={
                          <div>
                            <div
                              className={card_classes.cars_card}

                              // onClick={(e) => onSubClick(e, item)}
                            >
                              <img
                                src={ConfigFile.BaseUrl + item?.image?.path}
                                alt=""
                                onError={({ currentTarget }) => {
                                  currentTarget.onerror = null;
                                  //currentTarget.src = ConfigFile.ImageBaseUrl + "noimage.png";
                                }}
                              />
                              <button className=" p-2 border-0">
                                {" "}
                                {item.name}
                              </button>
                            </div>
                          </div>
                        }
                        modal
                        nested
                      >
                        <div className="m-4 text-center">
                          <div className="header m-4"> Search Location </div>
                          <Autocomplete
                            apiKey={ConfigFile.GoogleAuto}
                            style={{ width: "90%", height: 45 }}
                            onPlaceSelected={(place) => {
                              setLocationInput(place);
                            }}
                            options={{
                              types: ["(regions)"],
                              componentRestrictions: { country: "in" },
                            }}
                          />
                          <button
                            className="m-4 btn btn-warning"
                            onClick={(e) => setbrandLocation1(e, item)}
                          >
                            Submit
                          </button>
                        </div>
                      </Popup>
                    ))}
                  </Slider>
                )}
              </React.Fragment>
            )}
          </Container>

          <Container>
         
            {/* <Slider {...settings}></Slider> */}
              {ImageSlider.map((item, index) => (
                <div key={index}>
                  <img
                    src={ConfigFile.LocalUrl + item.image}
                    alt=""
                    className={cars_header_classes.slick_image}
                  />
                </div>
              ))}
            
            <section className="white_bg">
     
              {cmsData.length > 0 ? (
                <BookAndHostGrid
                  host_img={ConfigFile.ImageBaseUrl + cmsData[0]?.image?.path}
                  host_heading={cmsData[0]?.title}
                  host_paragraph={cmsData[0]?.description}
                  book_heading={cmsData[1]?.title}
                  book_paragraph={cmsData[1]?.description}
                  book_img={ConfigFile.ImageBaseUrl + cmsData[1]?.image?.path}
                />
              ) : null}

              <FrequentlyAskedQuestions />
              <Footer />
            </section>
          </Container>
        </React.Fragment>
      )}
    </>
  );
};
export default HomePage;

import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import moment from "moment";
import { useEffect } from "react";
import WebService from "../service/WebService";
import { useState } from "react";
import about_classNames from "../../src/UserProfile/Pages/About.module.scss";
const EventCalender = () => {
  const [calender, setCalender] = useState([]);
  const str = moment(new Date("2022/12/23")).format();
  const ed = new Date("2022/12/26");
  const d = moment(ed).format();
  const queryParams = new URLSearchParams(window.location.search);
  const id = queryParams.get("hostid");
  console.log("id", id);
  const newVal = new Date(new Date(d).getTime() + 86400000);
  const formatedDate = moment(newVal).format();

  let firstDaty = 1;
  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    try {
      const response = await WebService.GetData(
        `products/getHostOrdersCalandar?hostId=${id}`
      );
      const getresponse = await response.json();
      const calenderData = [];
      if (getresponse.status === "success") {
        for (let i = 0; i < getresponse.data.length; i++) {
          calenderData.push({
            title:
              // getresponse.data[i].title +
              // " " +
              getresponse.data[i].currency.icon +
              " " +
              getresponse.data[i].orderAmount,
            start: getresponse.data[i].startDate,
            end: getresponse.data[i].endDate,
            backgroundColor: "#FFF542",
            textColor: "black",
          });
        }
        setCalender(calenderData);
      }
    } catch (e) {
      console.log(e);
    }
  };
  // var calendar = new Calendar(calendarEl, {
  //   height: 650,
  // });
  return (
    <div className={about_classNames.calendar}>
      <FullCalendar
        defaultView="dayGridMonth"
        firstDay={firstDaty}
        // contentHeight="auto"
        locale="us"
        header={{
          left: "prev,next",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        themeSystem="Simplex"
        plugins={[dayGridPlugin]}
        events={calender}
        
      />
    </div>
  );
};
export default EventCalender;

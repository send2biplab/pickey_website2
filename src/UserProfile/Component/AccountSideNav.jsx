import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ProSidebar,
  Menu,
  MenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
} from "react-pro-sidebar";

import {FiHome,FiLogOut,} from "react-icons/fi";
import { AiFillBell } from "react-icons/ai";
import { RiPencilLine, RiBankCardFill } from "react-icons/ri";
import { useHistory } from "react-router-dom";
import account_settings_classes from "../Pages/AccountSettings.module.scss";
import ListIcon from "@mui/icons-material/List";
import swal from "sweetalert";
import "react-pro-sidebar/dist/css/styles.css";
import "./AccountSideNav.css";

export default function AccountSideNav(props) {
  console.log("propsDataVal", JSON.stringify(props));
  const history = useHistory();
  const [menuCollapse, setMenuCollapse] = useState(true);
  const menuIconClick = () => {
    menuCollapse ? setMenuCollapse(false) : setMenuCollapse(true);
  };
 

  const clickLogout = () => {
    swal({
      title: "Logout",
      text: "Are You Sure Want To Logout ?",
      icon: "info",
      // dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        localStorage.setItem("isAuthenticated", "false");
        localStorage.setItem("authToken", "");
        localStorage.setItem("Userdata", "");
        localStorage.setItem("profileData", {});
        localStorage.clear();
        history.push("/");
      }
    });
  };
 
  return (
    <>
      <div id="header">
    
        <ProSidebar collapsed={menuCollapse} className="sidebar_show">
          <div className={account_settings_classes.menuBar}>
            <SidebarHeader>
              <div className="logotext">
                
                <p>Account settings</p>
              </div>
             
            </SidebarHeader>
          </div>

          <SidebarContent>
            <Menu iconShape="square">
              <MenuItem icon={<FiHome />} className={account_settings_classes.menuHeading}>
                Personal Info
                <Link to="/user_profile" />
              </MenuItem>
              {/* <Link to="/user_profile"> <MenuItem icon={<FiHome />}> Personal Info </MenuItem> </Link> */}
              <MenuItem icon={<AiFillBell />} className={account_settings_classes.menuHeading}>
                Notification
                <Link to="/notification" />
              </MenuItem>
              <MenuItem icon={<ListIcon />} className={account_settings_classes.menuHeading}>
                Bookings
                <Link to="/listpage" />
              </MenuItem>

           

              <MenuItem icon={<RiBankCardFill />} className={account_settings_classes.menuHeading}>
                Activity
                <Link to="/payout" />
              </MenuItem>

              <MenuItem icon={<RiPencilLine />} className={account_settings_classes.menuHeading}>
                Change Password
                <Link to="/password" />
              </MenuItem>
              
            </Menu>
          </SidebarContent>
          <SidebarFooter>
            <Menu iconShape="square">
              <MenuItem onClick={(e) => clickLogout(e)} icon={<FiLogOut />} className={account_settings_classes.menuHeading}>
                Logout
              </MenuItem>
            </Menu>
          </SidebarFooter>
        </ProSidebar>
      </div>
    </>
  );
}

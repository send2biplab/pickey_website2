import React from "react";

import profile_picture_classes from "./ProfilePicture.module.scss";
import { ConfigFile } from "../service/ConfigFile";

export default function ProfilePicture(props) {
  console.log("ProfilePicture", props.profile_img);

  return (
    <>
      <img
        className={profile_picture_classes.profile_img}
        src={props.profile_img}
        alt={props.user_name}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null;
          currentTarget.src = "/user_1_png.png";
        }}
      />
    </>
  );
}

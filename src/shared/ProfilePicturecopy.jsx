import React from "react";

import profile_picture_classes from "./ProfilePicture.module.scss";
import { ConfigFile } from "../service/ConfigFile";

export default function ProfilePictureCopy(props) {
  return (
    <>
      <img
        className={profile_picture_classes.profile_imgCopy}
        src={props.proFileImg}
        // alt={props.user_name}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null;
          currentTarget.src = "/user_1_png.png";
        }}
      />
    </>
  );
}

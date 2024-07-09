import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Container } from "react-bootstrap";
import WebService from "../../service/WebService";
import SearchNavigation from "../../shared/SearchNavigation";
import Footer from "../../shared/Footer";
import { Editor, EditorState } from "draft-js";
import { Helmet } from "react-helmet";
import { Audio, Circles } from "react-loader-spinner";
import about_classNamees from "../../../src/UserProfile/Pages/About.module.scss";
import { ConfigFile } from "../../service/ConfigFile";
// About.module.scss
const Terms = (props) => {
  const [termsData, setTermsData] = useState([]);
  console.log("termsData", JSON.stringify(termsData));
  const [loader, setLoader] = useState(false);
  const description = termsData?.[0]?.description;
  const userProfile = localStorage.getItem("profileData");
  const getuserProfile = JSON.parse(userProfile);
  // const getuserProfilejson = JSON.stringify(getuserProfile);
  // console.log("getuserProfilejson", getuserProfilejson);

  useEffect(() => {
    _load();
  }, []);
  const _load = async () => {
    try {
      setLoader(true);
      const reqData = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageName: "tc" }),
      };
      const responseData = await WebService.PostData(
        "homepage/cmslist",
        reqData
      );
      const getresponseData = await responseData.json();
      if (getresponseData.status === "success") {
        setTermsData(getresponseData.data);
        setLoader(false);
      }
    } catch (e) {
      console.log(e);
    }
  };
  function DynamicHTML() {
    let html = description;
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <Container>
      <section className="white_bg">
        <SearchNavigation profileData={getuserProfile} />
        <React.Fragment>
          {loader ? (
            <div className={about_classNamees.spinner_div}>
              {/* {/* <Circles
                height="100"
                width="100"
                color="yellow"
                ariaLabel="circles-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
              /> */}
              <img
                src={ConfigFile.LocalUrl + "./4.gif"}
                className={about_classNamees.gifImage}
                // style={{ width: "3rem" }}
                // alt="search cars "
              />
            </div>
          ) : (
            <React.Fragment>
              <div>
                <h1 style={{ textAlign: "center" }}>TERMS AND CONDITIONS</h1>
                <DynamicHTML />
              </div>
              <Footer />
            </React.Fragment>
          )}
        </React.Fragment>
      </section>
    </Container>
  );
};
export default Terms;

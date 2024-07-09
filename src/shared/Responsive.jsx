import React from "react";

import responsive_classes from "./Responsive.module.scss";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { Container } from "react-bootstrap";
export default function Responsive(props) {
  console.log("responsiveprops", props);

  return (
    <>
      {props.data ? (
        <Container>
          <div className="d-inline-flex mt-2 ">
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
          </div>
        </Container>
      ) : (
        <div className={responsive_classes.responsive}>{props.children}</div>
      )}
    </>
  );
}

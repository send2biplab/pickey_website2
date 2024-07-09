import React, { useEffect, useState } from "react";

import { Container } from "react-bootstrap";

import { ConfigFile } from "../service/ConfigFile";

export default function LoadingPage() {
  return (
    <Container>
      <div className="text-center mt-4">
        <img
          src={ConfigFile.LocalUrl + "loading-yellow.gif"}
          alt="Loading Page........."
        />
      </div>
    </Container>
  );
}

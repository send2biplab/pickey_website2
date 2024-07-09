import React, { useEffect, useState } from "react";
import WebService from "../service/WebService";
import YellowHeading from "./YellowHeading";
import questions_classes from "./FrequentlyAskedQuestions.module.scss";
import { Accordion, Container } from "react-bootstrap";
export default function FrequentlyAskedQuestions() {
  const [getFaq, setFaq] = useState([]);
  useEffect(() => {
    async function fetchMyAPI() {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: "faq" }),
      };
      WebService.PostData("products/common_getdata", requestOptions)
        .then((response) => response.json())
        .then((response) => {
          setFaq(response.data);
        });
    }
    fetchMyAPI();
  }, []);
  return (
    <section>
      <div className={questions_classes.questions_container}>
        <YellowHeading heading="Frequently asked questions" />
        <Container>
          <Accordion className={questions_classes.accordian_container}>
            {getFaq.map((data, index) => (
              <Accordion.Item
                eventKey={index}
                key={index}
                className={questions_classes.accordian_items}
              >
                <Accordion.Header>{data.question}</Accordion.Header>
                <Accordion.Body>{data.answer}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </div>
    </section>
  );
}

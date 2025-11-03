import React from "react";
import styled from "styled-components";

export const Contact = () => {
  return (
    <Container>
      <Card>
        <Title>Contact Us</Title>
        <Paragraph>
          We'd love to hear from you! Whether you have questions about the CodeGenius, 
          feedback, or collaboration opportunities, feel free to reach out to us.
        </Paragraph>

        <Info>
          <Label>Email:</Label> <span>support@CodeGenius.com</span>
        </Info>
        <Info>
          <Label>Phone:</Label> <span>+91 98765 43210</span>
        </Info>
        <Info>
          <Label>Address:</Label> <span>123 AI Street, Tech City, India</span>
        </Info>

        <Paragraph>
          You can also fill out the form below, and our team will get back to you as soon as possible.
        </Paragraph>

        {/* Optional: Placeholder for future form */}
        <FormPlaceholder>
          Contact form coming soon...
        </FormPlaceholder>
      </Card>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  justify-content: center;
  padding: 40px 20px;
  background-color: #f5f7fa;
`;

const Card = styled.div`
  max-width: 700px;
  background-color: #ffffff;
  padding: 40px;
  border-radius: 15px;
  box-shadow: rgba(0, 0, 0, 0.16) 0px 4px 12px;
`;

const Title = styled.h1`
  font-size: 40px;
  font-weight: bold;
  color: #05396b;
  margin-bottom: 20px;
`;

const Paragraph = styled.p`
  font-size: 18px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 20px;
`;

const Info = styled.p`
  font-size: 16px;
  color: #05396b;
  margin-bottom: 10px;

  span {
    font-weight: normal;
    color: #333;
  }
`;

const Label = styled.span`
  font-weight: bold;
`;

const FormPlaceholder = styled.div`
  margin-top: 30px;
  padding: 20px;
  text-align: center;
  font-style: italic;
  color: #777;
  border: 1px dashed #ccc;
  border-radius: 8px;
`;

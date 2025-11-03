import React from "react";
import styled from "styled-components";

export const About = () => {
  return (
    <Container>
      <Card>
        <Title>About CodeGenius</Title>
        <Paragraph>
          <strong>CodeGenius</strong> is an advanced interview evaluation
          platform that leverages <b>Generative AI</b>, <b>Natural Language Processing</b>,{" "}
          <b>Speech Emotion Recognition</b>, and <b>Computer Vision</b> to provide
          comprehensive and real-time feedback on mock interview sessions. The
          system evaluates candidates across four core dimensions: <i>speech and tone</i>,{" "}
          <i>confidence</i>, <i>keyword usage</i>, and <i>facial expressions</i>,
          offering detailed insights and actionable suggestions.
        </Paragraph>

        <Paragraph>
          Using <b>OpenCV</b>, the model detects micro-expressions and emotional
          cues, while <b>audio sentiment analysis</b> decodes tone, pace, and
          stress levels. NLP models such as <b>BERT</b> analyze candidate
          responses for relevance, structure, and domain-specific vocabulary. A
          trained machine learning scoring system, built on real interview
          transcripts and behavioral cues, quantifies performance across multiple
          metrics and generates a holistic feedback report.
        </Paragraph>

        <Paragraph>
          What sets AI Interview Coach apart is its <b>Generative AI capability</b> — a
          dynamic, conversational AI agent that simulates domain-specific
          interviewers, adapts follow-up questions in real time, and offers
          contextual coaching tailored to the user's improvement areas. The system
          continuously monitors progress across sessions, provides personalized
          tips, and encourages self-paced growth through an interactive feedback
          loop.
        </Paragraph>

        <Paragraph>
          Our project aims to bridge the gap between traditional mock interviews
          and intelligent, adaptive coaching. By integrating multimodal analysis
          and human-like interaction, AI Interview Coach empowers candidates to
          prepare more effectively, confidently, and realistically for real-world
          interviews, ultimately enhancing their communication, emotional
          intelligence, and job-readiness.
        </Paragraph>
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
  max-width: 900px;
  background-color: #ffffff;
  padding: 40px;
  border-radius: 15px;
  box-shadow: rgba(0, 0, 0, 0.16) 0px 4px 12px;
`;

const Title = styled.h1`
  font-size: 42px;
  font-weight: bold;
  color: #05396b;
  margin-bottom: 25px;
`;

const Paragraph = styled.p`
  font-size: 18px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 20px;
`;

const express = require("express");
const OpenAI = require("openai");
const { InterviewModel } = require("../Models/Interview.model");

const AIRouter = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, 
});

// 1. Generate Interview Questions
AIRouter.get("/questions", async (req, res) => {
  try {
    const techStack = req.query.techStack || "general";

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an interviewer. Generate 5 interview questions in JSON format." },
        { role: "user", content: `Generate 5 interview questions for ${techStack} in JSON format.` }
      ]
    });

    let content = response.choices[0].message.content;

    let questions;
    try {
      questions = JSON.parse(content);
    } catch {
      questions = content.split("\n").filter((q) => q.trim() !== "");
    }

    res.json({ questions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "GenAI failed to generate questions" });
  }
});

// 2. Evaluate Answer
AIRouter.post("/evaluate", async (req, res) => {
  try {
    const { userId, techStack, question, answer } = req.body;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an interview coach. Provide short feedback and a score (0-10)." },
        { role: "user", content: `Question: ${question}\nAnswer: ${answer}` }
      ]
    });

    const feedback = response.choices[0].message.content;

    let score = 0;
    const match = feedback.match(/\b([0-9]|10)\b/);
    if (match) score = parseInt(match[0]);

    let interview = await InterviewModel.findOne({ userId, techStack });
    if (!interview) {
      interview = new InterviewModel({ userId, techStack, qa: [] });
    }

    interview.qa.push({ question, answer, feedback, score });
    await interview.save();

    res.json({ feedback, score });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "GenAI failed to evaluate answer" });
  }
});

// 3. Get Full Report
AIRouter.get("/report/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const interviews = await InterviewModel.find({ userId });
    res.json(interviews);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch report" });
  }
});

module.exports = { AIRouter };

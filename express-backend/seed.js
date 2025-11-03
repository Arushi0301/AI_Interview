const { connection } = require("./db");
const { QuestionModel } = require("./Models/Question.model");
require("dotenv").config();

const seedQuestions = async () => {
  try {
    await connection;

    const sampleQuestions = [
      { question: "What is React?", tectStack: "mern" },
      { question: "Explain useState hook.", tectStack: "mern" },
      { question: "What is Node.js event loop?", tectStack: "node" },
      { question: "Explain Java’s Garbage Collection.", tectStack: "java" }
    ];

    await QuestionModel.insertMany(sampleQuestions);
    console.log("✅ Sample questions inserted!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedQuestions();
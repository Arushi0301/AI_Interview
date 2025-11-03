const mongoose = require("mongoose");

const QuestionAnswerSchema = new mongoose.Schema({
  question: String,
  answer: String,
  feedback: String,
  score: Number
});

const InterviewSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  techStack: { type: String, required: true },
  qa: [QuestionAnswerSchema],  // 👈 match with your code
  createdAt: { type: Date, default: Date.now }
});


const InterviewModel = mongoose.model("interview", InterviewSchema);

module.exports = { InterviewModel };
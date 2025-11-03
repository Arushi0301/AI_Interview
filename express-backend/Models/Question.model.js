/*const mongoose = require("mongoose");

const QuestionSchema = mongoose.Schema({
    question : String,
    techStack : String
},{
    versionKey : false
})

const QuestionModel = mongoose.model("question", QuestionSchema);

module.exports = {
    QuestionModel
}*/

const mongoose = require("mongoose");

const QuestionSchema = mongoose.Schema(
  {
    question: { type: String, required: true },
    tectStack: { type: String, required: true }  // ✅ consistent with frontend & routes
  },
  {
    versionKey: false
  }
);

const QuestionModel = mongoose.model("question", QuestionSchema);

module.exports = {
  QuestionModel
};

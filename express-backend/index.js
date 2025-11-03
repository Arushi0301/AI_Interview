// const express = require("express");
// const cors = require("cors");
// const { QuestionRouter } = require("./Routes/question.routes");
// const { connection } = require("./db");
// require("dotenv").config();
// const PORT = process.env.PORT;

// const app = express();
// app.use(express.json());
// app.use(cors());
// app.use("/questions", QuestionRouter)

// app.get("/", async(req, res) =>{
//     res.setHeader("Content-type", "text/html");
//     res.send("<h1>Welcome to the Interview Question Server Api</h1>")
// })

// app.listen(PORT, async() =>{
//     try {
//         await connection;
//         console.log("Connected to the database");
//         console.log("Server is Running on port 8080");
//     } catch (error) {
//         console.log(error);
//     }
// })
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { QuestionRouter } = require("./Routes/question.routes");
const { AIRouter } = require("./Routes/ai.routes"); // 👈 Import GenAI router
const { connection } = require("./db");

const PORT = process.env.PORT || 8080;

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/questions", QuestionRouter);
app.use("/genai", AIRouter); // 👈 Mount GenAI routes

app.get("/", async (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.send("<h1>✅ Welcome to the Interview Question Server API</h1>");
});

// Fallback for unknown routes
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
app.listen(PORT, async () => {
  try {
    await connection;
    console.log(" Connected to MongoDB successfully");
    console.log(` Server is running on ${PORT}`);
  } catch (error) {
    console.error(" Failed to connect to the database:", error);
  }
});

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let tasks = [
  {
    id: 1,
    action: "open_instagram_and_comment",
    comment: "Nice post!",
    status: "pending"
  }
];

// Get task
app.get("/get-task", (req, res) => {
  const task = tasks.find(t => t.status === "pending");
  if (task) {
    task.status = "assigned";
    res.json(task);
  } else {
    res.json({ message: "No tasks" });
  }
});

// Report task completion
app.post("/report", (req, res) => {
  const { id, result } = req.body;

  const task = tasks.find(t => t.id === id);
  if (task) {
    task.status = "completed";
    task.result = result;
  }

  res.json({ message: "Report received" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

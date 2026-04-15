const express = require("express");
const app = express();

let todos = [];

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  let list = todos.map(t => `<li>${t}</li>`).join("");

  res.send(`
    <h2>TODO App</h2>
    <form method="POST" action="/add">
      <input name="task">
      <button>Add</button>
    </form>
    <ul>${list}</ul>
  `);
});

app.post("/add", (req, res) => {
  todos.push(req.body.task);
  res.redirect("/");
});

app.listen(3000, () => console.log("Running on 3000"));
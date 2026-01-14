const connectdb = require("./config/db");
const express = require("express");
const dotenv = require("dotenv");
const app = express();

dotenv.config({ quiet: true });
connectdb();

const routes = require("./routes/userroutes");
app.use("/api", routes);

app.get("/", (req, res) => {
  res.send("Welcome");
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Nodejs Running Port ${port}`);
});

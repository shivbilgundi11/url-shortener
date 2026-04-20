const URLRouter = require("./routes/url");
const staticRoute = require("./routes/staticRoute");
const path = require("path");
const express = require("express");
const app = express();
const PORT = 8001;

const URL = require("./models/url");

const connectDB = require("./connect");
connectDB("mongodb://localhost:27017/url-shortener")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/url", URLRouter);
app.use("/", staticRoute);

app.get("/url/render/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const urlData = await URL.find({});

  return res.render("home", {
    urls: urlData,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

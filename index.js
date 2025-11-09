const dotenv=require("dotenv");
const express = require("express");
const path = require("path");
const connectDb = require("./db");
const urlRoute = require("./routes/urlRouter");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/userRouter");
const cookieParser = require("cookie-parser");
const { Protect, checkForAuthentication } = require("./middleware/auth");
const URL = require("./models/urlSchema");

dotenv.config();

const app = express();
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
connectDb();

app.use(checkForAuthentication);
app.use("/url", Protect(["Normal"]), urlRoute);
app.use("/user", userRoute);
app.use("/", staticRoute);

//  Keep this at the very end
app.get("/:nanoid", async (req, res) => {
  try {
    const nanoid = req.params.nanoid;
    const entry = await URL.findOneAndUpdate(
      { shortId: nanoid },
      { $push: { visitHistory: { timestamp: Date.now() } } }
    );

    if (!entry || !entry.redirectUrl) {
      return res.status(404).send("Short URL not found");
    }

    return res.redirect(entry.redirectUrl); //  use return
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

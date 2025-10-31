const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const passport = require("passport");
require("./src/config/passport.config.js");
const path = require("path");
const configViewEngine = require("./src/config/viewEngine.js");
const initApiRoutes = require("./src/routes/index.js");
const connectDB = require("./src/config/connectDB.js");
const bodyParser = require("body-parser");

const cookieParser = require("cookie-parser");
const {
  corsMiddleware,
  customCorsHeaders,
} = require("./src/config/configCors.js");

const app = express();
app.set("trust proxy", 1);
app.use(passport.initialize());

app.use(corsMiddleware);
app.use(customCorsHeaders);

app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(bodyParser.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(bodyParser.urlencoded({ limit: "10mb", extended: true }));

connectDB();
initApiRoutes(app);
configViewEngine(app);

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server is running port: http://localhost:${PORT} `);
});

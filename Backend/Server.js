const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = process.env.PORT || 4000;
const cookieParser = require("cookie-parser");
require("dotenv").config();
const authRoutes = require("./routes/accounts.routes");
const authUser = require("./middlewares/auth.middleware");
const xeroxRoutes = require("./routes/main.routes");
const adminRoutes = require("./routes/admin.routes");
const authAdmin = require("./middlewares/admin.middleware");
const cors = require("cors");
const paymentRoutes = require("./routes/payment.routes").default;

app.use(cookieParser());
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/xerox", authUser, xeroxRoutes);
app.use("/api/admin/xerox", authAdmin, adminRoutes);
app.use("/api/payment", paymentRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/xeroxMERN")
  .then(() => {
    app.listen(port, (req, res) => {
      console.log(`Connected To the DB and Listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.log("Error !");
    console.log(error);
  });

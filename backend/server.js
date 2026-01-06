require("dotenv").config({ path: __dirname + "/.env" });

//console.log("Cloud name:", process.env.CLOUDINARY_CLOUD_NAME);

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.use("/upload", require("./routes/uploadRoutes"));

app.listen(5000, () =>
  console.log("Server running on 5000")
);


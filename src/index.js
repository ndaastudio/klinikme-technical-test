const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

const DoctorRouter = require("./routes/doctor.route");
const ScheduleRouter = require("./routes/schedule.route");
const BookedRouter = require("./routes/booked.route");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use("/api", DoctorRouter);
app.use("/api", ScheduleRouter);
app.use("/api", BookedRouter);

app.listen(port, () => {
  console.log("Server aktif");
  console.log(`http://localhost:${port}`);
});

const express = require("express");
const DoctorRouter = express.Router();
const DoctorController = require("../controllers/doctor.controller");

DoctorRouter.get("/doctors", DoctorController.getAll);
DoctorRouter.post("/doctors", DoctorController.create);

module.exports = DoctorRouter;

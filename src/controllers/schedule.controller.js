const ScheduleModel = require("../models/schedule.model");
const schedule = new ScheduleModel();
const joi = require("joi");

class ScheduleController {
  static async getAll(req, res) {
    try {
      const schedules = await schedule.getSchedules();

      return res.status(200).json({
        status: true,
        message: "Data jadwal dokter berhasil diambil",
        data: schedules,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  static async create(req, res) {
    try {
      const schema = joi.object({
        doctorId: joi.number().required(),
        day: joi
          .string()
          .valid("Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu")
          .required(),
        openTime: joi
          .string()
          .pattern(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)
          .required(),
        closeTime: joi
          .string()
          .pattern(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)
          .required(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          status: false,
          message: error.details[0].message,
        });
      }

      const schedules = await schedule.createSchedule(req.body);
      return res.status(201).json({
        status: true,
        message: "Jadwal dokter berhasil dibuat",
        data: schedules,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
}

module.exports = ScheduleController;

const BookedModel = require("../models/booked.model");
const booked = new BookedModel();
const joi = require("joi");

class BookedController {
  static async create(req, res) {
    try {
      const schema = joi.object({
        scheduleId: joi.number().required(),
        patientName: joi.string().required(),
        phoneNumber: joi
          .string()
          .pattern(/^[0-9]{10,12}$/)
          .required(),
        bookingDate: joi.date().required(),
        bookingHour: joi.number().min(0).max(23).required(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          status: false,
          message: error.details[0].message,
        });
      }

      const bookedSchedule = await booked.createBookedSchedule(req.body);
      return res.status(201).json({
        status: true,
        message: "Jadwal berhasil dibooking",
        data: bookedSchedule,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
}

module.exports = BookedController;

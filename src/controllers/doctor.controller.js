const DoctorModel = require("../models/doctor.model");
const doctor = new DoctorModel();
const joi = require("joi");

class DoctorController {
  static async getAll(req, res) {
    const query = req.query.specialty;

    try {
      const doctors = query
        ? await doctor.getDoctorsBySpecialty(query)
        : await doctor.getDoctors();

      return res.status(200).json({
        status: true,
        message: "Data dokter berhasil diambil",
        data: doctors,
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
        name: joi.string().min(2).max(100).required(),
        specialty: joi.string().valid("Gigi", "Kecantikan", "Umum").required(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          status: false,
          message: error.details[0].message,
        });
      }

      const result = await doctor.createDoctor(req.body);

      return res.status(201).json({
        status: true,
        message: "Data dokter berhasil ditambahkan",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
}

module.exports = DoctorController;

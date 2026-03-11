const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({

  patientId: {
    type: Number,
    unique: true
  },

  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  phone: {
    type: String
  },

  age: {
    type: Number
  },

  gender: {
    type: String
  },

  disease: {
    type: String
  },

  doctorAssigned: {
    type: String
  },

  roomNumber: {
    type: String
  },

  patientType: {
    type: String,
    enum: ["Inpatient","Outpatient"]
  },

  status: {
    type: String,
    default: "Admitted"
  }

},{timestamps:true});

module.exports = mongoose.model("Patient",patientSchema);
// import mongoose from "mongoose";

// const lawyerSchema = new mongoose.Schema({
//   name: {type: String, required: true},
//   email: {type: String, required: true, unique: true},
//   password: {type: String, required: true},
//   image: {type: String, required: true},
//   practice: {type: String, required: true},
//   degree: {type: String, required: true},
//   experience: {type: String, required: true},
//   about: {type: String, required: true},
//   available: {type: Boolean, default: true},
//   fees: {type: Number, required: true},
//   address: {type: Object, required: true},
//   date: {type: Number, required: true},
//   slots_booked: {type: Object, default: {}},
// },{minimize: false});

// const lawyerModel = mongoose.models.lawyer || mongoose.model("lawyer", lawyerSchema);

// export default lawyerModel;









const mongoose = require("mongoose");

const lawyerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: {
      url: { type: String, required: true },        // Cloudinary URL
      public_id: { type: String, required: true },  // Cloudinary public_id
    },
    practice: { type: String, required: true },
    degree: { type: String, required: true },
    experience: { type: String, required: true },
    about: { type: String, required: true },
    available: { type: Boolean, default: true },
    fees: { type: Number, required: true },
    address: { type: Object, required: true },
    date: { type: Number, required: true },
    slots_booked: { type: Object, default: {} },
  },
  { minimize: false }
);

const lawyerModel = mongoose.models.lawyer || mongoose.model("lawyer", lawyerSchema);

module.exports = lawyerModel;

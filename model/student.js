const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    match: [/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    match: [/.+@.+\..+/, "Please fill a valid email address"],
  },
  gender: {
    type: String,
    enum: {
        values:["male", "female", "other"],
        message:'gender must be male ,female or other'
  },
    required: [true, "Plaease select a Gender"],
  },
  city: {
    type: String,
    required: [true, "City is required"],
  },
});

const Student = mongoose.model('student',studentSchema);

module.exports = Student;

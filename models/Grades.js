const mongoose = require('mongoose');

const gradesSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true
  },
  studentName: {
    type: String,
    required: true
  },
  internalMarks: {
    type: Number,
    required: true
  },
  externalMarks: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Grades', gradesSchema);
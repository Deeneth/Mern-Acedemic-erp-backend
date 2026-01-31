const express = require('express');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const Course = require('../models/Course');
const Grades = require('../models/Grades');
const Attendance = require('../models/Attendance');
const router = express.Router();

// GET /api/dashboard/stats - Get all dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const [students, faculty, courses, grades, attendance] = await Promise.all([
      Student.countDocuments(),
      Faculty.countDocuments(),
      Course.countDocuments(),
      Grades.countDocuments(),
      Attendance.countDocuments()
    ]);

    res.json({
      students,
      faculty,
      courses,
      grades,
      attendance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/dashboard/charts - Get chart data
router.get('/charts', async (req, res) => {
  try {
    const [departmentData, attendanceData] = await Promise.all([
      Faculty.aggregate([
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Attendance.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ])
    ]);

    res.json({
      departments: departmentData.map(d => ({ name: d._id, count: d.count })),
      attendance: attendanceData.map(a => ({ status: a._id, count: a.count }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
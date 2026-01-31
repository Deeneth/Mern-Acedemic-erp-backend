const express = require('express');
const Attendance = require('../models/Attendance');
const Grades = require('../models/Grades');
const router = express.Router();

// GET /api/reports/attendance/student - Attendance summary per student
router.get('/attendance/student', async (req, res) => {
  try {
    const report = await Attendance.aggregate([
      {
        $group: {
          _id: { studentId: '$studentId', studentName: '$studentName' },
          totalClasses: { $sum: 1 },
          present: { $sum: { $cond: [{ $eq: ['$status', 'Present'] }, 1, 0] } },
          absent: { $sum: { $cond: [{ $eq: ['$status', 'Absent'] }, 1, 0] } }
        }
      },
      {
        $project: {
          studentId: '$_id.studentId',
          studentName: '$_id.studentName',
          totalClasses: 1,
          present: 1,
          absent: 1,
          attendancePercentage: { $round: [{ $multiply: [{ $divide: ['$present', '$totalClasses'] }, 100] }, 2] },
          _id: 0
        }
      },
      { $sort: { studentId: 1 } }
    ]);
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/reports/attendance/subject - Attendance summary per subject
router.get('/attendance/subject', async (req, res) => {
  try {
    const report = await Attendance.aggregate([
      {
        $group: {
          _id: '$subject',
          totalClasses: { $sum: 1 },
          present: { $sum: { $cond: [{ $eq: ['$status', 'Present'] }, 1, 0] } },
          absent: { $sum: { $cond: [{ $eq: ['$status', 'Absent'] }, 1, 0] } }
        }
      },
      {
        $project: {
          subject: '$_id',
          totalClasses: 1,
          present: 1,
          absent: 1,
          attendancePercentage: { $round: [{ $multiply: [{ $divide: ['$present', '$totalClasses'] }, 100] }, 2] },
          _id: 0
        }
      },
      { $sort: { subject: 1 } }
    ]);
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/reports/grades/student - Grades summary per student
router.get('/grades/student', async (req, res) => {
  try {
    const report = await Grades.aggregate([
      {
        $group: {
          _id: { studentId: '$studentId', studentName: '$studentName' },
          totalSubjects: { $sum: 1 },
          totalInternal: { $sum: '$internalMarks' },
          totalExternal: { $sum: '$externalMarks' },
          avgInternal: { $avg: '$internalMarks' },
          avgExternal: { $avg: '$externalMarks' }
        }
      },
      {
        $project: {
          studentId: '$_id.studentId',
          studentName: '$_id.studentName',
          totalSubjects: 1,
          totalMarks: { $add: ['$totalInternal', '$totalExternal'] },
          avgInternal: { $round: ['$avgInternal', 2] },
          avgExternal: { $round: ['$avgExternal', 2] },
          overallAverage: { $round: [{ $divide: [{ $add: ['$totalInternal', '$totalExternal'] }, { $multiply: ['$totalSubjects', 2] }] }, 2] },
          _id: 0
        }
      },
      { $sort: { studentId: 1 } }
    ]);
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
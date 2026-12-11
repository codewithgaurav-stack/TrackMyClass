const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, subjectController.getSubjects);
router.post('/', protect, subjectController.addSubject);
router.post('/:id/mark', protect, subjectController.markAttendance);
router.delete('/:id/attendance', protect, subjectController.deleteAttendanceRecord);
router.delete('/:id', protect, subjectController.deleteSubject);

module.exports = router;
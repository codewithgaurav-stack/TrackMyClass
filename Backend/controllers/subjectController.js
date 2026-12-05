const Subject = require('../models/Subject');

const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ user: req.user._id }).sort({
      createdAt: 1,
    });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const addSubject = async (req, res) => {
  try {
    const { subjectName } = req.body;

    if (!subjectName || !subjectName.trim()) {
      return res.status(400).json({ message: 'Subject name is required' });
    }

    const existingSubject = await Subject.findOne({
      user: req.user._id,
      subjectName: { $regex: new RegExp(`^${subjectName.trim()}$`, 'i') },
    });

    if (existingSubject) {
      return res.status(400).json({ message: 'Subject already exists' });
    }

    const subject = await Subject.create({
      user: req.user._id,
      subjectName: subjectName.trim(),
      attendance: [],
    });

    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const markAttendance = async (req, res) => {
  try {
    const { date, status } = req.body;

    if (!date || !['Present', 'Absent'].includes(status)) {
      return res
        .status(400)
        .json({ message: 'Valid date and status (Present/Absent) required' });
    }

    const subject = await Subject.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    const existingRecordIndex = subject.attendance.findIndex(
      (item) => item.date === date
    );

    if (existingRecordIndex > -1) {
      if (subject.attendance[existingRecordIndex].status === status) {
        subject.attendance.splice(existingRecordIndex, 1);
      } else {
        subject.attendance[existingRecordIndex].status = status;
      }
    } else {
      subject.attendance.push({ date, status });
    }

    subject.attendance.sort((a, b) => b.date.localeCompare(a.date));

    await subject.save();
    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getSubjects,
  addSubject,
  markAttendance,
  deleteSubject,
};
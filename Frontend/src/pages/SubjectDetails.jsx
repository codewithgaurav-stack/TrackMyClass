import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Calendar,
  Trash2,
} from 'lucide-react';
import { calculateSubjectStats } from '../components/SubjectCard';

const getTodayDate = () => new Date().toISOString().split('T')[0];

const SubjectDetails = ({
  subject,
  onBack,
  onMarkAttendance,
  onDeleteAttendance,
}) => {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [submitting, setSubmitting] = useState(false);

  const { presentCount, totalCount, percentage } = calculateSubjectStats(
    subject.attendance
  );

  const currentRecord = subject.attendance.find(
    (item) => item.date === selectedDate
  );

  const handleMark = async (status, dateToMark = selectedDate) => {
    setSubmitting(true);
    try {
      await onMarkAttendance(subject._id, dateToMark, status);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteRecord = async (dateToDelete) => {
    setSubmitting(true);
    try {
      await onDeleteAttendance(subject._id, dateToDelete);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <button type="button" className="back-btn" onClick={onBack}>
        <ArrowLeft size={18} />
        <span>Back to Dashboard</span>
      </button>

      <div className="detail-header-card">
        <div>
          <h1>{subject.subjectName}</h1>
          <p>Select any class date and mark Present or Absent</p>
        </div>

        <div className="detail-pct-box">
          <span className="pct-number">
            {totalCount === 0 ? '0.0%' : `${percentage}%`}
          </span>
          <small>
            {presentCount} Present out of {totalCount} classes
          </small>
        </div>
      </div>

      <div className="mark-box">
        <div className="date-picker-group">
          <label htmlFor="attendance-date">
            <Calendar size={16} />
            <span>Choose Date</span>
          </label>
          <input
            id="attendance-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
          {currentRecord && (
            <span className="current-date-status">
              Currently marked: <strong>{currentRecord.status}</strong> (click
              same button again to unmark)
            </span>
          )}
        </div>

        <div className="mark-actions">
          <button
            type="button"
            className={`btn-present ${
              currentRecord?.status === 'Present' ? 'active-present' : ''
            }`}
            disabled={submitting}
            onClick={() => handleMark('Present')}
          >
            <CheckCircle2 size={18} />
            <span>Present</span>
          </button>

          <button
            type="button"
            className={`btn-absent ${
              currentRecord?.status === 'Absent' ? 'active-absent' : ''
            }`}
            disabled={submitting}
            onClick={() => handleMark('Absent')}
          >
            <XCircle size={18} />
            <span>Absent</span>
          </button>
        </div>
      </div>

      <div className="records-card">
        <h3>Marked Attendance History ({subject.attendance.length})</h3>

        {subject.attendance.length === 0 ? (
          <p className="empty-text">
            No attendance marked yet for this subject. Pick a date above and mark
            Present or Absent.
          </p>
        ) : (
          <div className="records-list">
            {subject.attendance.map((item) => (
              <div className="record-item" key={item.date}>
                <span className="record-date">{item.date}</span>
                <div className="record-right">
                  <span
                    className={`record-tag ${
                      item.status === 'Present' ? 'tag-present' : 'tag-absent'
                    }`}
                  >
                    {item.status}
                  </span>
                  <button
                    type="button"
                    className="mini-toggle-btn"
                    disabled={submitting}
                    onClick={() =>
                      handleMark(
                        item.status === 'Present' ? 'Absent' : 'Present',
                        item.date
                      )
                    }
                  >
                    Switch to {item.status === 'Present' ? 'Absent' : 'Present'}
                  </button>
                  <button
                    type="button"
                    className="mini-delete-btn"
                    disabled={submitting}
                    onClick={() => handleDeleteRecord(item.date)}
                    title="Delete attendance record"
                  >
                    <Trash2 size={15} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectDetails;
import { useState, useEffect } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import API from '../utils/api';
import AddSubjectModel from '../components/AddSubjectModel';
import SubjectCard, { calculateSubjectStats } from '../components/SubjectCard';
import AttendanceSummary from '../components/AttendanceSummary';
import SubjectDetails from './SubjectDetails';

const Dashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSubjects = async () => {
    try {
      setError('');
      const { data } = await API.get('/subjects');
      setSubjects(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load subjects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleAddSubject = async (subjectName) => {
    const { data } = await API.post('/subjects', { subjectName });
    setSubjects((prev) => [...prev, data]);
  };

  const handleDeleteSubject = async (subjectId) => {
    try {
      await API.delete(`/subjects/${subjectId}`);
      setSubjects((prev) => prev.filter((sub) => sub._id !== subjectId));
      if (selectedSubjectId === subjectId) {
        setSelectedSubjectId(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete subject');
    }
  };

  const handleMarkAttendance = async (subjectId, date, status) => {
    const { data: updatedSubject } = await API.post(
      `/subjects/${subjectId}/mark`,
      { date, status }
    );
    setSubjects((prev) =>
      prev.map((sub) => (sub._id === subjectId ? updatedSubject : sub))
    );
  };

  const handleDeleteAttendance = async (subjectId, date) => {
    const { data: updatedSubject } = await API.delete(
      `/subjects/${subjectId}/attendance`,
      { data: { date } }
    );
    setSubjects((prev) =>
      prev.map((sub) => (sub._id === subjectId ? updatedSubject : sub))
    );
  };

  const activeSubject = subjects.find((sub) => sub._id === selectedSubjectId);

  if (activeSubject) {
    return (
      <SubjectDetails
        subject={activeSubject}
        onBack={() => setSelectedSubjectId(null)}
        onMarkAttendance={handleMarkAttendance}
        onDeleteAttendance={handleDeleteAttendance}
      />
    );
  }

  // Overall calculation for top banner
  let totalPresent = 0;
  let totalMarked = 0;
  subjects.forEach((sub) => {
    const stats = calculateSubjectStats(sub.attendance);
    totalPresent += stats.presentCount;
    totalMarked += stats.totalCount;
  });
  const overallPct =
    totalMarked > 0 ? ((totalPresent / totalMarked) * 100).toFixed(1) : '0.0';

  return (
    <main className="page-container">
      {/* Top Overview Banner */}
      <section className="overview-banner">
        <div>
          <h1>Your Attendance Overview</h1>
          <p>
            Add subjects, click any subject to mark Present/Absent by date, and
            track your percentage automatically.
          </p>
        </div>

        <div className="overview-metrics">
          <div className="metric-box">
            <span>Subjects</span>
            <strong>{subjects.length}</strong>
          </div>
          <div className="metric-box">
            <span>Overall %</span>
            <strong>{totalMarked === 0 ? '0.0%' : `${overallPct}%`}</strong>
          </div>
        </div>
      </section>

      {error && <div className="alert-error">{error}</div>}

      {/* Add Subject Action Bar */}
      <section className="subjects-section">
        <div className="section-top">
          <h2>Your Subjects</h2>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={18} />
            <span>Add Subject</span>
          </button>
        </div>

        {loading ? (
          <p className="empty-text">Loading subjects...</p>
        ) : subjects.length === 0 ? (
          <div className="empty-card">
            <BookOpen size={36} />
            <h3>No subjects added yet</h3>
            <p>Click &ldquo;Add Subject&rdquo; to start tracking classes.</p>
          </div>
        ) : (
          <div className="subjects-grid">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject._id}
                subject={subject}
                onSelect={(sub) => setSelectedSubjectId(sub._id)}
                onDelete={handleDeleteSubject}
              />
            ))}
          </div>
        )}
      </section>

      {/* Bottom Section: Subject-wise + Overall Summary */}
      <AttendanceSummary subjects={subjects} />

      <AddSubjectModel
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddSubject={handleAddSubject}
      />
    </main>
  );
};

export default Dashboard;
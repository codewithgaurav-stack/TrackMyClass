import { Trash2, ArrowRight } from 'lucide-react';

export const calculateSubjectStats = (attendance = []) => {
  const presentCount = attendance.filter((item) => item.status === 'Present').length;
  const totalCount = attendance.length;
  const percentage =
    totalCount > 0 ? ((presentCount / totalCount) * 100).toFixed(1) : '0.0';

  return {
    presentCount,
    totalCount,
    percentage: Number(percentage),
  };
};

const SubjectCard = ({ subject, onSelect, onDelete }) => {
  const { presentCount, totalCount, percentage } = calculateSubjectStats(
    subject.attendance
  );

  const statusClass =
    totalCount === 0
      ? 'badge-neutral'
      : percentage >= 75
      ? 'badge-safe'
      : 'badge-danger';

  return (
    <div className="subject-card" onClick={() => onSelect(subject)}>
      <div className="subject-card-top">
        <h3>{subject.subjectName}</h3>
        <button
          type="button"
          className="delete-icon-btn"
          title="Delete subject"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(subject._id);
          }}
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="subject-card-stats">
        <span className="percent-big">
          {totalCount === 0 ? 'No records' : `${percentage}%`}
        </span>
        <span className={`status-badge ${statusClass}`}>
          {presentCount} / {totalCount} Present
        </span>
      </div>

      <div className="subject-card-footer">
        <span>Mark Present / Absent</span>
        <ArrowRight size={16} />
      </div>
    </div>
  );
};

export default SubjectCard;
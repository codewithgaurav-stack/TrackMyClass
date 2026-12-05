import { calculateSubjectStats } from './SubjectCard';

const AttendanceSummary = ({ subjects }) => {
  let totalPresentAll = 0;
  let totalClassesAll = 0;

  const subjectRows = subjects.map((sub) => {
    const stats = calculateSubjectStats(sub.attendance);
    totalPresentAll += stats.presentCount;
    totalClassesAll += stats.totalCount;
    return {
      _id: sub._id,
      subjectName: sub.subjectName,
      ...stats,
    };
  });

  const overallPercentage =
    totalClassesAll > 0
      ? ((totalPresentAll / totalClassesAll) * 100).toFixed(1)
      : '0.0';

  return (
    <section className="summary-section">
      <div className="summary-header">
        <div>
          <h2>Attendance Summary & Overall Percentage</h2>
          <p>Specific subject-wise breakdown and combined total across all subjects</p>
        </div>

        <div className="overall-pill">
          <span>Overall Attendance</span>
          <strong>
            {totalClassesAll === 0 ? '0.0%' : `${overallPercentage}%`}
          </strong>
          <small>
            ({totalPresentAll}/{totalClassesAll} classes)
          </small>
        </div>
      </div>

      {subjectRows.length === 0 ? (
        <p className="empty-text">
          Add subjects above to view subject-wise and overall attendance percentages.
        </p>
      ) : (
        <div className="summary-list">
          {subjectRows.map((row) => (
            <div className="summary-row" key={row._id}>
              <div className="summary-row-info">
                <span className="summary-sub-name">{row.subjectName}</span>
                <span className="summary-sub-meta">
                  {row.presentCount} Present / {row.totalCount} Marked Days
                </span>
              </div>

              <div className="summary-row-right">
                <div className="progress-track">
                  <div
                    className={`progress-fill ${
                      row.totalCount === 0
                        ? ''
                        : row.percentage >= 75
                        ? 'fill-safe'
                        : 'fill-danger'
                    }`}
                    style={{
                      width: `${row.totalCount === 0 ? 0 : Math.min(row.percentage, 100)}%`,
                    }}
                  />
                </div>
                <span className="summary-pct">
                  {row.totalCount === 0 ? '—' : `${row.percentage}%`}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default AttendanceSummary;
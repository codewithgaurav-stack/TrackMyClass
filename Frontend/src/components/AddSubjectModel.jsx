import { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';

const AddSubjectModel = ({ isOpen, onClose, onAddSubject }) => {
  const [subjectName, setSubjectName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subjectName.trim()) {
      setError('Please enter a subject name');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await onAddSubject(subjectName.trim());
      setSubjectName('');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add subject');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add New Subject</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="input-group">
            <label>Subject Name</label>
            <input
              type="text"
              placeholder="e.g. DBMS, Operating Systems, Java"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              <PlusCircle size={16} />
              <span>{loading ? 'Adding...' : 'Add Subject'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSubjectModel;
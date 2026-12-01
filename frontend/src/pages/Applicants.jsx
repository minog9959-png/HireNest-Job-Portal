import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';

export default function Applicants() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  function load() {
    api(`/applications/job/${jobId}`).then(setApps);
  }
  useEffect(() => { load(); }, [jobId]);

  async function setStatus(id, status) {
    await api(`/applications/${id}/status`, 'PUT', { status });
    load();
  }

  return (
    <div>
      <h1>Applicants</h1>
      {apps.length === 0 && <p>No applicants yet.</p>}
      {apps.map((a) => (
        <div key={a._id} className="card">
          <h3>{a.applicantName || a.applicant?.name}</h3>
          {/* Details columns me, gap ke sath, card ki poori width par */}
          <div className="applicant-grid">
            <div className="applicant-field">
              <span className="applicant-label">Email</span>
              <span>{a.applicantEmail || a.applicant?.email}</span>
            </div>
            <div className="applicant-field">
              <span className="applicant-label">Phone</span>
              <span>{a.phone || '-'}</span>
            </div>
            <div className="applicant-field">
              <span className="applicant-label">Experience</span>
              <span>{a.experience || '-'}</span>
            </div>
            <div className="applicant-field">
              <span className="applicant-label">Skills</span>
              <span>{a.applicant?.skills || '-'}</span>
            </div>
            {a.resumeLink && (
              <div className="applicant-field">
                <span className="applicant-label">CV</span>
                <a href={a.resumeLink} target="_blank" rel="noreferrer">Download CV</a>
              </div>
            )}
            {/* By default (pending) kuch nahi dikhta; button dabane par rang wala status aata hai */}
            {a.status !== 'pending' && (
              <div className="applicant-field">
                <span className="applicant-label">Status</span>
                <span className={`status-badge status-${a.status}`}>{a.status}</span>
              </div>
            )}
          </div>
          {a.coverLetter && <p><b>Cover letter:</b> {a.coverLetter}</p>}
          <div className="applicant-actions">
            <button onClick={() => setStatus(a._id, 'shortlisted')}>Shortlist</button>
            <button onClick={() => setStatus(a._id, 'rejected')}>Reject</button>
            <button onClick={() => setStatus(a._id, 'hired')}>Hire</button>
          </div>
        </div>
      ))}
    </div>
  );
}

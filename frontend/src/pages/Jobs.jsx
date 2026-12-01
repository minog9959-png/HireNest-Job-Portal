import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

// Pagination: aik page par 8 jobs. Saari jobs aik dafa load hoti hain,
// phir slice() se sirf us page ki 8 jobs dikhate hain.
const JOBS_PER_PAGE = 8;

// Search + filter: teeno inputs sirf URL query banate hain, backend filter karta hai
export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [appliedIds, setAppliedIds] = useState(new Set());
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  // Kis page par hain, ye state me rakhte hain (shuru me page 1)
  const [page, setPage] = useState(1);
  // Cold start: Vercel backend sota hai, pehli request fail ho sakti hai.
  // Is liye pehle "Loading..." dikhate hain, "No jobs found" nahi,
  // aur fail ho to khud 2 dafa dobara try karte hain.
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Kul kitne pages banenge: jobs / 8, upar wala poora number (12 jobs -> 2 pages)
  const totalPages = Math.max(1, Math.ceil(jobs.length / JOBS_PER_PAGE));
  // Agar search ke baad jobs kam ho jayen aur page bara reh jaye, to aakhri page par le aao
  const currentPage = Math.min(page, totalPages);
  // Sirf is page ki jobs: page 1 -> slice(0, 8), page 2 -> slice(8, 16)
  const pageJobs = jobs.slice((currentPage - 1) * JOBS_PER_PAGE, currentPage * JOBS_PER_PAGE);

  async function load(attempt = 0) {
    const q = new URLSearchParams();
    if (search) q.set('search', search);
    if (location) q.set('location', location);
    if (type) q.set('type', type);
    setLoading(true);
    setError('');
    try {
      setJobs(await api(`/jobs?${q.toString()}`));
      setLoading(false);
    } catch (err) {
      // Network fail ya 503 (database waking up) ho to 4 second ruk kar dobara try karo
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 4000));
        return load(attempt + 1);
      }
      setJobs([]);
      setLoading(false);
      setError('Server is waking up, please refresh the page in a few seconds.');
    }
  }

  useEffect(() => {
    load();
    // Seeker ke liye apni applications bhi lao, taake applied jobs par green badge lage
    if (user?.role === 'seeker') {
      api('/applications/mine')
        .then((apps) => setAppliedIds(new Set(apps.map((a) => String(a.job?._id || a.job)))))
        .catch(() => setAppliedIds(new Set()));
    } else {
      setAppliedIds(new Set());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h1>Jobs</h1>
      <div>
        <input placeholder="Search: React, MERN..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <input placeholder="Location: Lahore, Remote..." value={location} onChange={(e) => setLocation(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All types</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Remote</option>
          <option>Internship</option>
        </select>
        {/* Search dabane par page 1 par wapas, warna page 2 par naye chhote result khali dikhte */}
        <button onClick={() => { setPage(1); load(); }}>Search</button>
      </div>
      {loading && <p>Loading jobs, please wait...</p>}
      {!loading && error && <p>{error}</p>}
      {!loading && !error && jobs.length === 0 && <p>No jobs found.</p>}
      {pageJobs.map((job) => (
        <div key={job._id} className="card">
          <h3>{job.title} {appliedIds.has(String(job._id)) && <span className="applied-badge">✓ Applied</span>}</h3>
          <p>{job.company} — {job.location} — {job.type}</p>
          <p>{job.salary || ''}</p>
          <Link to={`/jobs/${job._id}`}>View Details</Link>
        </div>
      ))}
      {/* Pagination: sirf tab dikhao jab 1 se ziyada pages hon */}
      {!loading && !error && totalPages > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={n === currentPage ? 'page-active' : ''} onClick={() => setPage(n)}>{n}</button>
          ))}
          <button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>Next</button>
          <span>Page {currentPage} of {totalPages}</span>
        </div>
      )}
    </div>
  );
}

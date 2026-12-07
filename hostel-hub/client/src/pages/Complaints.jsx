import { useState } from 'react';
import api, { errMsg } from '../api';
import { useAuth } from '../AuthContext';
import { useData } from '../live';
import { useToast } from '../components/Toast';
import { Badge, Empty, Hero, fmtDate } from '../components/ui';
import { PHOTOS } from '../config';

const CATS = ['Electrical', 'Plumbing', 'Internet', 'Furniture', 'Cleaning', 'Other'];

export default function Complaints() {
  const { user } = useAuth();
  const toast = useToast();
  const isStaff = user.role !== 'student';
  const { data, reload } = useData('/complaints', ['complaints']);

  // CONTROLLED FORM: the inputs show what is stored in this state
  const [form, setForm] = useState({ title: '', category: 'Electrical', desc: '' });
  const [filter, setFilter] = useState('all');          // useState for the status filter

  // ONE onChange handler for all inputs. `e` is a SYNTHETIC EVENT:
  // React's wrapper around the browser event (class SyntheticBaseEvent). Same API everywhere.
  const handleChange = (e) => {
    console.log('Synthetic event ->', e.constructor.name, '| type:', e.type, '| field:', e.target.name, '| real event:', e.nativeEvent);  // open console (F12) to see it
    setForm({ ...form, [e.target.name]: e.target.value });   // e.target.name = which field, e.target.value = typed text
  };

  const submit = async (e) => {
    e.preventDefault();                                // stop the browser from reloading the page
    try { await api.post('/complaints', form); toast('Complaint submitted'); setForm({ title: '', category: 'Electrical', desc: '' }); reload(); }
    catch (err) { toast(errMsg(err), 'err'); }
  };
  const shown = (data || []).filter((c) => filter === 'all' || c.status === filter);
  const setStatus = (id, status) => api.patch(`/complaints/${id}`, { status }).then(() => toast('Status updated')).catch((e) => toast(errMsg(e), 'err'));

  return (
    <>
      <Hero image={PHOTOS.library} title={isStaff ? 'Complaint control room' : 'Complaint centre'}
        sub={isStaff ? 'Pick up issues, update progress and close them.' : 'Report a problem and follow it until it is fixed.'} />

      {!isStaff && (
        <div className="card">
          <h3>Raise a complaint</h3>
          <form onSubmit={submit}>
            <div className="row">
              <div className="field"><label>Title</label><input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Ceiling fan not working" /></div>
              <div className="field"><label>Category</label><select name="category" value={form.category} onChange={handleChange}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
            </div>
            <div className="field"><label>Details</label><textarea name="desc" value={form.desc} onChange={handleChange} maxLength={300} required placeholder="What is wrong, where, and how urgent is it?" />
              <div className="li-meta">{form.desc.length} / 300 characters</div></div>
            <button className="btn primary">Submit complaint</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3>{isStaff ? 'All complaints' : 'Your complaints'}</h3>
        <div className="seg wrap">{['all', 'pending', 'in-progress', 'resolved'].map((f) => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>
        {!data ? <Empty>Loading…</Empty> : !shown.length ? <Empty>No complaints here.</Empty> : shown.map((c) => (
          <div className="list-item" key={c._id}>
            <div className="li-main">
              <div className="li-title">{c.title} <span className="chip">{c.category}</span></div>
              <div className="li-desc">{c.desc}</div>
              <div className="li-meta">{isStaff && `${c.student?.name} · ${c.student?.rollNo}${c.student?.room ? ` · Room ${c.student.room.number}` : ''} · `}{fmtDate(c.createdAt)}</div>
            </div>
            <div className="li-side">
              <Badge status={c.status} />
              {isStaff && (
                <select value={c.status} onChange={(e) => setStatus(c._id, e.target.value)}>
                  <option value="pending">pending</option><option value="in-progress">in-progress</option><option value="resolved">resolved</option>
                </select>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

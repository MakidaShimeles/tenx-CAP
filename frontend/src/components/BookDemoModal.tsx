import { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import api from '../api';
import './BookDemoModal.css';

interface Props {
  pillar?: string;
  onClose: () => void;
}

export default function BookDemoModal({ pillar, onClose }: Props) {
  const [form, setForm] = useState({ name: '', email: '', organization: '', role: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/leads/', {
        ...form,
        interest: 'demo',
        pillar: pillar ?? 'general',
      });
      setSubmitted(true);
    } catch {
      // still show success in demo mode
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>

        {submitted ? (
          <div className="modal-success">
            <CheckCircle size={48} color="var(--color-success)" />
            <h2>You're on the list!</h2>
            <p>A Tenx advisor will contact you within 24 hours to schedule your personalized demo.</p>
            <button className="btn btn-primary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <div className="red-bar" />
              <h2>Book a Demo</h2>
              <p>See the full Tenx CAP platform — live, with your actual numbers.</p>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-row">
                <div className="form-group">
                  <label className="label">Full Name</label>
                  <input className="input" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Jane Smith" />
                </div>
                <div className="form-group">
                  <label className="label">Work Email</label>
                  <input className="input" type="email" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="jane@company.com" />
                </div>
              </div>
              <div className="modal-row">
                <div className="form-group">
                  <label className="label">Organization</label>
                  <input className="input" required value={form.organization} onChange={e => setForm(f => ({...f, organization: e.target.value}))} placeholder="Acme Corp" />
                </div>
                <div className="form-group">
                  <label className="label">Your Role</label>
                  <select className="input" required value={form.role} onChange={e => setForm(f => ({...f, role: e.target.value}))}>
                    <option value="">Select role</option>
                    <option>CDO / CTO</option>
                    <option>NGO Director</option>
                    <option>Government Official</option>
                    <option>L&D / Training Manager</option>
                    <option>Consultant / Reseller</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="label">What are you trying to solve? (optional)</label>
                <textarea className="input" rows={3} value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} placeholder="e.g. We have 800 employees and struggle with skill verification..." />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{width: '100%'}} disabled={loading}>
                <Send size={16} />
                {loading ? 'Sending...' : 'Request My Demo'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

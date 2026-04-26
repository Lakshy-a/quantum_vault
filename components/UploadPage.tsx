'use client';
import { useState } from 'react';
import { BranchConfig } from '@/lib/types';
import { HoverButton, Hv } from './Hover';

interface UploadPageProps { onToast: (msg: string) => void; branches: BranchConfig[]; }

export function UploadPage({ onToast, branches }: UploadPageProps) {
  const [type, setType] = useState('Quantum Paper');
  const [branch, setBranch] = useState(branches[0]?.label || 'Computer Science');
  const [semester, setSemester] = useState('Semester 1');
  const [year, setYear] = useState('2024');
  const [subject, setSubject] = useState('');
  const [code, setCode] = useState('');

  const s: React.CSSProperties = { background: 'var(--bg2)', border: '1px solid var(--bd2)', borderRadius: '6px', padding: '10px 14px', fontFamily: "'Figtree', sans-serif", fontSize: '13px', color: 'var(--ink)', outline: 'none', width: '100%', cursor: 'pointer' };
  const inp: React.CSSProperties = { ...s, cursor: 'text' };
  const lbl: React.CSSProperties = { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--ink2)', letterSpacing: '1px', display: 'block', marginBottom: '.5rem' };

  return (
    <div className="page-fade">
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: 'clamp(2rem,4vw,3rem) clamp(1rem,3vw,2rem)' }}>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--accent)', letterSpacing: '2px', marginBottom: '.5rem' }}>CONTRIBUTE</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px,4vw,32px)', marginBottom: '.5rem' }}>Upload a Paper or Note</h1>
        <p style={{ fontSize: '14px', color: 'var(--ink2)', marginBottom: '2rem' }}>Help the next batch. Share what you have — quantum papers, handwritten notes, or slides.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-row-responsive" style={{ display: 'grid', gap: '1rem' }}>
            <div><label style={lbl}>TYPE</label><select value={type} onChange={e => setType(e.target.value)} style={s}><option>Quantum Paper</option><option>Handwritten Notes</option><option>Typed PDF</option><option>Slides / PPT</option></select></div>
            <div><label style={lbl}>BRANCH</label><select value={branch} onChange={e => setBranch(e.target.value)} style={s}>{branches.map(b => <option key={b.code}>{b.label}</option>)}</select></div>
          </div>
          <div className="form-row-responsive" style={{ display: 'grid', gap: '1rem' }}>
            <div><label style={lbl}>SEMESTER</label><select value={semester} onChange={e => setSemester(e.target.value)} style={s}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>Semester {n}</option>)}</select></div>
            <div><label style={lbl}>YEAR</label><select value={year} onChange={e => setYear(e.target.value)} style={s}>{['2024','2023','2022','2021','2020'].map(y => <option key={y}>{y}</option>)}</select></div>
          </div>
          <div><label style={lbl}>SUBJECT NAME</label><input value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g. Theory of Computation" style={inp} onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent)')} onBlur={e => (e.currentTarget.style.borderColor = 'var(--bd2)')} /></div>
          <div><label style={lbl}>SUBJECT CODE</label><input value={code} onChange={e => setCode(e.target.value)} placeholder="e.g. KCS-401" style={inp} onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent)')} onBlur={e => (e.currentTarget.style.borderColor = 'var(--bd2)')} /></div>
          <div><label style={lbl}>FILE</label>
            <Hv base={{ background: 'var(--bg2)', border: '2px dashed var(--bd2)', borderRadius: '12px', padding: 'clamp(1.5rem,4vw,3rem) 2rem', textAlign: 'center' as const, cursor: 'pointer' }} hover={{ borderColor: 'var(--accent)', background: 'rgba(200,169,110,.04)' }} onClick={() => onToast('File picker coming soon!')}>
              <div style={{ fontSize: '36px', marginBottom: '.75rem' }}>📁</div>
              <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '.25rem' }}>Drop your PDF here, or click to browse</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--ink3)' }}>PDF, PPTX — max 50 MB</div>
            </Hv>
          </div>
          <HoverButton variant="primary" onClick={() => onToast('Submitted! Under review.')} style={{ width: '100%', padding: '13px' }}>Submit for Review →</HoverButton>
          <p style={{ fontSize: '12px', color: 'var(--ink3)', textAlign: 'center', fontFamily: "'JetBrains Mono', monospace" }}>All uploads are reviewed before going live.</p>
        </div>
      </div>
      <style>{`.form-row-responsive{grid-template-columns:1fr 1fr}@media(max-width:480px){.form-row-responsive{grid-template-columns:1fr}}`}</style>
    </div>
  );
}

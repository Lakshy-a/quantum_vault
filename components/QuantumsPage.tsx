'use client';
import { useState } from 'react';
import { Page, PaperConfig, BranchConfig } from '@/lib/types';
import { HoverButton, HoverChip, HoverQCard } from './Hover';

interface QuantumsPageProps { onNav: (page: Page) => void; onToast: (msg: string) => void; papers: PaperConfig[]; branches: BranchConfig[]; }

export function QuantumsPage({ onNav, onToast, papers, branches }: QuantumsPageProps) {
  const [activeBranch, setActiveBranch] = useState(0);
  const [activeSem, setActiveSem] = useState(-1);
  const [activeYear, setActiveYear] = useState('All Years');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const years = ['All Years', '2024', '2023', '2022', '2021'];
  const sidebarBranches = [{ label: 'All Branches', count: papers.length.toString() }, ...branches.map(b => ({ label: b.label, count: papers.filter(p => p.branch === b.code).length.toString() }))];
  const sidebarSems = [1,2,3,4,5,6,7,8].map(n => ({ label: `Semester ${n}`, count: papers.filter(p => p.semester === n).length.toString() }));
  const filtered = papers.filter(p => (!search || p.title.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase())) && (activeYear === 'All Years' || p.year === activeYear) && (activeBranch === 0 || p.branch === branches[activeBranch-1]?.code) && (activeSem === -1 || p.semester === activeSem+1));

  return (
    <div className="page-fade">
      <div style={{ borderBottom: '1px solid var(--bd)' }}>
        <div style={{ padding: '2.5rem clamp(1rem,3vw,2rem) 0', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px,4vw,32px)' }}>Quantum Papers</h1>
              <p style={{ fontSize: '13px', color: 'var(--ink2)', marginTop: '.25rem' }}>{papers.length.toLocaleString()}+ previous year papers across all AKTU branches</p>
            </div>
            <HoverButton variant="primary" onClick={() => onNav('upload')} style={{ fontSize: '12px', padding: '7px 16px' }}>Upload a paper</HoverButton>
          </div>
        </div>
      </div>
      <div className="quantum-layout" style={{ display: 'grid', maxWidth: '1100px', margin: '0 auto', minHeight: '80vh' }}>
        <div className="quantum-sidebar" style={{ borderRight: '1px solid var(--bd)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: 'var(--ink3)', letterSpacing: '1.5px', marginBottom: '.6rem' }}>BRANCH</div>
            {sidebarBranches.map((b, i) => <SidebarItem key={i} label={b.label} count={b.count} active={activeBranch === i} onClick={() => setActiveBranch(i)} />)}
          </div>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: 'var(--ink3)', letterSpacing: '1.5px', marginBottom: '.6rem' }}>SEMESTER</div>
            {sidebarSems.map((s, i) => <SidebarItem key={i} label={s.label} count={s.count} active={activeSem === i} onClick={() => setActiveSem(activeSem === i ? -1 : i)} />)}
          </div>
        </div>
        <div style={{ padding: 'clamp(1rem,2vw,1.5rem)' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '180px', display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg3)', border: '1px solid var(--bd)', borderRadius: '6px', padding: '0 12px' }}>
              <span style={{ color: 'var(--ink3)', fontSize: '14px' }}>⌕</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by subject, code, or keyword…" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: "'Figtree', sans-serif", fontSize: '13px', color: 'var(--ink)', padding: '10px 0' }} />
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {years.map(y => <HoverChip key={y} label={y} active={activeYear === y} onClick={() => setActiveYear(y)} />)}
            </div>
          </div>
          <div className="q-card-grid" style={{ display: 'grid', gap: '1px', background: 'var(--bd)', border: '1px solid var(--bd)', borderRadius: '12px', overflow: 'hidden' }}>
            {filtered.map((p, i) => (
              <HoverQCard key={i} onClick={() => onToast('Opening paper…')}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: 'var(--ink3)', letterSpacing: '1px' }}>{p.tag}</div>
                <div style={{ fontSize: '13px', fontWeight: 500, lineHeight: 1.4, flex: 1 }}>{p.title}</div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center', paddingTop: '.5rem', borderTop: '1px solid var(--bd)', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', padding: '3px 8px', borderRadius: '3px', background: p.color, color: p.textColor }}>{p.code}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', padding: '3px 8px', borderRadius: '3px', background: 'var(--bg4)', color: 'var(--ink3)' }}>{p.year}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: 'var(--ink3)', marginLeft: 'auto' }}>{p.size}</span>
                </div>
              </HoverQCard>
            ))}
            {filtered.length === 0 && <div style={{ background: 'var(--bg2)', padding: '3rem 2rem', textAlign: 'center', color: 'var(--ink3)', fontFamily: "'JetBrains Mono', monospace", fontSize: '13px' }}>No papers match your filters.</div>}
          </div>
          <div style={{ display: 'flex', gap: '4px', marginTop: '1.5rem' }}>
            {[1,2,3].map(p => <PageBtn key={p} n={p} active={currentPage === p} onClick={() => setCurrentPage(p)} />)}
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--ink3)', padding: '0 4px' }}>…</span>
            <PageBtn n={18} active={false} onClick={() => {}} />
          </div>
        </div>
      </div>
      <style>{`.quantum-layout{grid-template-columns:220px 1fr}.q-card-grid{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}@media(max-width:768px){.quantum-layout{grid-template-columns:1fr}.quantum-sidebar{display:none!important}.q-card-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}}`}</style>
    </div>
  );
}

function SidebarItem({ label, count, active, onClick }: { label: string; count: string; active: boolean; onClick: () => void }) {
  const [h, setH] = useState(false);
  return <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ display: 'flex', justifyContent: 'space-between', padding: '.45rem .75rem', borderRadius: '6px', fontSize: '13px', color: active ? 'var(--accent)' : h ? 'var(--ink)' : 'var(--ink2)', cursor: 'pointer', background: active ? 'var(--bg3)' : h ? 'var(--bg3)' : 'transparent', marginBottom: '2px', transition: 'all .2s' }}>{label} <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: 'var(--ink3)' }}>{count}</span></div>;
}

function PageBtn({ n, active, onClick }: { n: number; active: boolean; onClick: () => void }) {
  const [h, setH] = useState(false);
  return <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', padding: '6px 11px', border: '1px solid', borderColor: active ? 'var(--accent)' : h ? 'var(--ink2)' : 'var(--bd)', borderRadius: '6px', background: active ? 'var(--accent)' : h ? 'var(--bg3)' : 'transparent', color: active ? 'var(--bg)' : h ? 'var(--ink)' : 'var(--ink2)', cursor: 'pointer', transition: 'all .2s' }}>{n}</button>;
}

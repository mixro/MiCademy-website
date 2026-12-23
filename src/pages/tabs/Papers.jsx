import { CircleCheck, Download, FileText } from 'lucide-react';
import { paperUrl } from '../../lib/content';
import { savePapers, useOffline } from '../../lib/offline';
import { Chevron, Empty } from '../../components/ui';

function OfflineStatus() {
  const { ready, papers, saving, failed } = useOffline();
  if (!ready || !papers?.total) return null;
  const { saved, total } = papers;
  if (saved === total) return <p className="offline-status"><CircleCheck size={16} aria-hidden="true" />All past papers are saved for offline use.</p>;
  if (saving) return <p className="offline-status" role="status">Saving past papers for offline use: {saved} of {total}</p>;
  return (
    <p className="offline-status">
      <span>{failed ? 'Saving stopped. Check your connection.' : `${saved} of ${total} past papers saved for offline use.`}</span>
      <button className="btn small" onClick={savePapers}><Download size={16} aria-hidden="true" />{failed ? 'Try again' : 'Save all'}</button>
    </p>
  );
}

export default function Papers({ m }) {
  if (!m.papers?.length) return <Empty title="No past papers yet">Put PDFs in public/papers/{m.id}/ and list them in modules.json.</Empty>;
  return (
    <>
      <OfflineStatus />
      <div className="group">
        {m.papers.map((p) => (
          <a key={p.file} className="row" href={paperUrl(m, p)} target="_blank" rel="noopener noreferrer">
            <span className="row-ico"><FileText size={18} /></span>
            <span className="grow"><b style={{ fontWeight: 500 }}>{p.title}</b><div className="sub">{p.year}</div></span>
            <Chevron />
          </a>
        ))}
      </div>
    </>
  );
}

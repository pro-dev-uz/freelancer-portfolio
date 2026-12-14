import { ArrowDown } from 'lucide-react';
import { useLang } from '../lib/useLang';

// The page turn between two chapters.
//
// A tall wrapper pins a full-viewport stage. Underneath lies the next
// chapter's opening page; on top a leaf in the previous chapter's colours.
// Scroll position drives the leaf (CSS scroll timeline): on wide screens it
// turns around the centre spine and lands on the left page, showing the
// chapter number on its back; on phones it lifts from the top like a pad.
// Without scroll-timeline support, or with reduced motion, the stage is a
// plain chapter opener.
export default function Turn({ id, n, from, to }) {
  const { b } = useLang();
  const { title, intro } = b.chapters[id];
  const num = String(n).padStart(2, '0');

  return (
    <section className="turn" aria-labelledby={`${id}-title`}>
      <span className="turn-anchor" id={id} />
      <div className="turn-stage">
        <div className="pg pg-left" data-world={from} aria-hidden="true" />
        <div className="pg pg-right" data-world={to}>
          <p className="pg-num pg-num-inline">{num}</p>
          <h2 className="pg-title" id={`${id}-title`}>{title}</h2>
          <p className="pg-intro">{intro}</p>
        </div>
        <div className="leaf" aria-hidden="true">
          <div className="pg leaf-front" data-world={from}>
            <span className="leaf-hint">{b.turn} <ArrowDown size={18} /></span>
          </div>
          <div className="pg leaf-back" data-world={to}>
            <span className="pg-num">{num}</span>
            <span className="pg-chapter">{b.chapter}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

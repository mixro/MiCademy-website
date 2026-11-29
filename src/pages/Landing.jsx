import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ChartColumn, Layers, ListChecks, MonitorSmartphone, Moon, Printer, Search, Sigma, Timer,
} from 'lucide-react';
import { getQuiz, getFlashcards, modules } from '../lib/content';
import { Glyph } from '../components/ui';

const BASE = import.meta.env.BASE_URL;
const img = (name) => `${BASE}images/${name}`;

const credits = modules.reduce((a, m) => a + m.credits, 0);
const chapters = modules.reduce((a, m) => a + m.chapters.length, 0);
const questions = modules.reduce((a, m) => a + (getQuiz(m)?.questions.length || 0), 0);
const cards = modules.reduce((a, m) => a + getFlashcards(m).length, 0);

const FEATURES = [
  {
    icon: BookOpen, color: '#ff9500', kicker: 'Notes',
    title: 'Notes that read like a good textbook.',
    text: 'Every chapter is laid out for focus, with real equations, clean tables and worked examples. Mark a chapter done and watch the module fill up.',
    shot: 'shot-notes.jpg', alt: 'A chapter on DC motor drives with equations and a braking table',
  },
  {
    icon: ListChecks, color: '#0071e3', kicker: 'Quizzes',
    title: 'Quizzes that teach, not just test.',
    text: 'Practice mode tells you straight away if you are right, and why. Exam mode shuffles the questions and puts you against the clock.',
    shot: 'shot-quiz.jpg', alt: 'A quiz question answered correctly, with its explanation',
  },
  {
    icon: Layers, color: '#af52de', kicker: 'Flashcards',
    title: 'Flip. Recall. Repeat.',
    text: 'Key definitions and formulas on cards you can shuffle and flip with a tap or the keyboard. Ideal for the bus ride before an exam.',
    shot: 'shot-flash.jpg', alt: 'A flashcard showing an answer on a navy card',
  },
  {
    icon: ChartColumn, color: '#34c759', kicker: 'Progress',
    title: 'Know exactly where you stand.',
    text: 'Chapters done, best scores and the topics you keep missing, for every module on one page. Revise what matters, skip what you know.',
    shot: 'shot-progress.jpg', alt: 'The progress page with module bars and topics to revise',
  },
];

const EXTRAS = [
  [Sigma, '#5e5ce6', 'Beautiful maths', 'Equations render like a printed book.'],
  [Timer, '#ff9500', 'Timed exams', 'Rehearse under real exam pressure.'],
  [Search, '#0071e3', 'Search everything', 'Find any topic across all modules.'],
  [Moon, '#1d1d1f', 'Light and dark', 'Easy on the eyes at 2 AM.'],
  [Printer, '#ff375f', 'Print formula sheets', 'One clean page per module.'],
  [MonitorSmartphone, '#34c759', 'Any device', 'Laptop, tablet or phone.'],
];

// An inverted (∩-shaped) arc across the hero: the top slice of a true circle (never stretched into an oval),
// running past both screen edges, with a glowing dot that glides along it from left to right without pausing.
function HeroArc() {
  const box = useRef(null);
  const path = useRef(null);
  const dot = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    let geo = null;
    const layout = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      // Shallow on phones, fuller on wide screens.
      const k = Math.min(1, Math.max(0, (W - 480) / 600));
      const h = Math.min(H, W * (0.2 + 0.22 * k)); // height of the visible slice
      const c = (W / 2) * (1.12 - 0.06 * k); // half-width, a little past each edge
      const R = (c * c + h * h) / (2 * h);
      geo = { W, R, phi0: Math.asin(c / R) };
      el.querySelector('svg').setAttribute('viewBox', `0 0 ${W} ${H}`);
      path.current.setAttribute('d', `M${W / 2 - c} ${h} A${R} ${R} 0 0 1 ${W / 2 + c} ${h}`);
    };
    const place = (u) => {
      if (!geo) return;
      const phi = geo.phi0 * (2 * u - 1);
      dot.current.style.transform = `translate(${geo.W / 2 + geo.R * Math.sin(phi)}px, ${geo.R * (1 - Math.cos(phi))}px)`;
      dot.current.style.opacity = '1';
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      place(0.5);
      const keep = new ResizeObserver(() => place(0.5));
      keep.observe(el);
      return () => { ro.disconnect(); keep.disconnect(); };
    }
    const DURATION = 35000;
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      place(((now - start) % DURATION) / DURATION); // constant speed, straight into the next pass
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return (
    <div className="l-arc" ref={box} aria-hidden="true">
      <svg>
        <defs>
          <linearGradient id="arc-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8fb0ff" stopOpacity="0" />
            <stop offset=".22" stopColor="#8fb0ff" stopOpacity=".55" />
            <stop offset=".5" stopColor="#ffffff" stopOpacity=".75" />
            <stop offset=".78" stopColor="#8fb0ff" stopOpacity=".55" />
            <stop offset="1" stopColor="#8fb0ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path ref={path} fill="none" stroke="url(#arc-stroke)" strokeWidth="1.5" />
      </svg>
      <span className="l-arc-dot" ref={dot} />
    </div>
  );
}

function Browser({ src, alt }) {
  return (
    <div className="browser">
      <div className="browser-bar"><i /><i /><i /><span>micademy.micepdev.com</span></div>
      <img src={img(src)} alt={alt} loading="lazy" />
    </div>
  );
}

export default function Landing() {
  return (
    <div className="landing">
      <section className="l-hero">
        <HeroArc />
        <div className="l-hero-inner">
          <img className="l-icon" src={`${BASE}icon.svg`} alt="MiCademy app icon" width="112" height="112" />
          <h1 className="l-title">Your semester.<br />Beautifully organised.</h1>
          <p className="l-lead">Notes, quizzes, flashcards and formula sheets for every Electrical Engineering module, all in one place.</p>
          <div className="l-ctas">
            <Link className="btn large" to="/modules">Start studying<ArrowRight size={18} /></Link>
          </div>
          <div className="l-devices">
            <Browser src="hero-desktop.jpg" alt="MiCademy showing a chapter on DC motor drives" />
            <div className="phone">
              <img src={img('hero-phone.jpg')} alt="MiCademy modules list on a phone in dark mode" />
            </div>
          </div>
        </div>
      </section>

      <section className="l-stats">
        <div className="wrap l-stats-row">
          <div><b>{modules.length}</b><span>modules</span></div>
          <div><b>{credits}</b><span>credits</span></div>
          <div><b>{chapters}</b><span>chapters</span></div>
          <div><b>{questions}</b><span>quiz questions</span></div>
          <div><b>{cards}</b><span>flashcards</span></div>
        </div>
      </section>

      <div id="features">
        {FEATURES.map((f, i) => (
          <section key={f.kicker} className={`l-feature ${i % 2 ? 'flip' : ''}`}>
            <div className="wrap l-feature-grid">
              <div className="l-copy">
                <span className="feat-ico lg" style={{ '--c': f.color }}><f.icon size={26} /></span>
                <p className="l-kicker" style={{ color: f.color }}>{f.kicker}</p>
                <h2 className="l-h2">{f.title}</h2>
                <p className="l-text">{f.text}</p>
              </div>
              <Browser src={f.shot} alt={f.alt} />
            </div>
          </section>
        ))}
      </div>

      <section className="l-extras">
        <div className="wrap">
          <h2 className="l-h2 center">Thoughtful details, everywhere.</h2>
          <div className="l-extra-grid">
            {EXTRAS.map(([Icon, c, t, d]) => (
              <div className="l-extra" key={t}>
                <span className="feat-ico" style={{ '--c': c }}><Icon size={22} /></span>
                <b>{t}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="l-modules">
        <div className="wrap">
          <h2 className="l-h2 center">Five modules. One semester.</h2>
          <p className="l-text center">From real-time scheduling to power converters, each module has its own notes, quiz, flashcards and formula sheet.</p>
          <div className="l-mod-row">
            {modules.map((m) => (
              <Link key={m.id} className="l-mod" to={`/m/${m.id}`}>
                <Glyph m={m} size={64} />
                <b>{m.title}</b>
                <span>{m.code} · {m.credits} credits</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="l-final">
        <div className="wrap center">
          <img className="l-icon sm" src={`${BASE}icon.svg`} alt="" width="88" height="88" />
          <h2 className="l-h2">Start studying smarter.</h2>
          <p className="l-text">Free, fast and ready on any device.</p>
          <Link className="btn large" to="/modules">Open MiCademy<ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}

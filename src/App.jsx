import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';

import SplitText from './reactbits/SplitText.jsx';
import BlurText from './reactbits/BlurText.jsx';
import RotatingText from './reactbits/RotatingText.jsx';
import CountUp from './reactbits/CountUp.jsx';
import DotGrid from './reactbits/DotGrid.jsx';
import { ScrollVelocity } from './reactbits/ScrollVelocity.jsx';
import TiltedCard from './reactbits/TiltedCard.jsx';
import SpotlightCard from './reactbits/SpotlightCard.jsx';
import Magnet from './reactbits/Magnet.jsx';
import ClickSpark from './reactbits/ClickSpark.jsx';

import { band, clients, cv, email, github, heroShots, kit, pages, path, products, stats } from './content.js';

const EASE = [0.2, 0, 0, 1];
const SPRING = { type: 'spring', stiffness: 380, damping: 30 };
const SECTIONS = [
  ['work', 'Products'],
  ['pages', 'Landing pages'],
  ['client', 'Client work'],
  ['path', 'Experience'],
];

// Paper surface shared by every SpotlightCard on the light ground.
const PAPER = {
  '--spotlight-card-surface': 'rgba(247, 250, 255, 0.78)',
  '--spotlight-card-border': 'rgba(255, 255, 255, 0.9)',
  '--spotlight-card-shadow': 'var(--shadow)',
};

function Reveal({ children, delay = 0, className, as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

function Tags({ items }) {
  return (
    <span className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </span>
  );
}

function Header() {
  const { scrollY } = useScroll();
  const [away, setAway] = useState(false);
  const [here, setHere] = useState(null);
  const [hover, setHover] = useState(null);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setAway(y > 400 && y > prev);
  });

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  const marked = hover ?? here;

  return (
    <motion.header
      className="top"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: away ? -90 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="top-pill">
        <a className="top-name" href="#top">
          <b>L</b>Linh Nguyen
        </a>
        <nav className="top-nav" aria-label="Sections" onPointerLeave={() => setHover(null)}>
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={here === id ? 'here' : undefined} onPointerEnter={() => setHover(id)}>
              {marked === id && <motion.span layoutId="nav-ink" className="nav-ink" transition={SPRING} />}
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <Magnet padding={30} magnetStrength={3}>
          <a className="btn btn-navy btn-s" href="#contact">
            Contact
          </a>
        </Magnet>
      </div>
    </motion.header>
  );
}

function Hero() {
  const stack = useRef(null);

  // The screenshot layers shift by depth with the pointer.
  useEffect(() => {
    const el = stack.current;
    if (!el || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const move = (e) => {
      el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-dots" aria-hidden="true">
        <DotGrid dotSize={3} gap={28} baseColor="#b3c8ee" activeColor="#4a7be4" proximity={170} swell={1.4} glow={0.2} />
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="badge" initial={{ opacity: 0, y: 10, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ ...SPRING, delay: 0.1 }}>
            <i />
            Full-stack developer in Da Nang
          </motion.p>

          <h1 className="hero-title" aria-label="I build the backend, then ship the product.">
            <SplitText tag="span" className="split" text="I build the" textAlign="left" trigger="load" delay={28} duration={0.9} />
            <SplitText tag="span" className="split" text="backend, then" textAlign="left" trigger="load" delay={28} duration={0.9} />
            <span className="hero-last">
              <SplitText tag="span" className="split" text="ship the" textAlign="left" trigger="load" delay={28} duration={0.9} />
              <RotatingText
                texts={['product.', 'landing page.', 'admin console.', 'checkout.']}
                highlight
                highlightColor="#0d1b4c"
                effect="slide"
                staggerDuration={0.02}
                rotationInterval={2600}
                mainClassName="rot"
              />
            </span>
          </h1>

          <BlurText
            className="hero-lead"
            text="I'm Linh. During the week I work on NestJS microservices at Savvycom. On my own time I design, build and run two small products, from the database to the checkout page."
            delay={28}
            direction="bottom"
            distance={14}
            trigger="load"
          />

          <motion.div className="hero-cta" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}>
            <Magnet padding={40} magnetStrength={3}>
              <a className="btn btn-navy" href="#work">
                See the work <span aria-hidden="true">↓</span>
              </a>
            </Magnet>
            <Magnet padding={40} magnetStrength={3}>
              <a className="btn btn-ghost" href={cv} download>
                Download CV
              </a>
            </Magnet>
          </motion.div>

          <motion.ul className="stats" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 1.05 }}>
            {stats.map((s) => (
              <li key={s.label}>
                <b>
                  <CountUp to={s.to} duration={1.4} delay={0.2} />
                </b>
                <span>{s.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="stack" ref={stack} aria-hidden="true">
          {heroShots.map((src, i) => (
            <div key={src} className={`stack-item s${i + 1}`} style={{ '--d': [14, 26, 40][i] }}>
              <motion.div
                className="stack-card"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 + i * 0.15 }}
              >
                <img src={src} width="1440" height="820" alt="" />
              </motion.div>
            </div>
          ))}
          {['NestJS', 'Next.js', 'PostgreSQL'].map((label, i) => (
            <motion.span
              key={label}
              className={`chip chip-${'abc'[i]}`}
              style={{ '--d': [60, 52, 70][i] }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...SPRING, delay: 0.9 + i * 0.1 }}
            >
              {label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ title, sub }) {
  return (
    <header className="section-head">
      <SplitText tag="h2" text={title} textAlign="left" splitType="words, chars" delay={22} duration={0.9} rootMargin="-60px" />
      {sub && <BlurText className="section-sub" text={sub} delay={24} direction="bottom" distance={12} />}
    </header>
  );
}

function Product({ item }) {
  const [at, setAt] = useState(0);
  const screen = item.screens[at];

  return (
    <Reveal as="article" className={`case${item.dark ? ' case-dark' : ''}`}>
      <div className="case-text">
        <p className={`status${item.warn ? ' status-warn' : ''}`}>
          <i />
          {item.status}
        </p>
        <h3>{item.name}</h3>
        <p className="case-desc">{item.desc}</p>
        <dl className="specs">
          <div>
            <dt>What I built</dt>
            <dd>{item.built}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>
              <Tags items={item.stack} />
            </dd>
          </div>
        </dl>
        <Magnet padding={40} magnetStrength={3}>
          <a className="btn btn-navy" href={item.href} target="_blank" rel="noopener">
            {item.link} <span aria-hidden="true">↗</span>
          </a>
        </Magnet>
      </div>

      <div className="lift">
        <div className="shot">
          <div className="shot-tilt">
            <TiltedCard
              containerWidth="100%"
              containerHeight="100%"
              imageWidth="100%"
              imageHeight="100%"
              rotateAmplitude={7}
              scaleOnHover={1.02}
              radius={16}
              glare={0.6}
              shadow={0.45}
              showTooltip={false}
              flipOnClick={false}
              gyroscope={false}
              intro={false}
            >
              {item.screens.map((s, i) => (
                <motion.img
                  key={s.src}
                  className="shot-img"
                  src={s.src}
                  alt={i === at ? s.alt : ''}
                  width="1440"
                  height="820"
                  loading="lazy"
                  draggable={false}
                  initial={false}
                  animate={{ opacity: i === at ? 1 : 0, scale: i === at ? 1 : 1.06, filter: i === at ? 'blur(0px)' : 'blur(8px)' }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              ))}
            </TiltedCard>
          </div>
          <div className="shot-bar">
            <div className="tabs" role="tablist" aria-label={`${item.name} screens`}>
              {item.screens.map((s, i) => (
                <button key={s.tab} role="tab" aria-selected={i === at} onClick={() => setAt(i)}>
                  {i === at && <motion.span layoutId={`tab-${item.name}`} className="tab-pill" transition={SPRING} />}
                  <span>{s.tab}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={screen.url}
                className="shot-url"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {screen.url}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ClientRows() {
  const [open, setOpen] = useState(null);
  return (
    <Reveal>
      <SpotlightCard theme="light" spotlightColor="#4a7be4" spotlightSize={320} className="rows" style={PAPER}>
        {clients.map((c, i) => {
          const isOpen = open === i;
          return (
            <div key={c.name} className={`row${isOpen ? ' open' : ''}`}>
              <button className="row-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="row-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="row-name">{c.name}</span>
                <span className="row-what">{c.what}</span>
                <span className="row-tag">{c.tag}</span>
                <span className="row-plus" aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="row-body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <div>
                      <ul>
                        {c.did.map((d, n) => (
                          <motion.li key={d} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.08 + n * 0.05 }}>
                            {d}
                          </motion.li>
                        ))}
                      </ul>
                      <Tags items={c.stack} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </SpotlightCard>
    </Reveal>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the address is on screen to select */
    }
  };

  return (
    <section className="wrap" id="contact">
      <Reveal className="contact">
        <i className="contact-ring" aria-hidden="true" />
        <SplitText tag="h2" text="Have a backend to build, or a product to ship end to end?" textAlign="left" splitType="words" delay={45} duration={0.9} rootMargin="-60px" />
        <div className="contact-row">
          <Magnet padding={50} magnetStrength={4}>
            <a className="mail" href={`mailto:${email}`}>
              {email}
            </a>
          </Magnet>
          <button className="btn btn-line" type="button" onClick={copy}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={copied ? 'done' : 'copy'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
                {copied ? 'Copied' : 'Copy'}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        <p className="contact-links">
          <a className="go go-light" href={github} target="_blank" rel="noopener">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a className="go go-light" href={cv} download>
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </p>
      </Reveal>
    </section>
  );
}

export default function App() {
  return (
    <ClickSpark sparkColor="#4a7be4" sparkSize={10} sparkRadius={22} sparkCount={8} duration={420}>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <div className="bg" aria-hidden="true">
        <i className="blob blob-a" />
        <i className="blob blob-b" />
        <i className="blob blob-c" />
      </div>

      <Header />

      <main>
        <Hero />

        <div className="band" aria-hidden="true">
          <ScrollVelocity texts={band} velocity={45} numCopies={4} outlineAlternate skewWithVelocity={3} parallaxClassName="parallax band-row" scrollerClassName="scroller band-text" />
        </div>

        <section className="section wrap" id="work">
          <SectionHead title="My own products" sub="Both are live. I did the design, the code, the payments and the servers." />
          {products.map((p) => (
            <Product key={p.name} item={p} />
          ))}
        </section>

        <section className="section wrap" id="pages">
          <SectionHead title="Landing pages" sub="Smaller builds where the page is the whole job." />
          <div className="pair">
            {pages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.12} className={i ? 'mini-low' : undefined}>
                <SpotlightCard theme="light" spotlightColor="#4a7be4" spotlightSize={300} className="mini" style={PAPER}>
                  <a className="mini-shot" href={p.href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                    <img src={p.src} width="1440" height="820" loading="lazy" alt="" />
                  </a>
                  <div className="mini-body">
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <div className="mini-foot">
                      <Tags items={p.stack} />
                      <a className="go" href={p.href} target="_blank" rel="noopener">
                        {p.cta} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section wrap" id="client">
          <SectionHead title="Client work" sub="Built in teams at Savvycom and Enlab. Open a row for what I did." />
          <ClientRows />
        </section>

        <section className="section wrap" id="path">
          <SectionHead title="Experience" />
          <ol className="path">
            {path.map((p, i) => (
              <Reveal as="li" key={p.when} delay={i * 0.08}>
                <time>{p.when}</time>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="kit">
            {kit.map((k, i) => (
              <Reveal key={k.name} delay={i * 0.08}>
                <SpotlightCard theme="light" spotlightColor="#4a7be4" className="kit-card" style={PAPER}>
                  <h3>{k.name}</h3>
                  <p>{k.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        <Contact />
      </main>

      <footer className="foot wrap">
        <span>Nguyen Le Hoang Linh, Da Nang</span>
        <span>2026</span>
      </footer>
    </ClickSpark>
  );
}

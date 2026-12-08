// Portfolio interactions, written in plain JS. Several effects are small ports of ideas from
// React Bits (split text, rotating text, blur text, dot grid, scroll velocity, tilted card,
// spotlight card, magnet, click spark).

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* Split text: one span per character, staggered by CSS. */
$$('[data-split]').forEach((el) => {
    const base = Number(el.dataset.delay || 0);
    const text = el.textContent;
    el.textContent = '';
    [...text].forEach((c, i) => {
        const s = document.createElement('span');
        s.className = c === ' ' ? 'ch sp' : 'ch';
        s.style.setProperty('--i', base + i);
        s.textContent = c === ' ' ? ' ' : c;
        el.append(s);
    });
});

/* Blur text: one span per word, revealed when the block scrolls in. */
$$('[data-words]').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.style.setProperty('--i', i);
        s.textContent = w;
        el.append(s, ' ');
    });
});

/* Reveal on scroll. */
const seen = new IntersectionObserver(
    (entries) => {
        for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add('in');
            seen.unobserve(e.target);
        }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
);
$$('[data-reveal], [data-words]').forEach((el) => seen.observe(el));

/* Rotating word in the headline. */
const rot = document.getElementById('rot');
if (rot) {
    const inner = rot.querySelector('.rot-inner');
    const words = rot.dataset.rotate.split('|');
    let at = 0;
    const paint = (word) => {
        inner.textContent = '';
        [...word].forEach((c, i) => {
            const s = document.createElement('span');
            s.className = 'rc';
            s.style.setProperty('--i', i);
            s.textContent = c;
            inner.append(s);
        });
    };
    const fit = () => (rot.style.width = `${inner.scrollWidth + parseFloat(getComputedStyle(rot).paddingLeft) * 2}px`);
    paint(words[0]);
    document.fonts?.ready.then(fit);
    addEventListener('resize', fit);
    if (!calm) {
        setInterval(() => {
            rot.classList.add('out');
            setTimeout(() => {
                at = (at + 1) % words.length;
                rot.classList.remove('out');
                rot.classList.add('pre');
                paint(words[at]);
                fit();
                requestAnimationFrame(() => requestAnimationFrame(() => rot.classList.remove('pre')));
            }, 520);
        }, 2600);
    }
}

/* Count up the three numbers once. */
$$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (calm) return;
    el.textContent = '0';
    const t0 = performance.now() + 1100;
    const tick = (t) => {
        const p = Math.min(1, Math.max(0, (t - t0) / 900));
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
});

/* Header: hide on the way down, show on the way up; sliding highlight under links. */
const header = document.getElementById('top');
let lastY = scrollY;
let velocity = 0;
addEventListener(
    'scroll',
    () => {
        const y = scrollY;
        velocity = y - lastY;
        header.classList.toggle('away', y > 400 && velocity > 0);
        lastY = y;
    },
    { passive: true },
);

const nav = document.querySelector('.top-nav');
const ink = document.querySelector('.nav-ink');
const links = $$('.top-nav a');
const inkTo = (a) => {
    if (!a) return (ink.style.opacity = 0);
    ink.style.opacity = 1;
    ink.style.width = `${a.offsetWidth}px`;
    ink.style.transform = `translateX(${a.offsetLeft}px)`;
};
links.forEach((a) => a.addEventListener('pointerenter', () => inkTo(a)));
nav.addEventListener('pointerleave', () => inkTo(nav.querySelector('.here')));
const spy = new IntersectionObserver(
    (entries) => {
        for (const e of entries) {
            if (!e.isIntersecting) continue;
            links.forEach((a) => a.classList.toggle('here', a.getAttribute('href') === `#${e.target.id}`));
            if (!nav.matches(':hover')) inkTo(nav.querySelector('.here'));
        }
    },
    { rootMargin: '-40% 0px -55% 0px' },
);
links.forEach((a) => {
    const s = document.querySelector(a.getAttribute('href'));
    if (s) spy.observe(s);
});

/* Dot grid behind the hero: dots swell and turn blue near the pointer. */
const canvas = document.getElementById('dots');
if (canvas && !calm) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    const GAP = 30;
    const REACH = 170;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    const target = { x: -999, y: -999 };
    const pos = { x: -999, y: -999 };

    const size = () => {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = hero.offsetWidth;
        h = hero.offsetHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
    };
    const draw = () => {
        ctx.clearRect(0, 0, w, h);
        for (let y = GAP / 2; y < h; y += GAP) {
            for (let x = GAP / 2; x < w; x += GAP) {
                const d = Math.hypot(x - pos.x, y - pos.y);
                const k = d < REACH ? 1 - d / REACH : 0;
                ctx.beginPath();
                ctx.arc(x, y, 1.3 + k * 3.6, 0, 6.2832);
                ctx.fillStyle = k > 0 ? `rgba(74,123,228,${0.2 + k * 0.6})` : 'rgba(13,27,76,0.13)';
                ctx.fill();
            }
        }
    };
    const loop = () => {
        pos.x += (target.x - pos.x) * 0.14;
        pos.y += (target.y - pos.y) * 0.14;
        draw();
        raf = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.4 && visible ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };
    hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        target.x = e.clientX - r.left;
        target.y = e.clientY - r.top;
        if (pos.x < -900) { pos.x = target.x; pos.y = target.y; }
        wake();
    });
    hero.addEventListener('pointerleave', () => { target.x = -999; target.y = -999; wake(); });
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
    addEventListener('resize', size);
    size();
}

/* Screenshot stack: layers shift by depth with the pointer. */
const stack = document.getElementById('stack');
if (stack) {
    $$('[data-depth]', stack).forEach((el) => el.style.setProperty('--d', el.dataset.depth));
    if (fine && !calm) {
        const hero = document.getElementById('hero');
        hero.addEventListener('pointermove', (e) => {
            stack.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
            stack.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
        });
        hero.addEventListener('pointerleave', () => {
            stack.style.setProperty('--px', 0);
            stack.style.setProperty('--py', 0);
        });
    }
}

/* Scroll velocity marquee: steady drift, faster and reversible with the scroll. */
const rows = $$('[data-marquee]').map((el) => {
    const text = el.textContent;
    el.textContent = '';
    for (let i = 0; i < 4; i++) {
        const s = document.createElement('span');
        s.textContent = text;
        el.append(s);
    }
    return { el, dir: Number(el.dataset.marquee), x: 0, unit: 0 };
});
if (rows.length) {
    const measure = () => rows.forEach((r) => (r.unit = r.el.firstElementChild.offsetWidth));
    measure();
    document.fonts?.ready.then(measure);
    addEventListener('resize', measure);
    let boost = 0;
    const step = () => {
        boost += (velocity * 0.6 - boost) * 0.1;
        velocity *= 0.9;
        rows.forEach((r) => {
            if (!r.unit) return;
            r.x -= (calm ? 0 : 0.7 + Math.abs(boost)) * r.dir * (boost < -1 ? -1 : 1);
            r.x = ((r.x % r.unit) - r.unit) % r.unit;
            r.el.style.transform = `translate3d(${r.x}px,0,0)`;
        });
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

/* Tilted card with a glare, on pointer devices only. */
if (fine && !calm) {
    $$('[data-tilt]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width;
            const y = (e.clientY - r.top) / r.height;
            el.classList.add('tilting');
            el.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
            el.style.setProperty('--rx', `${(0.5 - y) * 5}deg`);
            el.style.setProperty('--gx', `${x * 100}%`);
            el.style.setProperty('--gy', `${y * 100}%`);
        });
        el.addEventListener('pointerleave', () => {
            el.classList.remove('tilting');
            el.style.setProperty('--rx', '0deg');
            el.style.setProperty('--ry', '0deg');
        });
    });

    /* Spotlight position. */
    $$('[data-spot]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    });

    /* Magnet: buttons lean toward the pointer. */
    $$('[data-magnet]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width / 2) * 0.28;
            const y = (e.clientY - r.top - r.height / 2) * 0.36;
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
        el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
}

/* Click spark. */
if (!calm) {
    addEventListener('pointerdown', (e) => {
        for (let i = 0; i < 8; i++) {
            const s = document.createElement('i');
            s.className = 'spark';
            const a = (i / 8) * Math.PI * 2;
            const from = `translate(${e.clientX - 5}px, ${e.clientY - 1}px) rotate(${a}rad) translateX(6px)`;
            const to = `translate(${e.clientX - 5}px, ${e.clientY - 1}px) rotate(${a}rad) translateX(26px) scaleX(0.2)`;
            document.body.append(s);
            s.animate([{ transform: from, opacity: 1 }, { transform: to, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(0.2,0,0,1)' }).onfinish = () => s.remove();
        }
    });
}

/* Screenshot tabs. */
$$('[data-frame]').forEach((frame) => {
    const tabs = $$('[role=tab]', frame);
    const shots = $$('.frame-view img', frame);
    const pill = frame.querySelector('.tab-pill');
    const url = frame.querySelector('[data-url]');
    const move = (tab) => {
        pill.style.width = `${tab.offsetWidth}px`;
        pill.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    const select = (i) => {
        tabs.forEach((t, n) => t.setAttribute('aria-selected', String(n === i)));
        shots.forEach((s, n) => s.classList.toggle('on', n === i));
        url.textContent = tabs[i].dataset.u;
        move(tabs[i]);
    };
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i));
        tab.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            select(next);
            tabs[next].focus();
        });
    });
    const place = () => move(tabs.find((t) => t.getAttribute('aria-selected') === 'true'));
    place();
    addEventListener('resize', place);
    document.fonts?.ready.then(place);
});

/* Client rows open one at a time. */
const clientRows = $$('.row');
clientRows.forEach((row) => {
    const head = row.querySelector('.row-head');
    head.addEventListener('click', () => {
        const open = !row.classList.contains('open');
        clientRows.forEach((r) => {
            r.classList.remove('open');
            r.querySelector('.row-head').setAttribute('aria-expanded', 'false');
        });
        row.classList.toggle('open', open);
        head.setAttribute('aria-expanded', String(open));
    });
});

/* Copy the email address. */
const copy = document.getElementById('copy');
copy?.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        copy.textContent = 'Copied';
    } catch {
        copy.textContent = 'Select the address to copy';
    }
    setTimeout(() => (copy.textContent = 'Copy'), 1600);
});

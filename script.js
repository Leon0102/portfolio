// Portfolio interactions: header state, scroll reveal, screenshot tabs, client rows, copy email.

const header = document.getElementById('top');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal large blocks once, when they enter the viewport.
const reveal = new IntersectionObserver(
    (entries) => {
        for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add('in');
            reveal.unobserve(e.target);
        }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

// Mark the nav link of the section being read.
const links = [...document.querySelectorAll('.top-nav a')];
const spy = new IntersectionObserver(
    (entries) => {
        for (const e of entries) {
            if (!e.isIntersecting) continue;
            links.forEach((a) => a.classList.toggle('here', a.getAttribute('href') === `#${e.target.id}`));
        }
    },
    { rootMargin: '-40% 0px -55% 0px' },
);
links.forEach((a) => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section) spy.observe(section);
});

// Screenshot tabs: crossfade the image, slide the pill, update the address.
document.querySelectorAll('[data-frame]').forEach((frame) => {
    const tabs = [...frame.querySelectorAll('[role=tab]')];
    const shots = [...frame.querySelectorAll('.frame-view img')];
    const pill = frame.querySelector('.tab-pill');
    const url = frame.querySelector('[data-url]');

    const movePill = (tab) => {
        pill.style.width = `${tab.offsetWidth}px`;
        pill.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    const select = (i) => {
        tabs.forEach((t, n) => t.setAttribute('aria-selected', String(n === i)));
        shots.forEach((s, n) => s.classList.toggle('on', n === i));
        url.textContent = tabs[i].dataset.u;
        movePill(tabs[i]);
    };
    const current = () => tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i));
        tab.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            select(next);
            tabs[next].focus();
        });
    });

    const place = () => movePill(tabs[current()]);
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place);
});

// Client rows open one at a time.
const rows = [...document.querySelectorAll('.row')];
rows.forEach((row) => {
    const head = row.querySelector('.row-head');
    head.addEventListener('click', () => {
        const open = !row.classList.contains('open');
        rows.forEach((r) => {
            r.classList.remove('open');
            r.querySelector('.row-head').setAttribute('aria-expanded', 'false');
        });
        row.classList.toggle('open', open);
        head.setAttribute('aria-expanded', String(open));
    });
});

// Copy the email address.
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

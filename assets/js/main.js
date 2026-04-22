/* PRELOADER */
let pct = 0;
const pctEl = document.getElementById('prePct');
const pi = setInterval(() => {
    pct = Math.min(pct + Math.random() * 12, 100);
    pctEl.textContent = Math.round(pct) + '%';
    if (pct >= 100) {
        clearInterval(pi);
        setTimeout(() => document.getElementById('preloader').classList.add('out'), 300)
    }
}, 120);

/* CANVAS PARTICLES */
(() => {
    const c = document.getElementById('stars-canvas'),
        ctx = c.getContext('2d');
    let W, H, s = [];
    const resize = () => {
        W = c.width = window.innerWidth;
        H = c.height = window.innerHeight
    };
    const init = () => {
        s = [];
        for (let i = 0; i < 110; i++) s.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.2 + .2,
            o: Math.random(),
            sp: Math.random() * .3 + .05,
            d: Math.random() > .5 ? 1 : -1
        })
    };
    const draw = () => {
        ctx.clearRect(0, 0, W, H);
        s.forEach(p => {
            p.o += p.sp * .01 * p.d;
            if (p.o > 1 || p.o < .05) p.d *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245,200,66,${p.o*.55})`;
            ctx.fill()
        });
        requestAnimationFrame(draw)
    };
    window.addEventListener('resize', () => {
        resize();
        init()
    });
    resize();
    init();
    draw();
})();

/* CURSOR */
const cur = document.getElementById('cur'),
    ring = document.getElementById('cur-ring');
let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;
document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top = my + 'px'
});
(function loop() {
    rx += (mx - rx) * .13;
    ry += (my - ry) * .13;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(loop)
})();
document.querySelectorAll('a,button,.service-card,.wc,.tcard,.p-card,.metric,.tnav-btn,.wtab').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hov'))
});

/* NAVBAR */
const nav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('stuck', window.scrollY > 40);
    document.getElementById('totop').classList.toggle('show', window.scrollY > 500)
});
document.getElementById('navToggle').addEventListener('click', function() {
    const nl = document.getElementById('navLinks');
    nl.classList.toggle('open');
    this.innerHTML = nl.classList.contains('open') ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>'
});
document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('navToggle').innerHTML = '<i class="bi bi-list"></i>'
}));

/* SCROLL REVEAL */
const rvObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            rvObs.unobserve(e.target)
        }
    })
}, {
    threshold: .12
});
document.querySelectorAll('.rv,.rv-left,.rv-right').forEach(el => rvObs.observe(el));

/* COUNTER */
const statsObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
        document.querySelectorAll('.count').forEach(el => {
            const t = +el.dataset.target;
            let c = 0,
                step = t / 50;
            const iv = setInterval(() => {
                c = Math.min(c + step, t);
                el.textContent = Math.round(c);
                if (c >= t) clearInterval(iv)
            }, 28)
        });
        statsObs.disconnect()
    }
}, {
    threshold: .5
});
const sr = document.querySelector('.stats-row');
if (sr) statsObs.observe(sr);

/* WORKS FILTER */
document.querySelectorAll('.wtab').forEach(btn => btn.addEventListener('click', function() {
    document.querySelectorAll('.wtab').forEach(b => b.classList.remove('on'));
    this.classList.add('on');
    const f = this.dataset.f;
    document.querySelectorAll('.wc').forEach(card => {
        const match = f === 'all' || card.dataset.cat === f;
        card.style.transition = 'opacity .4s,transform .4s';
        card.style.opacity = match ? '1' : '0.15';
        card.style.transform = match ? '' : 'scale(.97)';
        card.style.pointerEvents = match ? '' : 'none'
    })
}));

/* TESTIMONIAL SLIDER */
let tIdx = 0;
const track = document.getElementById('testiTrack'),
    cards = track.querySelectorAll('.tcard');
const perV = () => window.innerWidth < 768 ? 1 : 2,
    maxI = () => cards.length - perV();
const upd = () => {
    const w = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${tIdx*w}px)`
};
document.getElementById('tNext').addEventListener('click', () => {
    if (tIdx < maxI()) {
        tIdx++;
        upd()
    }
});
document.getElementById('tPrev').addEventListener('click', () => {
    if (tIdx > 0) {
        tIdx--;
        upd()
    }
});
window.addEventListener('resize', upd);

/* PROCESS */
function setProc(el) {
    document.querySelectorAll('.proc-item').forEach(p => p.classList.remove('active'));
    el.classList.add('active')
}

/* CTA */
function ctaSend() {
    const v = document.getElementById('ctaEmail').value;
    if (!v || !v.includes('@')) {
        document.getElementById('ctaEmail').style.borderColor = 'var(--red)';
        setTimeout(() => document.getElementById('ctaEmail').style.borderColor = '', 2000);
        return
    }
    document.getElementById('ctaOk').style.display = 'block';
    document.getElementById('ctaEmail').value = ''
}

/* ACTIVE NAV LINK */
window.addEventListener('scroll', () => {
    let cur = '';
    document.querySelectorAll('section[id]').forEach(s => {
        if (window.scrollY >= s.offsetTop - 130) cur = s.id
    });
    document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--white)' : ''
    })
});
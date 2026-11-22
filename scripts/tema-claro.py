#!/usr/bin/env python3
"""Conversión del sistema de diseño al tema claro (dirección A · Blanco editorial).
Cada sustitución se verifica: si un patrón no aparece, el script falla."""
import io, sys

P = '/Users/valentin/Downloads/recomplex/assets/css/site.css'
s = io.open(P, encoding='utf-8').read()

pairs = [
# ---------------------------------------------------------------- tokens --
("""  /* surfaces */
  --navy-950: #04101c;
  --navy-900: #071b2d;
  --navy-850: #082238;
  --navy-800: #0a2540; /* the RCX letter navy */
  --navy-700: #0e3155;
  --navy-600: #14406e;
  --paper: #f2f5f8;
  --paper-2: #e6ecf2;
  --paper-3: #dae2ea;

  /* ink */
  --ink: #0b1b2b;
  --ink-2: #40546a;
  --ink-3: #6b7f93;

  /* accents */
  --orange: #f0761b;
  --orange-lift: #ff8b34;
  --teal: #16b0a6;
  --teal-dim: #0a6f69;
  --lime: #9bd22b;
  --lime-dim: #7fb81c;

  /* lines & surfaces on dark */
  --line-d: rgba(255, 255, 255, 0.13);
  --line-d-soft: rgba(255, 255, 255, 0.07);
  --on-dark: #eaf1f8;
  --on-dark-2: #9db2c6;
""",
"""  /* surfaces · tema claro */
  --navy-950: #ffffff; /* base de la página */
  --navy-900: #ffffff; /* secciones */
  --navy-850: #ffffff; /* tarjetas */
  --navy-800: #0a2540; /* el azul de las letras RCX */
  --navy-700: #0e3155;
  --navy-600: #14406e;
  --paper: #f5f8fa; /* banda clara */
  --paper-2: #eef3f7;
  --paper-3: #e4e9ef;

  /* ink */
  --ink: #0b1b2b;
  --ink-2: #5a6b7c;
  --ink-3: #8494a6;

  /* accents */
  --orange: #f0761b; /* solo identidad de marca */
  --orange-lift: #f58a3c;
  --teal: #0e8d86;
  --teal-dim: #0a6f69;
  --lime: #9bd22b; /* solo rellenos */
  --lime-dim: #6f9c16;
  --accent: #1f6b3a; /* verde apto para texto sobre blanco */
  --accent-soft: rgba(31, 107, 58, 0.06);

  /* lines & text on light */
  --line-d: #e4e9ef;
  --line-d-soft: #f0f3f6;
  --on-dark: #0b1b2b;
  --on-dark-2: #5a6b7c;
"""),

# --------------------------------------------------------------- body/bg --
("""body {
  margin: 0;
  background: var(--navy-950);""",
"""body {
  margin: 0;
  background: var(--navy-950);"""),

("""::selection { background: var(--orange); color: #fff; }""",
 """::selection { background: var(--accent); color: #fff; }"""),

# ---------------------------------------------------------------- buttons --
(""".btn--primary {
  --btn-bg: var(--orange);
  --btn-fg: #06131f;
  --btn-bd: var(--orange);
}
.btn--primary:hover { --btn-bg: var(--orange-lift); --btn-bd: var(--orange-lift); }

.btn--ghost:hover { --btn-bd: rgba(255, 255, 255, 0.4); --btn-bg: rgba(255, 255, 255, 0.06); }""",
""".btn--primary {
  --btn-bg: var(--ink);
  --btn-fg: #fff;
  --btn-bd: var(--ink);
}
.btn--primary:hover { --btn-bg: var(--navy-700); --btn-bd: var(--navy-700); }

.btn--ghost:hover { --btn-bd: rgba(11, 27, 43, 0.28); --btn-bg: rgba(11, 27, 43, 0.04); }"""),

(""".btn--link {
  border: 0;
  padding: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 0;
  text-transform: none;
  letter-spacing: 0.02em;
  font-family: var(--font-body);
  font-size: 1rem;
}
.btn--link:hover { border-bottom-color: var(--orange); color: var(--orange-lift); }""",
""".btn--link {
  border: 0;
  padding: 0 0 2px;
  border-bottom: 2px solid var(--lime);
  border-radius: 0;
  text-transform: none;
  letter-spacing: 0.02em;
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--ink);
}
.btn--link:hover { border-bottom-color: var(--accent); color: var(--accent); }"""),

# ----------------------------------------------------------------- header --
(""".site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(4, 16, 28, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line-d-soft);
}""",
""".site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line-d);
}"""),

(""".lang a:hover { color: var(--on-dark); background: rgba(255, 255, 255, 0.06); }
.lang a[aria-current='true'] { background: var(--navy-700); color: #fff; }""",
""".lang a:hover { color: var(--ink); background: var(--paper-2); }
.lang a[aria-current='true'] { background: var(--ink); color: #fff; }"""),

# ------------------------------------------------------------------- hero --
(""".hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(56px, 8vw, 104px) clamp(64px, 9vw, 120px);
  background:
    radial-gradient(120% 80% at 78% 8%, rgba(22, 176, 166, 0.16) 0%, transparent 58%),
    radial-gradient(90% 70% at 8% 92%, rgba(240, 118, 27, 0.1) 0%, transparent 60%),
    var(--navy-950);
}
.hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(120% 90% at 60% 20%, #000 0%, transparent 72%);
  mask-image: radial-gradient(120% 90% at 60% 20%, #000 0%, transparent 72%);
  pointer-events: none;
}
.hero__orbit {
  position: absolute;
  top: -14%;
  right: -16%;
  width: min(760px, 86vw);
  opacity: 0.5;
  pointer-events: none;
}
.hero__orbit path {
  stroke-dasharray: 1400;
  stroke-dashoffset: 1400;
  animation: draw 2.4s cubic-bezier(0.33, 0.8, 0.3, 1) 0.25s forwards;
}
@keyframes draw { to { stroke-dashoffset: 0; } }
""",
""".hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(56px, 8vw, 96px) clamp(64px, 9vw, 112px);
  background: var(--navy-950);
}
"""),

(""".hero__title { margin-bottom: 26px; }""",
 """.hero__title { margin-bottom: 26px; }
.hero__title .accent { color: var(--accent); }"""),

# ------------------------------------------------------------------ queue --
(""".queue {
  position: relative;
  background: linear-gradient(180deg, var(--navy-850) 0%, var(--navy-900) 100%);
  border: 1px solid var(--line-d);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
}
.queue::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(140deg, rgba(22, 176, 166, 0.55), transparent 45%, transparent 60%, rgba(240, 118, 27, 0.45));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}""",
""".queue {
  position: relative;
  background: var(--navy-850);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  overflow: hidden;
}"""),

(""".queue__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  border-bottom: 1px solid var(--line-d-soft);
  background: rgba(255, 255, 255, 0.02);
}""",
""".queue__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  border-bottom: 1px solid var(--line-d);
  background: var(--navy-850);
}"""),

(""".queue__live {
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  gap: 7px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lime);
}
.queue__live::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--lime);""",
""".queue__live {
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  gap: 7px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.queue__live::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);"""),

(""".queue__tag {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--teal);
  border: 1px solid rgba(22, 176, 166, 0.35);
  border-radius: 2px;
  padding: 2px 6px;
  flex-shrink: 0;
}""",
""".queue__tag {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  border: 1px solid rgba(31, 107, 58, 0.28);
  border-radius: 2px;
  padding: 2px 6px;
  flex-shrink: 0;
}"""),

(""".queue__item:hover { background: rgba(255, 255, 255, 0.035); }""",
 """.queue__item:hover { background: var(--paper-2); }"""),

(""".queue__ok {
  border: 1px solid rgba(240, 118, 27, 0.5);
  background: transparent;
  color: var(--orange);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  padding: 6px 12px;
  border-radius: 3px;
  cursor: pointer;
  min-width: 62px;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}
.queue__ok:hover { background: var(--orange); color: #06131f; border-color: var(--orange); }""",
""".queue__ok {
  border: 1px solid rgba(240, 118, 27, 0.55);
  background: transparent;
  color: #b9530c;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  padding: 6px 12px;
  border-radius: 3px;
  cursor: pointer;
  min-width: 62px;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}
.queue__ok:hover { background: var(--orange); color: #231204; border-color: var(--orange); }"""),

(""".queue__item.is-done .queue__ok {
  color: var(--lime);
  border-color: rgba(155, 210, 43, 0.5);
  background: transparent;
  cursor: default;
}""",
""".queue__item.is-done .queue__ok {
  color: var(--accent);
  border-color: rgba(31, 107, 58, 0.35);
  background: transparent;
  cursor: default;
}"""),

(""".queue__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  border-top: 1px solid var(--line-d-soft);
  background: rgba(255, 255, 255, 0.02);
}""",
""".queue__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  border-top: 1px solid var(--line-d);
  background: var(--paper-2);
}"""),

# ------------------------------------------------------------------ tiles --
(""".tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-l);
  border: 1px solid var(--line-l);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.tile {
  background: var(--paper);
  padding: clamp(26px, 3vw, 40px);
}""",
""".tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 3vw, 48px);
}
.tile {
  background: transparent;
  padding: 0;
}"""),

(""".tile__label {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 500;
  margin-bottom: 10px;
  color: var(--ink);
}""",
""".tile__label {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 500;
  margin-bottom: 10px;
  color: var(--ink);
}
.section--paper .tile__note { color: var(--ink-2); }"""),

# ---------------------------------------------------------------- pillars --
(""".pillar {
  position: relative;
  padding: clamp(26px, 2.6vw, 36px);
  background: var(--navy-900);
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
}
.pillar__n {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--orange);
  margin-bottom: 22px;
}
.pillar__kicker {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--teal);
  margin-bottom: 10px;
}""",
""".pillar {
  position: relative;
  padding: clamp(26px, 2.6vw, 36px);
  background: var(--navy-850);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  display: flex;
  flex-direction: column;
}
.pillar__n {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--ink-3);
  margin-bottom: 22px;
}
.pillar__kicker {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 10px;
}"""),

(""".pillar__proof {
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--line-d-soft);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--lime);
  letter-spacing: 0.01em;
}""",
""".pillar__proof {
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--line-d);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
  letter-spacing: 0.01em;
}"""),

# ----------------------------------------------------------------- window --
(""".window {
  margin-top: clamp(30px, 3.4vw, 46px);
  padding: clamp(26px, 3vw, 38px);
  border-left: 2px solid var(--orange);
  background: linear-gradient(90deg, rgba(240, 118, 27, 0.09), transparent 62%);""",
""".window {
  margin-top: clamp(30px, 3.4vw, 46px);
  padding: clamp(26px, 3vw, 38px);
  border-left: 2px solid var(--accent);
  background: linear-gradient(90deg, var(--accent-soft), transparent 62%);"""),

(""".window__label {
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-weight: 500;
  color: var(--orange);
  letter-spacing: -0.01em;
}""",
""".window__label {
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-weight: 500;
  color: var(--accent);
  letter-spacing: -0.01em;
}"""),

# ------------------------------------------------------------------ steps --
(""".step::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 38px;
  height: 1px;
  background: linear-gradient(90deg, var(--teal), var(--lime));
}
.step__n {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--teal);
  margin-bottom: 16px;
}""",
""".step::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 38px;
  height: 2px;
  background: var(--accent);
}
.step__n {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--accent);
  margin-bottom: 16px;
}"""),

# ---------------------------------------------------------------- control --
(""".control__col {
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  padding: clamp(24px, 2.6vw, 32px);
  background: var(--navy-900);
}""",
""".control__col {
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  padding: clamp(24px, 2.6vw, 32px);
  background: var(--navy-850);
}"""),

(""".control__col[data-tone='auto'] { border-top: 2px solid var(--teal); }
.control__col[data-tone='ask'] { border-top: 2px solid var(--orange); }
.control__col[data-tone='owner'] { border-top: 2px solid var(--lime); }""",
""".control__col[data-tone='auto'] { border-top: 2px solid var(--teal); }
.control__col[data-tone='ask'] { border-top: 2px solid var(--accent); }
.control__col[data-tone='owner'] { border-top: 2px solid var(--ink); }"""),

(""".control__col li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 17px;
  width: 9px;
  height: 1px;
  background: var(--teal);
}
.control__col[data-tone='ask'] li::before { background: var(--orange); }
.control__col[data-tone='owner'] li::before { background: var(--lime); }""",
""".control__col li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 17px;
  width: 9px;
  height: 1px;
  background: var(--teal);
}
.control__col[data-tone='ask'] li::before { background: var(--accent); }
.control__col[data-tone='owner'] li::before { background: var(--ink); }"""),

(""".compliance li::before {
  content: '✓';
  color: var(--lime);
  flex-shrink: 0;
  font-family: var(--font-mono);
}""",
""".compliance li::before {
  content: '✓';
  color: var(--accent);
  flex-shrink: 0;
  font-family: var(--font-mono);
}"""),

# ---------------------------------------------------------------- product --
(""".depts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1px;
  background: var(--line-d-soft);
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.dept { background: var(--navy-900); padding: 22px 24px; }""",
""".depts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1px;
  background: var(--line-d);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  overflow: hidden;
}
.dept { background: var(--navy-850); padding: 22px 24px; }"""),

(""".dept__person {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--teal);
}""",
""".dept__person {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--accent);
}"""),

(""".badge {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--navy-950);
  background: var(--lime);
  border-radius: 2px;
  padding: 2px 6px;
}""",
""".badge {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink);
  background: var(--lime);
  border-radius: 2px;
  padding: 2px 6px;
}"""),

(""".included {
  margin-top: clamp(40px, 4.6vw, 62px);
  padding: clamp(26px, 3vw, 40px);
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  background: var(--navy-900);
}""",
""".included {
  margin-top: clamp(40px, 4.6vw, 62px);
  padding: clamp(26px, 3vw, 40px);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  background: var(--paper);
}"""),

(""".included__dot {
  width: 7px;
  height: 7px;
  margin-top: 9px;
  border-radius: 50%;
  background: linear-gradient(120deg, var(--teal), var(--lime));
  flex-shrink: 0;
}""",
""".included__dot {
  width: 7px;
  height: 7px;
  margin-top: 9px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}"""),

(""".chip {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.02em;
  padding: 6px 12px;
  border: 1px solid var(--line-d-soft);
  border-radius: 100px;
  color: var(--on-dark-2);
}""",
""".chip {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.02em;
  padding: 6px 12px;
  border: 1px solid var(--line-d);
  border-radius: 100px;
  color: var(--on-dark-2);
}"""),

# ----------------------------------------------------------------- studio --
(""".studio { background: var(--navy-900); }""",
 """.studio { background: var(--navy-950); }"""),

(""".studio__card {
  padding: clamp(24px, 2.6vw, 34px);
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  background: var(--navy-850);
  position: relative;
  overflow: hidden;
}""",
""".studio__card {
  padding: clamp(24px, 2.6vw, 34px);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  background: var(--navy-850);
  position: relative;
  overflow: hidden;
}"""),

(""".studio__card::after {
  content: '';
  position: absolute;
  right: -40px;
  bottom: -40px;
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, rgba(22, 176, 166, 0.16), transparent 70%);
  border-radius: 50%;
}""",
""".studio__card::after {
  content: '';
  position: absolute;
  right: -40px;
  bottom: -40px;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, var(--accent-soft), transparent 70%);
  border-radius: 50%;
}"""),

# --------------------------------------------------------------- traction --
(""".number__value {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 1.5rem + 2.4vw, 3.2rem);
  line-height: 1;
  font-weight: 500;
  letter-spacing: -0.035em;
  color: #fff;
  margin-bottom: 8px;
}""",
""".number__value {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 1.5rem + 2.4vw, 3.2rem);
  line-height: 1;
  font-weight: 500;
  letter-spacing: -0.035em;
  color: var(--ink);
  margin-bottom: 8px;
}"""),

(""".tl::after {
  content: '';
  position: absolute;
  top: -4px;
  left: 0;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--teal);
}
.tl:last-child::after { background: var(--orange); }""",
""".tl::after {
  content: '';
  position: absolute;
  top: -4px;
  left: 0;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}
.tl:last-child::after { background: var(--ink); }"""),

(""".prerevenue {
  margin-top: clamp(40px, 4.6vw, 62px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
  gap: clamp(22px, 3vw, 44px);
  padding: clamp(26px, 3vw, 38px);
  border: 1px dashed rgba(240, 118, 27, 0.4);
  border-radius: var(--radius-lg);
  background: rgba(240, 118, 27, 0.04);
}
.prerevenue__title { font-size: 1.28rem; color: var(--orange); }""",
""".prerevenue {
  margin-top: clamp(40px, 4.6vw, 62px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
  gap: clamp(22px, 3vw, 44px);
  padding: clamp(26px, 3vw, 38px);
  border: 1px solid var(--line-d);
  border-left: 2px solid var(--accent);
  border-radius: var(--radius);
  background: var(--accent-soft);
}
.prerevenue__title { font-size: 1.28rem; color: var(--accent); }"""),

# ------------------------------------------------------------------- team --
(""".person {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 24px;
  align-items: start;
  padding: clamp(24px, 2.6vw, 32px);
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  background: var(--navy-900);
}
.person__mono {
  width: 68px;
  height: 68px;
  display: grid;
  place-items: center;
  border-radius: var(--radius);
  background: linear-gradient(140deg, var(--navy-600), var(--navy-800));
  border: 1px solid var(--line-d);
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #fff;
}""",
""".person {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 24px;
  align-items: start;
  padding: clamp(24px, 2.6vw, 32px);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  background: var(--navy-850);
}
.person__mono {
  width: 68px;
  height: 68px;
  display: grid;
  place-items: center;
  border-radius: var(--radius);
  background: var(--paper-2);
  border: 1px solid var(--line-d);
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
}"""),

(""".person__role {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  color: var(--teal);
  margin-bottom: 14px;
}""",
""".person__role {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  color: var(--accent);
  margin-bottom: 14px;
}"""),

# ------------------------------------------------------------- investors --
(""".investors { background: var(--navy-900); border-top: 1px solid var(--line-d-soft); }""",
 """.investors { background: var(--paper); border-top: 1px solid var(--line-d); }"""),

(""".inv-card {
  padding: clamp(24px, 2.6vw, 32px);
  border: 1px solid var(--line-d-soft);
  border-radius: var(--radius-lg);
  background: var(--navy-850);
}""",
""".inv-card {
  padding: clamp(24px, 2.6vw, 32px);
  border: 1px solid var(--line-d);
  border-radius: var(--radius);
  background: var(--navy-850);
}"""),

(""".inv-card__label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--on-dark-3, var(--on-dark-2));
  opacity: 0.8;
  margin-bottom: 16px;
}""",
""".inv-card__label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 16px;
}"""),

(""".inv-card__note {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-3);
  padding-top: 14px;
  border-top: 1px solid var(--line-d-soft);
}""",
""".inv-card__note {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-3);
  padding-top: 14px;
  border-top: 1px solid var(--line-d);
}"""),

# -------------------------------------------------------------------- cta --
(""".cta {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(80% 130% at 78% 0%, rgba(240, 118, 27, 0.2) 0%, transparent 60%),
    radial-gradient(70% 120% at 5% 100%, rgba(22, 176, 166, 0.16) 0%, transparent 62%),
    var(--navy-850);
  border-top: 1px solid var(--line-d-soft);
}""",
""".cta {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(70% 120% at 80% 0%, var(--accent-soft) 0%, transparent 62%),
    var(--paper);
  border-top: 1px solid var(--line-d);
}"""),

# ----------------------------------------------------------------- footer --
(""".site-footer {
  background: var(--navy-950);
  border-top: 1px solid var(--line-d-soft);""",
""".site-footer {
  background: var(--navy-950);
  border-top: 1px solid var(--line-d);"""),

(""".footer__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
  gap: clamp(30px, 4vw, 70px);
  padding-bottom: 34px;
  border-bottom: 1px solid var(--line-d-soft);
}""",
""".footer__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
  gap: clamp(30px, 4vw, 70px);
  padding-bottom: 34px;
  border-bottom: 1px solid var(--line-d);
}"""),

(""".legal-row dd { margin: 0; color: var(--on-dark); font-size: 0.9rem; line-height: 1.4; }
.legal-row a { border-bottom: 1px solid rgba(255, 255, 255, 0.25); }
.legal-row a:hover { border-bottom-color: var(--orange); color: var(--orange-lift); }""",
""".legal-row dd { margin: 0; color: var(--ink); font-size: 0.9rem; line-height: 1.4; }
.legal-row a { border-bottom: 1px solid rgba(11, 27, 43, 0.25); }
.legal-row a:hover { border-bottom-color: var(--accent); color: var(--accent); }"""),

(""".footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-top: 26px;
  font-size: 0.84rem;
  color: var(--ink-3);
}""",
""".footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-top: 26px;
  font-size: 0.84rem;
  color: var(--ink-2);
}"""),

# ------------------------------------------------------------------ legal --
(""".legal-section h2 {
  font-size: 1.14rem;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line-d-soft);
}""",
""".legal-section h2 {
  font-size: 1.14rem;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line-d);
}"""),

(""".legal-page__updated {
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--line-d-soft);""",
""".legal-page__updated {
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--line-d);"""),

# ----------------------------------------------------------------- fuente --
(""".source--dark { color: var(--on-dark-2); }""",
 """.source--dark { color: var(--ink-2); }"""),

# ------------------------------------------------------------------ hero --
(""".eyebrow {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--teal);""",
""".eyebrow {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);"""),

(""".section--paper .eyebrow { color: var(--teal-dim); }""",
 """.section--paper .eyebrow { color: var(--accent); }"""),
]

fail = []
for old, new in pairs:
    if old not in s:
        fail.append(old.splitlines()[0][:70])
        continue
    s = s.replace(old, new, 1)

io.open(P, 'w', encoding='utf-8').write(s)
if fail:
    print('❌ NO ENCONTRADOS (%d):' % len(fail))
    for f in fail:
        print('   ·', f)
    sys.exit(1)
print('✅ %d sustituciones aplicadas' % len(pairs))

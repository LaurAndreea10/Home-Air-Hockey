/* Home Air Hockey v2 · Laura Andreea
   1 Texte  2 Configurare  3 Salvare  4 Simulare  5 AI  6 Desen  7 Sunet  8 Interfață */
(() => {
'use strict';

/* ───────── 1 · Texte: [română, engleză] ───────── */
const TEXT = {
  you: ['Tu', 'You'], p1: ['Jucător 1', 'Player 1'], p2: ['Jucător 2', 'Player 2'],
  tagline: ['Primul la 7 goluri, în 90 de secunde.', 'First to 7 goals, in 90 seconds.'],
  mode: ['Mod', 'Mode'], career: ['Carieră', 'Career'], league: ['Ligă', 'League'], duel: ['În doi', 'Two players'], versus: ['Versus AI', 'Versus AI'], opponent: ['Adversar', 'Opponent'],
  h2h: ['Direct cu {0}: {1} – {2}', 'Head to head with {0}: {1} – {2}'],
  arena: ['Arenă', 'Arena'], neon: ['Neon', 'Neon'], ice: ['Gheață', 'Ice'], lava: ['Lavă', 'Lava'],
  variant: ['Masă', 'Table'], classic: ['Clasică', 'Classic'], portal: ['Portaluri', 'Portals'], chaos: ['Haos', 'Chaos'],
  difficulty: ['Dificultate', 'Difficulty'], easy: ['Ușor', 'Easy'], normal: ['Normal', 'Normal'], hard: ['Greu', 'Hard'],
  start: ['Începe meciul', 'Start match'], shop: ['Magazin', 'Shop'], table: ['Clasament', 'Standings'], help: ['Cum se joacă', 'How to play'],
  dash: ['Dash', 'Dash'], curve: ['Curbă', 'Curve'], shield: ['Scut', 'Shield'],
  paused: ['Pauză', 'Paused'], resume: ['Continuă', 'Resume'], restart: ['Ia meciul de la capăt', 'Restart match'], settings: ['Setări', 'Settings'],
  toMenu: ['Meniu principal', 'Main menu'], close: ['Închide', 'Close'],
  speed: ['Viteza jocului', 'Game speed'], volume: ['Volum', 'Volume'], assist: ['Control asistat', 'Assisted control'],
  assistD: ['Maleta apără singură. Tu apeși doar Dash ca să lovești.', 'The mallet defends on its own. You only press Dash to strike.'],
  contrast: ['Contrast ridicat', 'High contrast'], motion: ['Mișcare redusă', 'Reduced motion'], vibrate: ['Vibrații pe telefon', 'Phone vibration'],
  leagueNote: ['Victorie 3 puncte, victorie în prelungiri 2, înfrângere în prelungiri 1.', 'Win 3 points, overtime win 2, overtime loss 1.'],
  round: ['Runda {0}', 'Round {0}'], day: ['Etapa {0} din 5', 'Matchday {0} of 5'], season: ['Sezonul {0}', 'Season {0}'],
  nextUp: ['{0}: joci cu {1}', '{0}: you play {1}'], duelUp: ['Doi jucători, același ecran, fără abilități', 'Two players, one screen, no abilities'],
  stats: ['Victorii {0} · Înfrângeri {1} · Serie {2} · Medalii {3}', 'Wins {0} · Losses {1} · Streak {2} · Medals {3}'],
  stars: ['{0} stele', '{0} stars'], star1: ['1 stea', '1 star'],
  goal: ['Gol!', 'Goal!'], goal2: ['Gol dublu!', 'Double goal!'], conceded: ['Gol primit', 'Goal against'], overtime: ['Prelungiri!', 'Overtime!'],
  combo: ['Serie de {0}!', '{0} in a row!'], seven: ['7 secunde: pucul trece', '7 seconds: puck over'], shift: ['Portalurile s-au mutat', 'Portals moved'],
  saved: ['Scut!', 'Shield!'], faceoff: ['Repunere', 'Face-off'],
  DOUBLE: ['Gol dublu', 'Double goal'], SLOW: ['Adversar încetinit', 'Opponent slowed'], MEGA: ['Lovituri mega', 'Mega shots'],
  win: ['Ai câștigat', 'You won'], lose: ['Ai pierdut', 'You lost'], winner: ['{0} câștigă', '{0} wins'],
  rWin: ['Victorie: +1 stea', 'Win: +1 star'], rBoss: ['Boss învins: +2 stele', 'Boss beaten: +2 stars'], rClean: ['Fără gol primit: +1 stea', 'Clean sheet: +1 star'],
  rCombo: ['Serie de {0} goluri: +1 stea', '{0}-goal run: +1 star'], rMedal: ['Trei victorii la rând: +1 medalie', 'Three wins in a row: +1 medal'],
  rRetry: ['Rămâi în runda {0}. Mai încearcă.', 'You stay in round {0}. Try again.'], rChamp: ['Ai câștigat campionatul: +3 stele, +1 medalie', 'League title: +3 stars, +1 medal'],
  rPlace: ['Sezon încheiat pe locul {0}', 'Season finished in place {0}'],
  nextRound: ['Runda următoare', 'Next round'], retry: ['Revanșă', 'Rematch'], nextDay: ['Etapa următoare', 'Next matchday'], newSeason: ['Sezon nou', 'New season'],
  buy: ['{0} ★', '{0} ★'], max: ['Maxim', 'Max'],
  team: ['Echipă', 'Team'], played: ['M', 'P'], gd: ['Dif.', 'GD'], pts: ['Pct.', 'Pts'],
  scoreSay: ['{0} la {1}', '{0} to {1}'], soundL: ['Sunet', 'Sound'], langL: ['Switch to English', 'Schimbă în română'],
  canvasL: ['Masa de air hockey. Săgeți sau WASD mișcă maleta, Space dash, Q curbă, E scut, P pauză.', 'Air hockey table. Arrows or WASD move the mallet, Space dash, Q curve, E shield, P pause.'],
  abil: ['Abilități', 'Abilities'], scoreL: ['Scor', 'Score']
};
const UPGRADES = [
  { id: 'MAX_POWER', cost: 2, max: 5, name: ['Rezervă de putere', 'Power reserve'], desc: ['Strângi mai multă energie în mișcare.', 'Store more energy while moving.'] },
  { id: 'POWER_BOOST', cost: 2, max: 5, name: ['Forță', 'Strength'], desc: ['Lovești pucul mai tare.', 'Hit the puck harder.'] },
  { id: 'PUCK_MAXSPEED', cost: 3, max: 4, name: ['Puc rapid', 'Fast puck'], desc: ['Loviturile tale au viteză maximă mai mare.', 'Your shots reach a higher top speed.'] },
  { id: 'CONTROL_SPEED', cost: 2, max: 5, name: ['Maletă agilă', 'Agile mallet'], desc: ['Maleta te urmărește mai repede.', 'The mallet follows you faster.'] },
  { id: 'DASH_CD', cost: 2, max: 3, name: ['Dash mai des', 'Quicker dash'], desc: ['Dash se reîncarcă mai repede.', 'Dash recharges sooner.'] },
  { id: 'SHIELD_TIME', cost: 3, max: 3, name: ['Scut lung', 'Longer shield'], desc: ['Scutul ține mai mult.', 'The shield lasts longer.'] }
];
const HELP = [
  [['Mișcare', 'Move'], ['Mouse, deget, săgeți sau WASD. Pe telefon, maleta stă puțin deasupra degetului ca să o vezi.', 'Mouse, finger, arrows or WASD. On a phone the mallet sits just above your finger so you can see it.']],
  [['Putere', 'Power'], ['Mișcă maleta repede: inelul din jurul ei se umple, iar lovitura următoare e mai tare.', 'Move the mallet fast: the ring around it fills and your next hit is harder.']],
  [['Dash (Space sau Shift)', 'Dash (Space or Shift)'], ['Maleta țâșnește spre puc și lovește cu putere maximă.', 'The mallet lunges at the puck and hits with full power.']],
  [['Curbă (Q)', 'Curve (Q)'], ['Următoarea lovitură trimite pucul pe o traiectorie curbă.', 'Your next hit bends the puck\'s path.']],
  [['Scut (E)', 'Shield (E)'], ['Închide poarta ta pentru câteva secunde.', 'Closes your goal for a few seconds.']],
  [['Bonusuri', 'Power-ups'], ['Le ia cine a atins ultimul pucul: gol dublu, adversar încetinit sau lovituri mega.', 'They go to whoever touched the puck last: double goal, slowed opponent or mega shots.']],
  [['Regula celor 7 secunde', '7-second rule'], ['Dacă pucul stă prea mult într-o jumătate, trece la adversar.', 'If the puck stays in one half too long, it goes to the other player.']],
  [['Arene', 'Arenas'], ['Pe gheață pucul alunecă mult. Pe lavă pierde viteză, dar pereții îl aruncă înapoi mai tare.', 'On ice the puck glides for longer. On lava it slows sooner, but the walls kick it back harder.']],
  [['În doi', 'Two players'], ['Fiecare cu degetul în jumătatea lui, sau săgeți jos și WASD sus.', 'One finger each in your own half, or arrows at the bottom and WASD at the top.']],
  [['Pauză', 'Pause'], ['P, M sau Esc. R repune pucul la mijloc.', 'P, M or Esc. R puts the puck back at the centre.']]
];

/* ───────── 2 · Configurare (unități de masă pe secundă) ───────── */
const WALL = 18, PUCK_R = 12, MALLET_R = 23, GOAL_W = 172, FIRST_TO = 7, MATCH_S = 90, STEP = 1 / 240;
const ARENAS = {
  neon: { drag: .32, bounce: .93, surface: ['#18224c', '#0c1128'], line: '#33fff2', hole: '#ffffff14', rail: '#33fff2', railDark: '#0d5f66', puck: '#f3e9ff', glow: '#c9a6ff' },
  ice: { drag: .1, bounce: .9, surface: ['#f4fbff', '#c4dff2'], line: '#d6324a', hole: '#2b6ea824', rail: '#7fbfe8', railDark: '#2c618c', puck: '#14233d', glow: '#2b6ea8' },
  lava: { drag: .5, bounce: 1.06, surface: ['#4a1712', '#1b0808'], line: '#ff9a4d', hole: '#ffb07026', rail: '#ff6a3d', railDark: '#7a2413', puck: '#fff0d6', glow: '#ff8a3d' }
};
const BOTS = [
  { name: 'Rookie Bot', style: 'balanced', color: '#ffd21f' },
  { name: 'Speed Bot', style: 'fast', color: '#ff9f1a' },
  { name: 'Trickster Bot', style: 'tricky', color: '#ff6be8' },
  { name: 'Guardian Bot', style: 'defense', color: '#7aff7a' }
];
const BOSS = { name: 'Boss AI', style: 'boss', color: '#ff5a4d' };
const LEVELS = {
  easy: { speed: 380, accel: 2600, react: .22, err: 72 },
  normal: { speed: 540, accel: 4400, react: .15, err: 54 },
  hard: { speed: 740, accel: 7500, react: .09, err: 38 }
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.random() * a.length | 0];

/* ───────── 3 · Salvare (preia progresul din v1) ───────── */
const KEY = 'home-air-hockey-v2', KEY_V1 = 'air-hockey-arcade-v1-working';
const newTable = () => Array.from({ length: 6 }, () => ({ p: 0, gf: 0, ga: 0, pts: 0 }));
function loadSave() {
  const lang = (navigator.language || 'ro').toLowerCase().startsWith('ro') ? 0 : 1;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s = {
    lang, mode: 'career', arena: 'neon', variant: 'classic', diff: 'easy',
    stars: 0, medals: 0, round: 1, wins: 0, losses: 0, streak: 0, upgrades: {}, foe: '1', vs: {},
    league: { season: 1, day: 0, table: newTable() },
    opt: { speed: 1, volume: .7, sound: true, assist: false, contrast: false, motion: calm, vibrate: true }
  };
  try {
    const v2 = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (v2) {
      Object.assign(s, v2, { opt: { ...s.opt, ...v2.opt } });
    } else {
      const v1 = JSON.parse(localStorage.getItem(KEY_V1) || 'null');
      if (v1) {
        for (const k of ['stars', 'medals', 'round', 'wins', 'losses', 'streak']) if (Number.isFinite(v1[k])) s[k] = v1[k];
        s.upgrades = { ...v1.upgrades };
        s.diff = v1.hardAI ? 'hard' : 'easy';
        s.mode = v1.mode === 'league' ? 'league' : 'career';
        s.variant = v1.variant === 'portal-chaos' ? 'chaos' : v1.variant || 'classic';
        s.arena = v1.arena || 'neon';
      }
    }
  } catch { /* fără stocare: jocul merge oricum */ }
  if (!ARENAS[s.arena]) s.arena = 'neon';
  if (!LEVELS[s.diff]) s.diff = 'easy';
  if (!['classic', 'portal', 'chaos'].includes(s.variant)) s.variant = 'classic';
  if (!['career', 'league', 'versus', 'duel'].includes(s.mode)) s.mode = 'career';
  if (!/^[1-5]$/.test(s.foe)) s.foe = '1';
  if (!s.vs || typeof s.vs !== 'object') s.vs = {};
  if (!s.league || !Array.isArray(s.league.table) || s.league.table.length !== 6) s.league = { season: 1, day: 0, table: newTable() };
  return s;
}

/* ───────── 4 · Simulare: nu atinge pagina, doar emite evenimente ───────── */
const mallet = (x, y) => ({ x, y, vx: 0, vy: 0, r: MALLET_R, power: 0, dashUntil: 0, dx: 0, dy: 0 });
class Sim {
  constructor(o) {
    Object.assign(this, { W: 720, H: 440, arena: 'neon', variant: 'classic', up: {}, demo: false }, o);
    const { W, H } = this;
    this.g1 = (W - GOAL_W) / 2; this.g2 = this.g1 + GOAL_W;
    this.t = 0; this.left = MATCH_S; this.over = false; this.ot = false; this.events = [];
    this.score = [0, 0];                       // [jos (tu), sus (adversar)]
    this.m = [mallet(W / 2, H - 70), mallet(W / 2, 70)];
    this.target = this.m.map(m => ({ x: m.x, y: m.y }));
    this.puck = { x: W / 2, y: H / 2, vx: 0, vy: 0, r: PUCK_R, spin: 0 };
    this.last = -1; this.run = 0; this.bestRun = 0; this.lastGoal = -99;
    this.fx = [{ double: 0, slow: 0, mega: 0 }, { double: 0, slow: 0, mega: 0 }];
    this.shield = 0; this.curve = 0; this.cd = { dash: 0, curve: 0, shield: 0 };
    this.bonus = null; this.nextBonus = 5; this.portals = []; this.nextShift = 0; this.portalCd = 0;
    this.half = 0; this.halfT = 0;
    if (this.variant !== 'classic') { this.placePortals(); if (this.variant === 'chaos') this.nextShift = 8; }
    this.serve(0);
  }
  lvl(id) { return this.up[id] || 0; }
  emit(type, data = {}) { this.events.push({ type, ...data }); }
  serve(to) {
    const p = this.puck;
    p.x = this.W / 2; p.y = this.H / 2 + (to === 0 ? 50 : -50);
    p.vx = p.vy = p.spin = 0;
    this.freeze = this.t + .7; this.half = to; this.halfT = 0; this.last = -1;
  }
  cooldown(k) { return { dash: 2.2 - .4 * this.lvl('DASH_CD'), curve: 3.5, shield: 6.5 }[k]; }
  ready(k) { return clamp(1 - (this.cd[k] - this.t) / this.cooldown(k), 0, 1); }
  use(k) {
    if (this.over || this.t < this.cd[k]) return false;
    this.cd[k] = this.t + this.cooldown(k);
    if (k === 'dash') this.lunge(0);
    if (k === 'curve') this.curve = this.t + 2.5;
    if (k === 'shield') this.shield = this.t + 2.2 + .5 * this.lvl('SHIELD_TIME');
    this.emit('ability', { k });
    return true;
  }
  lunge(i) {
    const m = this.m[i], p = this.puck;
    const ax = p.x + p.vx * .06 - m.x, ay = p.y + p.vy * .06 - m.y, d = Math.hypot(ax, ay) || 1;
    m.dx = ax / d; m.dy = ay / d;
    m.dashUntil = this.t + clamp(d / 1500, .07, .17);
  }
  zone(i) {
    const { W, H } = this, r = MALLET_R;
    return { x1: WALL + r, x2: W - WALL - r, y1: i ? WALL + r : H / 2 + r, y2: i ? H / 2 - r : H - WALL - r };
  }
  moveMallet(i, dt) {
    const m = this.m[i], tg = this.target[i], z = this.zone(i);
    const slow = this.t < this.fx[1 - i].slow ? .5 : 1;
    let vx, vy;
    if (this.t < m.dashUntil) { vx = m.dx * 1500; vy = m.dy * 1500; m.power = this.maxPower(i); }
    else {
      const ai = this.brain && this.brain[i];
      const cap = (ai ? ai.speedNow : 1050 + 110 * (i ? 0 : this.lvl('CONTROL_SPEED'))) * slow;
      const k = ai ? 11 : 20;
      vx = (tg.x - m.x) * k; vy = (tg.y - m.y) * k;
      const s = Math.hypot(vx, vy);
      if (s > cap) { vx *= cap / s; vy *= cap / s; }
      if (ai) {                                 // AI-ul are inerție, ca o mână
        const ax = vx - m.vx, ay = vy - m.vy, a = Math.hypot(ax, ay), lim = ai.level.accel * dt;
        if (a > lim) { vx = m.vx + ax / a * lim; vy = m.vy + ay / a * lim; }
      }
    }
    const nx = clamp(m.x + vx * dt, z.x1, z.x2), ny = clamp(m.y + vy * dt, z.y1, z.y2);
    m.vx = (nx - m.x) / dt; m.vy = (ny - m.y) / dt; m.x = nx; m.y = ny;
    const sp = Math.hypot(m.vx, m.vy);
    m.power = clamp(m.power + (sp > 280 ? sp / 700 : -.7) * dt, 0, this.maxPower(i));
  }
  maxPower(i) { return 1 + (i ? 0 : .15 * this.lvl('MAX_POWER')); }
  cap(i) { return 960 + (i ? 0 : 70 * this.lvl('PUCK_MAXSPEED')) + (i >= 0 && this.t < this.fx[i].mega ? 200 : 0); }
  strike(i) {
    const p = this.puck, m = this.m[i];
    let nx = p.x - m.x, ny = p.y - m.y, d = Math.hypot(nx, ny);
    const min = p.r + m.r;
    if (d >= min) return;
    if (d < .001) { nx = 0; ny = i ? 1 : -1; d = 1; }
    nx /= d; ny /= d;
    p.x = m.x + nx * min; p.y = m.y + ny * min;
    const rx = p.vx - m.vx, ry = p.vy - m.vy, vn = rx * nx + ry * ny;
    if (vn >= 0) return;                        // se depărtează deja: nu lovi de două ori
    p.vx -= 1.88 * vn * nx; p.vy -= 1.88 * vn * ny;
    const side = -rx * ny + ry * nx;
    p.spin = clamp(side / 500, -1, 1);
    let power = 0;
    const mega = this.t < this.fx[i].mega;
    if (m.power > .35 || mega) {
      power = mega ? Math.max(1.3, m.power) : m.power;
      const b = (330 + (i ? 0 : 32 * this.lvl('POWER_BOOST'))) * power;
      p.vx += nx * b; p.vy += ny * b; m.power *= .2;
    }
    if (i === 0 && this.t < this.curve) {
      p.spin = (side >= 0 ? 1 : -1) * 3.2; this.curve = 0; this.emit('curve');
    }
    this.last = i; this.shots = (this.shots || 0) + 1;
    this.limit(this.cap(i));
    this.emit('hit', { i, power, x: p.x - nx * p.r, y: p.y - ny * p.r, v: Math.hypot(p.vx, p.vy) });
  }
  limit(max) {
    const p = this.puck, s = Math.hypot(p.vx, p.vy);
    if (s > max) { p.vx *= max / s; p.vy *= max / s; }
  }
  walls() {
    const p = this.puck, r = p.r, { W, H } = this, e = ARENAS[this.arena].bounce;
    const hit = (nx, ny) => {
      const vn = p.vx * nx + p.vy * ny;
      if (vn >= 0) return;
      p.vx -= (1 + e) * vn * nx; p.vy -= (1 + e) * vn * ny; p.spin *= .5;
      if (-vn > 40) this.emit('wall', { x: p.x - nx * r, y: p.y - ny * r, v: -vn });
    };
    if (p.x < WALL + r) { p.x = WALL + r; hit(1, 0); }
    if (p.x > W - WALL - r) { p.x = W - WALL - r; hit(-1, 0); }
    const open = p.x > this.g1 && p.x < this.g2;
    for (const top of [true, false]) {
      const line = top ? WALL : H - WALL, s = top ? 1 : -1, depth = (p.y - line) * s;  // <0: a trecut linia porții
      if (!open) { if (depth < r) { p.y = line + s * r; hit(0, s); } continue; }
      if (!top && this.t < this.shield && depth < r) {
        p.y = line + s * r;
        if (p.vy * s < 0) { this.emit('saved', { x: p.x, y: line }); hit(0, s); }
        continue;
      }
      if (depth < 0) {                           // în gura porții: marginile laterale
        if (p.x < this.g1 + r) { p.x = this.g1 + r; hit(1, 0); }
        if (p.x > this.g2 - r) { p.x = this.g2 - r; hit(-1, 0); }
      } else for (const gx of [this.g1, this.g2]) {  // barele porții
        const dx = p.x - gx, dy = p.y - line, d = Math.hypot(dx, dy);
        if (d < r && d > 0) { p.x = gx + dx / d * r; p.y = line + dy / d * r; hit(dx / d, dy / d); }
      }
      if (depth < -r * .6) { this.goal(top ? 0 : 1); return; }
    }
  }
  goal(by) {
    const value = this.t < this.fx[by].double ? 2 : 1;
    this.score[by] += value;
    if (by === 0) {
      this.run = this.t - this.lastGoal < 15 || this.run === 0 ? this.run + 1 : 1;
      this.bestRun = Math.max(this.bestRun, this.run); this.lastGoal = this.t;
    } else this.run = 0;
    this.emit('goal', { by, value, x: this.puck.x, y: this.puck.y, run: this.run });
    if (this.ot || this.score[by] >= FIRST_TO) this.end(); else this.serve(1 - by);
  }
  end() { this.over = true; this.emit('end'); }
  free(x, y, gap) {
    if (Math.hypot(x - this.puck.x, y - this.puck.y) < gap) return false;
    return this.m.every(m => Math.hypot(x - m.x, y - m.y) > gap);
  }
  placePortals() {
    const { W, H } = this;
    for (let n = 0; n < 400; n++) {
      const a = { x: rand(70, W - 70), y: rand(H * .24, H * .48) }, b = { x: rand(70, W - 70), y: rand(H * .52, H * .76) };
      if (Math.hypot(a.x - b.x, a.y - b.y) < Math.min(W, H) * .42) continue;
      if (n < 300 && (!this.free(a.x, a.y, 60) || !this.free(b.x, b.y, 60))) continue;
      this.portals = [a, b]; return;
    }
  }
  stepPortals() {
    if (this.nextShift && this.t > this.nextShift) { this.placePortals(); this.nextShift = this.t + 8; this.emit('shift'); }
    if (!this.portals.length || this.t < this.portalCd) return;
    const p = this.puck;
    this.portals.forEach((a, i) => {
      if (this.t < this.portalCd || Math.hypot(p.x - a.x, p.y - a.y) > 20) return;
      const b = this.portals[1 - i];
      this.emit('warp', { x: a.x, y: a.y, x2: b.x, y2: b.y });
      p.x = b.x; p.y = b.y;
      const s = Math.hypot(p.vx, p.vy);
      if (s < 120) { p.vx = p.vx / (s || 1) * 120; p.vy = p.vy / (s || 1) * 120 || 120; }
      this.portalCd = this.t + .55;
    });
  }
  stepBonus() {
    const p = this.puck, b = this.bonus;
    if (!b) {
      if (this.t < this.nextBonus) return;
      for (let n = 0; n < 60; n++) {
        const x = rand(70, this.W - 70), y = rand(this.H * .3, this.H * .7);
        if (!this.free(x, y, 60) || this.portals.some(q => Math.hypot(q.x - x, q.y - y) < 60)) continue;
        this.bonus = { x, y, type: pick(['DOUBLE', 'SLOW', 'MEGA']), until: this.t + 9 }; return;
      }
      return;
    }
    if (this.t > b.until) { this.bonus = null; this.nextBonus = this.t + 5; return; }
    if (this.last < 0 || Math.hypot(p.x - b.x, p.y - b.y) > p.r + 15) return;
    const f = this.fx[this.last];
    if (b.type === 'DOUBLE') f.double = this.t + 8;
    if (b.type === 'SLOW') f.slow = this.t + 5;
    if (b.type === 'MEGA') f.mega = this.t + 7;
    this.emit('bonus', { by: this.last, kind: b.type, x: b.x, y: b.y });
    this.bonus = null; this.nextBonus = this.t + 10;
  }
  step(dt = STEP) {
    if (this.over) return;
    this.t += dt;
    if (this.brain) this.brain.forEach(b => b && b.think(dt));
    this.moveMallet(0, dt); this.moveMallet(1, dt);
    if (this.t < this.freeze) return;
    const p = this.puck;
    const toward = p.vy > 0 ? 0 : 1, k = this.t < this.fx[toward].slow ? .6 : 1;  // „încetinire”: pucul vine mai lent spre cine are bonusul
    if (p.spin) {
      const a = p.spin * dt, c = Math.cos(a), s = Math.sin(a), vx = p.vx;
      p.vx = vx * c - p.vy * s; p.vy = vx * s + p.vy * c;
      p.spin *= Math.exp(-1.3 * dt);
    }
    p.x += p.vx * dt * k; p.y += p.vy * dt * k;
    const drag = Math.exp(-ARENAS[this.arena].drag * dt);
    p.vx *= drag; p.vy *= drag;
    this.strike(0); this.strike(1);
    this.limit(this.cap(this.last));
    this.walls();
    if (this.over || this.t < this.freeze) return;
    for (const m of this.m) {                    // pucul prins la perete împinge maleta, nu intră în ea
      const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy) || 1, o = p.r + m.r - d;
      if (o > .5) { m.x += dx / d * o; m.y += dy / d * o; }
    }
    this.stepPortals(); this.stepBonus();
    const h = p.y > this.H / 2 ? 0 : 1;
    if (h !== this.half) { this.half = h; this.halfT = 0; }
    else if ((this.halfT += dt) > 7) { this.emit('seven'); this.serve(1 - h); }
    if (!this.ot && !this.demo && (this.left -= dt) <= 0) {
      this.left = 0;
      if (this.score[0] === this.score[1]) { this.ot = true; this.emit('overtime'); this.serve(0); } else this.end();
    }
  }
}

/* ───────── 5 · AI: gândește la intervale, cu eroare de ochire. side 1 = sus, 0 = jos (oglindit) ───────── */
class Brain {
  constructor(sim, side, level, style = 'balanced', defendOnly = false) {
    Object.assign(this, { sim, side, level: { ...level }, style, defendOnly, wait: 0, aimX: 0, off: 0, bank: false, dashAt: 2 });
    const L = this.level;
    if (style === 'fast') { L.speed *= 1.25; L.accel *= 1.3; L.err *= 1.25; }
    if (style === 'defense') { L.speed *= 1.05; L.err *= .8; }
    if (style === 'boss') { L.speed *= 1.2; L.accel *= 1.3; L.err *= .7; L.react *= .85; }
    this.speedNow = L.speed;
  }
  think(dt) {
    if ((this.wait -= dt) > 0) return;
    const { sim: s, level: L } = this, flip = y => this.side ? y : s.H - y;
    this.wait = L.react * rand(.8, 1.2);
    const p = { x: s.puck.x, y: flip(s.puck.y), vx: s.puck.vx, vy: this.side ? s.puck.vy : -s.puck.vy };
    const me = { x: s.m[this.side].x, y: flip(s.m[this.side].y) };
    const mid = s.W / 2, home = s.H * { fast: .2, defense: .12 }[this.style] || s.H * .15;
    let x, y; this.speedNow = L.speed;
    if (this.seen !== s.shots) {                 // citește greșit fiecare lovitură o singură dată; în prelungiri obosește
      this.seen = s.shots; this.miss = (rand(-1, 1) + rand(-1, 1)) * L.err * (s.ot ? 1 + (s.t - MATCH_S) / 40 : 1);
    }
    if (s.t < s.freeze && Math.random() < .5) { this.aimX = rand(-62, 62); this.bank = Math.random() < (this.style === 'tricky' ? .55 : this.style === 'boss' ? .35 : .15); }
    const px = p.x + p.vx * L.react * .6, py = p.y + p.vy * L.react * .6;
    if (p.vy < -140 && p.y > me.y) {             // vine spre poartă: interceptează, cu ricoșeuri
      const time = (p.y - home) / -p.vy, lo = WALL + PUCK_R, span = s.W - 2 * lo;
      let u = (p.x + p.vx * time - lo) % (2 * span); if (u < 0) u += 2 * span;
      x = lo + (u > span ? 2 * span - u : u) + this.miss;
      x = clamp(x, s.g1 - 10, s.g2 + 10); y = home;
    } else if (py < s.H / 2 + 4 && !this.defendOnly && s.t > s.freeze) {  // e la mine: atacă
      let gx = mid + this.aimX;
      if (this.bank) gx = px < mid ? -gx : 2 * s.W - gx;
      let dx = gx - px, dy = s.H - py; const d = Math.hypot(dx, dy); dx /= d; dy /= d;
      const reach = MALLET_R + PUCK_R;
      if (me.y > py - 4) {                       // pucul a rămas în spate: ocolește-l, fără autogol
        x = px + (me.x >= px ? 1 : -1) * (reach + 14); y = py - reach;
      } else {
        const bx = px - dx * (reach + 12), by = py - dy * (reach + 12);
        const off = Math.abs((me.x - px) * dy - (me.y - py) * dx);
        if (off < 12 + L.err * .3) {
          x = px + dx * 40 + rand(-L.err, L.err) * .25; y = py + dy * 40; this.speedNow = L.speed * 1.5;
          if ((this.style === 'boss' || this.style === 'fast') && s.t > this.dashAt && Math.hypot(me.x - px, me.y - py) < 110) { s.lunge(this.side); this.dashAt = s.t + 3; }
          this.aimX = rand(-62, 62);
        } else { x = bx; y = by; }
      }
    } else { x = mid + (p.x - mid) * .35 + rand(-L.err, L.err) * .3; y = home; }
    s.target[this.side] = { x, y: flip(y) };
  }
}

/* ───────── 6 · Desen ───────── */
class Painter {
  constructor(canvas) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.base = document.createElement('canvas');
    this.parts = []; this.trail = []; this.shake = 0; this.flash = 0; this.key = '';
  }
  fit(W, H, boxW, boxH) {
    const s = Math.max(.1, Math.min(boxW / W, boxH / H)), dpr = clamp(devicePixelRatio || 1, 1, 2.5);
    this.W = W; this.H = H; this.k = s * dpr;
    this.c.width = Math.round(W * this.k); this.c.height = Math.round(H * this.k);
    this.c.style.width = W * s + 'px'; this.c.style.height = H * s + 'px'; this.key = '';
  }
  table(arena, hi, top) {
    const key = arena + hi + top; if (this.key === key) return; this.key = key;
    const a = ARENAS[arena], { W, H } = this, b = this.base; b.width = this.c.width; b.height = this.c.height;
    const g = b.getContext('2d'); g.scale(this.k, this.k);
    const g1 = (W - GOAL_W) / 2, line = hi ? '#fff' : a.line;
    const rail = g.createLinearGradient(0, 0, W, H);
    rail.addColorStop(0, a.rail); rail.addColorStop(.5, a.railDark); rail.addColorStop(1, a.rail);
    g.fillStyle = hi ? '#fff' : rail; g.beginPath(); g.roundRect(0, 0, W, H, 26); g.fill();
    g.fillStyle = '#05070f'; g.fillRect(g1, 0, GOAL_W, WALL + 2); g.fillRect(g1, H - WALL - 2, GOAL_W, WALL + 2);
    const sf = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, Math.max(W, H) * .62);
    sf.addColorStop(0, a.surface[0]); sf.addColorStop(1, a.surface[1]);
    g.save(); g.beginPath(); g.rect(WALL, WALL, W - 2 * WALL, H - 2 * WALL); g.clip();
    g.fillStyle = hi ? (arena === 'ice' ? '#fff' : '#000') : sf; g.fillRect(0, 0, W, H);
    if (!hi) {                                  // orificiile de aer ale mesei
      g.fillStyle = a.hole;
      for (let y = WALL + 10; y < H - WALL; y += 17) for (let x = WALL + 10; x < W - WALL; x += 17) { g.beginPath(); g.arc(x, y, 1.5, 0, 7); g.fill(); }
    }
    g.strokeStyle = hi && arena === 'ice' ? '#000' : line; g.lineWidth = 4; g.globalAlpha = hi ? 1 : .75;
    const arc = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
    g.beginPath(); g.moveTo(WALL, H / 2); g.lineTo(W - WALL, H / 2); g.stroke();
    arc(W / 2, H / 2, 56);
    g.lineWidth = 3; g.globalAlpha *= .7;
    arc(W / 2, WALL, GOAL_W * .62); arc(W / 2, H - WALL, GOAL_W * .62);
    g.restore();
    g.lineWidth = 4;                             // culoarea porții = a cui e
    for (const [y, c] of [[WALL, top], [H - WALL, '#3f7bff']]) { g.strokeStyle = c; g.beginPath(); g.moveTo(g1, y); g.lineTo(g1 + GOAL_W, y); g.stroke(); }
  }
  burst(x, y, n, color, v = 200) {
    if (this.calm) return;
    for (let i = 0; i < n && this.parts.length < 160; i++) {
      const a = rand(0, 6.28), s = rand(.2, 1) * v;
      this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(.25, .6), color, r: rand(1.5, 4) });
    }
  }
  disc(m, color, i, sim) {
    const g = this.x, r = m.r;
    g.fillStyle = '#0006'; g.beginPath(); g.arc(m.x, m.y + 5, r, 0, 7); g.fill();
    g.fillStyle = color; g.beginPath(); g.arc(m.x, m.y, r, 0, 7); g.fill();
    g.fillStyle = '#0000003d'; g.beginPath(); g.arc(m.x, m.y, r * .74, 0, 7); g.fill();
    g.fillStyle = color; g.beginPath(); g.arc(m.x, m.y - 2, r * .48, 0, 7); g.fill();
    g.fillStyle = '#ffffff73'; g.beginPath(); g.arc(m.x - 3, m.y - 6, r * .2, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 2;      // semn propriu, nu doar culoare: inel plin jos, liniuțe sus
    g.setLineDash(i ? [6, 6] : []); g.beginPath(); g.arc(m.x, m.y, r - 1, 0, 7); g.stroke(); g.setLineDash([]);
    if (m.power > .08) {
      g.strokeStyle = m.power > .35 ? '#fff' : '#ffffff80'; g.lineWidth = 4; g.beginPath();
      g.arc(m.x, m.y, r + 6, -1.57, -1.57 + 6.283 * m.power / sim.maxPower(i)); g.stroke();
    }
  }
  draw(sim, dt, o) {
    const g = this.x, a = ARENAS[sim.arena], p = sim.puck, now = sim.t;
    this.calm = o.calm; this.table(sim.arena, o.hi, sim.color || '#ffd21f');
    this.shake = Math.max(0, this.shake - dt * 30); this.flash = Math.max(0, this.flash - dt * 2);
    const sx = o.calm ? 0 : rand(-1, 1) * this.shake, sy = o.calm ? 0 : rand(-1, 1) * this.shake;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.c.width, this.c.height); g.drawImage(this.base, 0, 0);
    g.setTransform(this.k, 0, 0, this.k, sx * this.k, sy * this.k);
    if (this.flash && !o.calm) { g.globalAlpha = this.flash * .35; g.fillStyle = this.flashC; g.fillRect(WALL, WALL, this.W - 2 * WALL, this.H - 2 * WALL); g.globalAlpha = 1; }

    sim.portals.forEach((q, i) => {
      const c = i ? '#ff7bf2' : '#35e6ff', soon = sim.nextShift && sim.nextShift - now < 1.5, spin = o.calm ? 0 : now * 3;
      g.globalAlpha = soon && !o.calm ? .45 + .4 * Math.sin(now * 18) : 1;
      g.fillStyle = '#05070f'; g.beginPath(); g.arc(q.x, q.y, 20, 0, 7); g.fill();
      g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(q.x, q.y, 20, 0, 7); g.stroke();
      g.lineWidth = 3; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(q.x, q.y, 12, spin + k * 2.09, spin + k * 2.09 + 1.2); g.stroke(); }
      g.globalAlpha = 1;
    });
    if (sim.bonus) {
      const b = sim.bonus, c = { DOUBLE: '#ff5a6e', SLOW: '#2fb7ff', MEGA: '#ffb01f' }[b.type];
      g.globalAlpha = b.until - now < 2 && !o.calm ? .55 + .45 * Math.sin(now * 14) : 1;
      g.fillStyle = c; g.beginPath(); g.arc(b.x, b.y, 17, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = g.strokeStyle = '#0a0e1d'; g.lineCap = 'round';
      if (b.type === 'DOUBLE') { g.font = '800 17px "Saira Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('×2', b.x, b.y + 1); }
      if (b.type === 'SLOW') { g.lineWidth = 2.5; g.beginPath(); g.arc(b.x, b.y, 8, 0, 7); g.moveTo(b.x, b.y - 5); g.lineTo(b.x, b.y); g.lineTo(b.x + 4, b.y + 2); g.stroke(); }
      if (b.type === 'MEGA') { g.beginPath(); [[2, -10], [-6, 2], [-1, 2], [-2, 10], [6, -2], [1, -2]].forEach(([x, y]) => g.lineTo(b.x + x, b.y + y)); g.fill(); }
      g.lineCap = 'butt'; g.globalAlpha = 1;
    }
    if (now < sim.shield) {
      const y = this.H - WALL; g.strokeStyle = sim.shield - now < .6 ? '#7dffd899' : '#7dffd8'; g.lineWidth = 9; g.lineCap = 'round';
      g.beginPath(); g.moveTo(sim.g1 + 4, y); g.lineTo(sim.g2 - 4, y); g.stroke(); g.lineCap = 'butt';
    }
    // urma pucului: arată viteza și curba
    this.trail.push({ x: p.x, y: p.y }); if (this.trail.length > 14) this.trail.shift();
    if (!o.calm) for (let i = 1; i < this.trail.length; i++) {
      const q = this.trail[i - 1], r = this.trail[i]; if (Math.hypot(q.x - r.x, q.y - r.y) > 60) continue;
      g.globalAlpha = i / this.trail.length * .5; g.strokeStyle = Math.abs(p.spin) > 1.2 ? '#ff5fe0' : a.glow; g.lineWidth = i / this.trail.length * p.r * 1.7;
      g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(r.x, r.y); g.stroke();
    }
    g.globalAlpha = 1; g.lineCap = 'butt';
    g.fillStyle = '#0006'; g.beginPath(); g.arc(p.x, p.y + 3, p.r, 0, 7); g.fill();
    g.fillStyle = o.hi ? (sim.arena === 'ice' ? '#000' : '#fff') : a.puck; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
    g.strokeStyle = a.glow; g.lineWidth = 2.5; g.beginPath(); g.arc(p.x, p.y, p.r * .62, 0, 7); g.stroke();
    if (now < sim.freeze && !sim.over) { g.strokeStyle = sim.arena === 'ice' ? '#14233d' : '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, p.r + 8, -1.57, -1.57 + 6.283 * (sim.freeze - now) / .7); g.stroke(); }

    this.disc(sim.m[1], sim.color || '#ffd21f', 1, sim); this.disc(sim.m[0], '#3f7bff', 0, sim);
    if (now < sim.curve) { g.strokeStyle = '#ff5fe0'; g.lineWidth = 4; g.beginPath(); g.arc(sim.m[0].x, sim.m[0].y, MALLET_R + 13, now * 6, now * 6 + 4); g.stroke(); }
    this.parts = this.parts.filter(q => (q.life -= dt) > 0);
    for (const q of this.parts) { q.x += q.vx * dt; q.y += q.vy * dt; g.globalAlpha = Math.min(1, q.life * 3); g.fillStyle = q.color; g.beginPath(); g.arc(q.x, q.y, q.r, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
}

/* ───────── 7 · Sunet sintetizat ───────── */
const Sound = {
  ctx: null, out: null, last: 0,
  wake() {
    try {
      if (!this.ctx) { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.out = this.ctx.createGain(); this.out.connect(this.ctx.destination); }
      this.ctx.resume(); this.level();
    } catch { /* fără sunet */ }
  },
  level() { if (this.out) this.out.gain.value = save.opt.sound ? save.opt.volume : 0; },
  tone(f, d, type = 'sine', v = .2, to = f, delay = 0) {
    if (!this.ctx || !save.opt.sound) return;
    const t = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + d);
  },
  hit(v, power) { const k = clamp(v / 900, .15, 1); this.tone(500 + 500 * k, .06, 'triangle', .35 * k, 180); if (power) this.tone(160, .14, 'square', .12, 60); },
  wall(v) { const n = performance.now(); if (n - this.last < 30) return; this.last = n; this.tone(260, .05, 'triangle', .22 * clamp(v / 700, .1, 1), 130); },
  tune(notes, gap = .09) { notes.forEach((f, i) => this.tone(f, .22, 'triangle', .22, f, i * gap)); }
};

/* ───────── 8 · Interfață ───────── */
const $ = id => document.getElementById(id);
const save = loadSave();
const app = $('app'), canvas = $('game'), stage = $('stage'), root = document.documentElement;
const paint = new Painter(canvas);
let sim, screen = 'menu', acc = 0, prev = 0, kb = new Set(), held = 0, hotShown = false;

const tr = (k, ...a) => (TEXT[k] ? TEXT[k][save.lang] : k).replace(/\{(\d)\}/g, (_, i) => a[i]);
const say = s => { $('live').textContent = ''; requestAnimationFrame(() => { $('live').textContent = s; }); };
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* ignoră */ } };
const starText = n => n === 1 ? tr('star1') : tr('stars', n);
function toast(s, small) { const e = $('toast'); e.textContent = s; e.style.scale = small ? .6 : 1; e.classList.remove('show'); void e.offsetWidth; e.classList.add('show'); }
const buzz = n => { if (save.opt.vibrate && navigator.vibrate) try { navigator.vibrate(n); } catch { /* ignoră */ } };

/* cifre cu 7 segmente, ca tabela de la o masă adevărată */
const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
const PATH = { a: 'M4 2H16', b: 'M18 4V16', c: 'M18 20V32', d: 'M4 34H16', e: 'M2 20V32', f: 'M2 4V16', g: 'M4 18H16' };
function led(el, str) {
  if (el.dataset.v === str) return; el.dataset.v = str;
  el.innerHTML = '<span class="sr">' + str + '</span>' + [...str].map(ch => ch === ':'
    ? '<svg viewBox="0 0 6 36" aria-hidden="true"><path d="M3 11v2M3 23v2" stroke="currentColor" stroke-width="4"/></svg>'
    : '<svg viewBox="0 0 20 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round">' + Object.keys(PATH).map(s => `<path d="${PATH[s]}"${SEG[ch].includes(s) ? '' : ' class="off"'}/>`).join('') + '</svg>').join('');
}

/* adversari și ligă: 0 = tu, 1–4 boții, 5 = boss */
const TEAMS = [null, ...BOTS, BOSS];
const isBoss = () => save.round % 3 === 0;
function pairs(day) { const o = [0, 1, 2, 3, 4].map(i => 1 + (i + day) % 5); return [[0, o[0]], [o[1], o[4]], [o[2], o[3]]]; }
const foe = () => save.mode === 'versus' ? TEAMS[save.foe] : save.mode === 'league' ? TEAMS[pairs(save.league.day)[0][1]] : isBoss() ? BOSS : BOTS[(save.round - 1) % 4];
function book(a, b, ga, gb, ot) {
  const T = save.league.table, A = T[a], B = T[b]; A.p++; B.p++; A.gf += ga; A.ga += gb; B.gf += gb; B.ga += ga;
  const [w, l] = ga > gb ? [A, B] : [B, A]; w.pts += ot ? 2 : 3; l.pts += ot ? 1 : 0;
}
const duelRecord = () => save.vs[save.foe] || [0, 0];      // [victorii, înfrângeri] cu adversarul ales
const modeLabel = () => save.mode === 'duel' || save.mode === 'versus' ? tr(save.mode) : save.mode === 'league' ? tr('day', save.league.day + 1) : tr('round', save.round);
const ranking = () => save.league.table.map((t, i) => ({ ...t, i, gd: t.gf - t.ga })).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || a.i - b.i);

function boardSize() { const r = stage.getBoundingClientRect(); return r.height > r.width ? { W: 440, H: 720 } : { W: 720, H: 440 }; }
function fit() { const r = stage.getBoundingClientRect(); if (sim && r.width > 20 && r.height > 20) paint.fit(sim.W, sim.H, r.width, r.height); }

function demo() {
  sim = new Sim({ ...boardSize(), arena: save.arena, variant: save.variant, demo: true, color: foe().color });
  sim.brain = [new Brain(sim, 0, LEVELS.hard), new Brain(sim, 1, LEVELS.hard, 'tricky')]; paint.trail = []; fit();
}
function setScreen(s) { screen = app.dataset.screen = s; }
function openMenu() { closeAll(); setScreen('menu'); renderMenu(); demo(); }
function start() {
  closeAll(); Sound.wake(); setScreen('play');
  if (save.mode === 'league' && save.league.day > 4) save.league = { season: save.league.season + 1, day: 0, table: newTable() };
  const duel = save.mode === 'duel', bot = foe();
  root.dataset.abilities = duel ? 'off' : 'on';
  sim = new Sim({ ...boardSize(), arena: save.arena, variant: save.variant, up: duel ? {} : save.upgrades, duel, color: duel ? '#ffd21f' : bot.color });
  sim.brain = [null, null];
  if (!duel) {
    const L = { ...LEVELS[save.diff] }, boost = Math.min(1.35, 1 + .03 * (save.mode === 'league' ? (save.league.season - 1) * 2 : save.mode === 'versus' ? 0 : save.round - 1));
    L.speed *= boost; L.accel *= boost;
    sim.brain[1] = new Brain(sim, 1, L, bot.style);
    if (save.opt.assist) sim.brain[0] = new Brain(sim, 0, { ...LEVELS.hard, react: .1, err: 34 }, 'balanced', true);
  }
  paint.trail = []; paint.parts = []; acc = 0; hotShown = false; kb.clear(); ptr.clear();
  $('oppName').textContent = duel ? tr('p2') : bot.name; $('oppName').parentElement.style.color = sim.color;
  $('meName').textContent = duel ? tr('p1') : tr('you');
  $('roundLabel').textContent = modeLabel();
  hud(); requestAnimationFrame(fit); canvas.focus({ preventScroll: true });
  toast(duel ? tr('faceoff') : bot.name, true); say(duel ? tr('faceoff') : bot.name);
}

function finish() {
  const [me, op] = sim.score, won = me > op, list = [], duel = sim.duel;
  let next = tr('retry');
  if (!duel) {
    let stars = 0;
    if (won) {
      save.wins++; save.streak++; stars++; list.push(tr('rWin'));
      if (foe() === BOSS && save.mode !== 'league') { stars += 2; list.push(tr('rBoss')); }
      if (!op) { stars++; list.push(tr('rClean')); }
      if (save.streak % 3 === 0) { save.medals++; list.push(tr('rMedal')); }
    } else { save.losses++; save.streak = 0; }
    if (sim.bestRun >= 3) { stars++; list.push(tr('rCombo', sim.bestRun)); }
    if (save.mode === 'career') {
      if (won) { save.round++; next = tr('nextRound'); } else list.push(tr('rRetry', save.round));
    } else if (save.mode === 'versus') {
      const [w, l] = duelRecord(); save.vs[save.foe] = won ? [w + 1, l] : [w, l + 1];
      list.push(tr('h2h', foe().name, ...save.vs[save.foe]));
    } else {
      const day = pairs(save.league.day); book(0, day[0][1], me, op, sim.ot);
      for (const [a, b] of day.slice(1)) {        // celelalte meciuri: forța crește cu numărul echipei
        let x = 0, y = 0; while (x < 7 && y < 7 && x + y < 9) Math.random() < (a + 3) / (a + b + 6) ? x++ : y++;
        book(a, b, x, y, false);
      }
      save.league.day++; next = tr('nextDay');
      if (save.league.day > 4) {
        const place = ranking().findIndex(r => r.i === 0) + 1; next = tr('newSeason');
        if (place === 1) { stars += 3; save.medals++; list.push(tr('rChamp')); } else list.push(tr('rPlace', place));
      }
    }
    save.stars += stars; persist();
  }
  $('resultT').textContent = duel ? tr('winner', tr(won ? 'p1' : 'p2')) : tr(won ? 'win' : 'lose');
  $('resultScore').textContent = me + ' – ' + op;
  $('resultList').replaceChildren(...list.map(s => Object.assign(document.createElement('li'), { textContent: s })));
  $('nextBtn').textContent = next; $('resultShop').hidden = duel;
  Sound.tune(won || duel ? [523, 659, 784, 1047] : [392, 330, 262], .13);
  setTimeout(() => { if (screen === 'play' && sim.over) open('resultDlg'); }, 900);
}

/* evenimentele simulării → sunet, efecte, anunțuri */
function handle(e) {
  const quiet = screen === 'menu';
  if (e.type === 'hit') { paint.burst(e.x, e.y, e.power ? 12 : 4, e.i ? sim.color : '#8fb3ff', 120 + 180 * e.power); if (!quiet) { Sound.hit(e.v, e.power); if (e.power > .5) paint.shake = 4; if (!e.i) buzz(e.power ? 18 : 8); } }
  if (e.type === 'wall') { if (e.v > 250) paint.burst(e.x, e.y, 4, ARENAS[sim.arena].rail, 120); if (!quiet) Sound.wall(e.v); }
  if (e.type === 'goal') { paint.burst(e.x, clamp(e.y, WALL, sim.H - WALL), 40, e.by ? sim.color : '#5e92ff', 380); paint.trail = []; paint.flash = 1; paint.flashC = e.by ? sim.color : '#3f7bff'; }
  if (e.type === 'warp') { paint.trail = []; paint.burst(e.x, e.y, 10, '#35e6ff'); paint.burst(e.x2, e.y2, 10, '#ff7bf2'); if (!quiet) Sound.tone(380, .16, 'sine', .22, 1100); }
  if (quiet) return;
  if (e.type === 'goal') {
    paint.shake = 10; buzz([30, 40, 60]);
    const mine = e.by === 0, label = !mine && !sim.duel ? tr('conceded') : e.value > 1 ? tr('goal2') : !sim.duel && e.run >= 3 ? tr('combo', e.run) : tr('goal');
    toast(label, label.length > 9); say(label + ' ' + tr('scoreSay', sim.score[0], sim.score[1]));
    Sound.tune(mine || sim.duel ? [660, 880] : [300, 220]);
  }
  if (e.type === 'ability') Sound.tone({ dash: 300, curve: 420, shield: 520 }[e.k], .15, 'sawtooth', .08, 800);
  if (e.type === 'bonus') { Sound.tune([700, 940], .06); if (e.by === 0 || sim.duel) { toast(tr(e.kind), true); say(tr(e.kind)); } paint.burst(e.x, e.y, 16, '#fff'); }
  if (e.type === 'saved') { Sound.tone(700, .2, 'sine', .25, 350); toast(tr('saved'), true); paint.burst(e.x, e.y, 14, '#7dffd8'); }
  if (e.type === 'overtime' || e.type === 'seven' || e.type === 'shift') { toast(tr(e.type), true); say(tr(e.type)); Sound.tone(500, .15, 'triangle', .15, 650); if (e.type !== 'shift') paint.trail = []; }
  if (e.type === 'end') finish();
}

function hud() {
  led($('meScore'), String(sim.score[0])); led($('oppScore'), String(sim.score[1]));
  const s = Math.ceil(sim.left); led($('clock'), Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'));
  const hot = s <= 10 && !sim.ot; if (hot !== hotShown) { hotShown = hot; $('clock').parentElement.classList.toggle('hot', hot); }
  if (sim.ot && $('roundLabel').textContent !== tr('overtime')) $('roundLabel').textContent = tr('overtime');
  for (const k of ['dash', 'curve', 'shield']) { const b = $(k + 'Btn'), r = sim.ready(k); b.style.setProperty('--ready', r.toFixed(2)); const d = String(r < 1); if (b.getAttribute('aria-disabled') !== d) b.setAttribute('aria-disabled', d); }
}

/* control: tastatură + mai multe degete */
const ptr = new Map();
const down = (...c) => c.some(k => kb.has(k));
function keyboard(dt) {
  const move = (i, l, r, u, d) => {
    if (sim.brain[i]) return; const x = down(...r) - down(...l), y = down(...d) - down(...u); if (!x && !y) return;
    const m = sim.m[i], n = Math.hypot(x, y), reach = 18 + Math.min(30, held * 110); sim.target[i] = { x: m.x + x / n * reach, y: m.y + y / n * reach };
  };
  held = kb.size ? held + dt : 0;
  const A = [['ArrowLeft'], ['ArrowRight'], ['ArrowUp'], ['ArrowDown']], B = [['KeyA'], ['KeyD'], ['KeyW'], ['KeyS']];
  if (sim.duel) { move(0, ...A); move(1, ...B); } else move(0, ...A.map((k, i) => k.concat(B[i])));
}
function aim(e, i) {
  if (screen !== 'play' || sim.brain[i]) return;
  const r = canvas.getBoundingClientRect(), k = sim.W / r.width, lift = e.pointerType === 'touch' ? 34 * (i ? 1 : -1) : 0;
  sim.target[i] = { x: (e.clientX - r.left) * k, y: (e.clientY - r.top + lift) * k };
}
canvas.addEventListener('pointerdown', e => {
  if (screen !== 'play') return; Sound.wake();
  const r = canvas.getBoundingClientRect(), i = sim.duel && e.clientY < r.top + r.height / 2 ? 1 : 0;
  ptr.set(e.pointerId, i); try { canvas.setPointerCapture(e.pointerId); } catch { /* ignoră */ } aim(e, i);
});
canvas.addEventListener('pointermove', e => { const i = ptr.get(e.pointerId); if (i !== undefined) aim(e, i); else if (e.pointerType === 'mouse') aim(e, 0); });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { ptr.delete(e.pointerId); });
canvas.addEventListener('contextmenu', e => e.preventDefault());

const isOpen = () => document.querySelector('dialog[open]');
const ability = k => { if (screen === 'play' && !isOpen() && !sim.duel) sim.use(k); };
const pause = () => { if (screen === 'play' && !isOpen() && !sim.over) open('pauseDlg'); };
document.addEventListener('keydown', e => {
  if (screen !== 'play' || isOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
  const c = e.code, onButton = e.target.closest && e.target.closest('button');
  if (/^Arrow|^Key[WASD]$/.test(c)) { kb.add(c); e.preventDefault(); return; }
  if (e.repeat || (onButton && (c === 'Space' || c === 'Enter'))) return;
  const act = { Space: () => ability('dash'), ShiftLeft: () => ability('dash'), ShiftRight: () => ability('dash'), KeyQ: () => ability('curve'), KeyE: () => ability('shield'), KeyP: pause, KeyM: pause, Escape: pause, KeyR: () => { if (!sim.over) { sim.serve(sim.half); toast(tr('faceoff'), true); } } }[c];
  if (act) { e.preventDefault(); act(); }
});
document.addEventListener('keyup', e => {
  if (!kb.delete(e.code) || kb.size || screen !== 'play') return;
  [0, 1].forEach(i => { if (!sim.brain[i] && (i === 0 || sim.duel)) sim.target[i] = { x: sim.m[i].x, y: sim.m[i].y }; });
});
addEventListener('blur', () => { kb.clear(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
for (const k of ['dash', 'curve', 'shield']) {
  $(k + 'Btn').addEventListener('pointerdown', e => { e.preventDefault(); ability(k); });
  $(k + 'Btn').addEventListener('click', e => { if (e.detail === 0) ability(k); });  // tastatură și cititoare de ecran
}

/* dialoguri */
function open(id) {
  kb.clear(); if (id === 'shopDlg') renderShop(); if (id === 'leagueDlg') renderLeague();
  if (!$(id).open) $(id).showModal();
}
function closeAll() { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    ({ close: () => d.close(), resume: () => d.close(), restart: start, next: start, menu: openMenu, settings: () => open('settingsDlg'), help: () => open('helpDlg'), shop: () => open('shopDlg') })[b.dataset.act]();
  });
  d.addEventListener('close', () => { prev = 0; if (screen === 'play' && !isOpen()) canvas.focus({ preventScroll: true }); if (d.id === 'shopDlg' && screen === 'menu') renderMenu(); });
});
$('resultDlg').addEventListener('cancel', e => { e.preventDefault(); openMenu(); });

function renderShop() {
  $('shopStars').textContent = starText(save.stars);
  $('shopList').innerHTML = UPGRADES.map(u => {
    const l = save.upgrades[u.id] || 0, full = l >= u.max, cost = u.cost + l;
    return `<li><div><b>${u.name[save.lang]}</b><small>${u.desc[save.lang]}</small><div class="pips" role="img" aria-label="${l}/${u.max}">${Array.from({ length: u.max }, (_, i) => `<u class="${i < l ? 'on' : ''}"></u>`).join('')}</div></div><button type="button" data-buy="${u.id}" aria-label="${u.name[save.lang]}: ${full ? tr('max') : starText(cost)}" ${full || cost > save.stars ? 'disabled' : ''}>${full ? tr('max') : tr('buy', cost)}</button></li>`;
  }).join('');
}
$('shopList').addEventListener('click', e => {
  const b = e.target.closest('[data-buy]'); if (!b) return;
  const u = UPGRADES.find(x => x.id === b.dataset.buy), l = save.upgrades[u.id] || 0, cost = u.cost + l;
  if (l >= u.max || cost > save.stars) return;
  save.stars -= cost; save.upgrades[u.id] = l + 1; persist(); renderShop(); Sound.wake(); Sound.tune([520, 780], .07);
  say(u.name[save.lang] + ' ' + (l + 1) + '/' + u.max);
  const again = $('shopList').querySelector(`[data-buy="${u.id}"]:not(:disabled)`); (again || $('shopDlg').querySelector('[data-act]')).focus();
});
function renderLeague() {
  $('leagueT').textContent = tr('season', save.league.season);
  $('leagueHead').innerHTML = `<tr><th>${tr('team')}</th><th>${tr('played')}</th><th>${tr('gd')}</th><th>${tr('pts')}</th></tr>`;
  $('leagueBody').innerHTML = ranking().map((r, n) => `<tr class="${r.i ? '' : 'us'}"><td>${n + 1}. ${r.i ? TEAMS[r.i].name : tr('you')}</td><td>${r.p}</td><td>${r.gd > 0 ? '+' : ''}${r.gd}</td><td><b>${r.pts}</b></td></tr>`).join('');
}

/* meniu */
const GROUPS = { mode: ['career', 'league', 'versus', 'duel'], foe: ['1', '2', '3', '4', '5'], arena: ['neon', 'ice', 'lava'], variant: ['classic', 'portal', 'chaos'], diff: ['easy', 'normal', 'hard'] };
function renderSegs() {
  for (const g in GROUPS) $(g + 'Seg').innerHTML = GROUPS[g].map(v => `<label><input type="radio" name="${g}" value="${v}" ${save[g] === v ? 'checked' : ''}><span>${g === 'foe' ? TEAMS[v].name : tr(v)}</span></label>`).join('');
}
function renderMenu() {
  const m = save.mode, ended = save.league.day > 4;
  root.dataset.arena = save.arena;
  $('diffField').hidden = m === 'duel'; $('foeField').hidden = m !== 'versus';
  $('nextUp').textContent = m === 'duel' ? tr('duelUp') : m === 'versus' ? tr('h2h', foe().name, ...duelRecord()) : m === 'league' ? ended ? tr('newSeason') : tr('nextUp', tr('day', save.league.day + 1), foe().name) : tr('nextUp', tr('round', save.round), foe().name);
  $('menuStars').textContent = '★ ' + save.stars;
  $('stats').textContent = tr('stats', save.wins, save.losses, save.streak, save.medals);
}
$('menu').addEventListener('change', e => { if (GROUPS[e.target.name]) { save[e.target.name] = e.target.value; persist(); renderMenu(); demo(); } });
$('menu').addEventListener('submit', e => { e.preventDefault(); start(); });
$('shopBtn').onclick = () => open('shopDlg'); $('leagueBtn').onclick = () => open('leagueDlg'); $('helpBtn').onclick = () => open('helpDlg');
$('settingsBtn').onclick = () => open('settingsDlg'); $('pauseBtn').onclick = pause;
$('soundBtn').onclick = () => { save.opt.sound = !save.opt.sound; Sound.wake(); applyOptions(); persist(); };
$('langBtn').onclick = () => { save.lang = 1 - save.lang; persist(); translate(); };

/* setări și limbă */
function applyOptions() {
  const o = save.opt; root.dataset.contrast = o.contrast ? 'on' : 'off'; root.dataset.motion = o.motion ? 'off' : 'on';
  $('soundBtn').setAttribute('aria-pressed', o.sound); Sound.level();
  $('optSpeed').value = String(o.speed); $('optVolume').value = o.volume;
  $('optAssist').checked = o.assist; $('optContrast').checked = o.contrast; $('optMotion').checked = o.motion; $('optVibrate').checked = o.vibrate;
}
$('settingsDlg').addEventListener('input', () => {
  const o = save.opt; o.speed = +$('optSpeed').value; o.volume = +$('optVolume').value; o.contrast = $('optContrast').checked; o.motion = $('optMotion').checked; o.vibrate = $('optVibrate').checked;
  if (o.assist !== $('optAssist').checked) {
    o.assist = $('optAssist').checked;
    if (screen === 'play' && !sim.duel) sim.brain[0] = o.assist ? new Brain(sim, 0, { ...LEVELS.hard, react: .1, err: 34 }, 'balanced', true) : null;
  }
  applyOptions(); persist();
});
function translate() {
  root.lang = save.lang ? 'en' : 'ro';
  document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = tr(e.dataset.i18n); });
  $('langBtn').textContent = save.lang ? 'RO' : 'EN';
  for (const [id, k] of [['langBtn', 'langL'], ['soundBtn', 'soundL'], ['settingsBtn', 'settings'], ['pauseBtn', 'paused'], ['game', 'canvasL'], ['abilities', 'abil'], ['score', 'scoreL']]) $(id).setAttribute('aria-label', tr(k));
  $('helpList').innerHTML = HELP.map(([t, d]) => `<dt>${t[save.lang]}</dt><dd>${d[save.lang]}</dd>`).join('');
  renderSegs(); renderMenu();
  if (screen === 'play') {
    $('meName').textContent = tr(sim.duel ? 'p1' : 'you'); if (sim.duel) $('oppName').textContent = tr('p2');
    $('roundLabel').textContent = modeLabel();
  }
}

function advance(dt) {
  if (screen === 'play') keyboard(dt);
  acc += dt * (screen === 'play' ? save.opt.speed : .8);
  while (acc >= STEP) { acc -= STEP; sim.step(); if (sim.events.length) { const ev = sim.events; sim.events = []; ev.forEach(handle); } }
}
function loop(now) {
  const dt = prev ? Math.min(.05, (now - prev) / 1000) : 0; prev = now;
  const halted = isOpen() || (screen === 'menu' && save.opt.motion);
  if (!halted) advance(dt);
  if (screen === 'menu' && sim.over) demo();
  if (screen === 'play') hud();
  paint.draw(sim, dt, { calm: save.opt.motion, hi: save.opt.contrast });
  requestAnimationFrame(loop);
}

translate(); applyOptions(); demo();
new ResizeObserver(() => { if (screen === 'menu') { const b = boardSize(); if (b.W !== sim.W) return demo(); } fit(); }).observe(stage);
requestAnimationFrame(loop);
window.homeAirHockey = { Sim, Brain, LEVELS, get sim() { return sim; }, save, start, openMenu, pairs };
})();

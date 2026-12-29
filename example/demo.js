// Made-up week, kept only in this page. It never touches the real plan.
(() => {
  const W = '2027-01-17', day = n => `2027-01-${17 + n}`;
  const S = t => t.split(',').map(x => { const [, a, n, q, u] = x.trim().match(/^(\w) (.+?) ([\d.]+) ?(.*)$/); return { a, n, q: +q, u }; });
  const rec = (name, protein, cuisine, time, kcal, shop) => ({ name, role: 'Main', protein, cuisine, time, serves: 4, kcal, sides: [], shop: S(shop), ing: S(shop).map(x => `${x.q} ${x.u} ${x.n.toLowerCase()}`.replace(/  +/g, ' ')), steps: ['This is only an example, so there are no steps here.'] });
  const recipes = {
    lemon: rec('Lemon chicken and broccoli', 'Chicken', 'American', 40, 800, 'M Chicken thighs 2 lb,P Broccoli 1 lb,P Lemons 2,G Rice 1 bag'),
    taco: rec('Ground beef tacos', 'Beef', 'Mexican', 30, 820, 'M Ground beef 1.5 lb,P Cilantro 1 bunch,P Yellow onion 1,D Cheddar 8 oz,G Corn tortillas 1 bag'),
    salmon: rec('Salmon with asparagus', 'Seafood', 'American', 30, 780, 'M Salmon 1.5 lb,P Asparagus 1 bunch,P Potatoes 4,P Lemons 1'),
    shrimp: rec('Shrimp and spinach pasta', 'Seafood', 'Italian', 25, 790, 'M Shrimp 1 lb,P Spinach 6 oz,P Garlic 4 clove,G Linguine 1 box'),
    chops: rec('Pork chops and apples', 'Pork', 'American', 35, 810, 'M Pork chops 2 lb,P Apples 3,P Yellow onion 1'),
    chili: rec('Bean chili', 'Vegetarian', 'American', 45, 760, 'G Canned black beans 2 can,G Canned tomatoes 1 can,P Yellow onion 1,P Bell peppers 2'),
  };
  const nights = ['lemon', 'lemon', 'taco', 'taco', 'salmon', null, 'shrimp'];
  const seed = () => { const d = { [`weeks/${W}`]: { start: W, main: 'Aldi', second: '', where: {}, prices: {}, deals: [] } }; for (const k in recipes) d['recipes/' + k] = recipes[k]; nights.forEach((n, i) => { d['days/' + day(i)] = n ? { kind: 'dinner', recipe: n, sides: [], by: 'planner' } : { kind: 'out', by: 'planner' }; }); return d; };
  let store = seed(); const subs = [];
  const snap = c => ({ docs: Object.keys(store).filter(k => k.startsWith(c + '/')).map(k => ({ id: k.slice(c.length + 1), data: () => store[k] })), metadata: { fromCache: true } });
  const tell = () => subs.forEach(([c, f]) => f(snap(c)));
  window.demoDay = day(0); window.DINNER_CONFIG = {};
  window.dinnerSync = () => ({ onUser: f => setTimeout(() => f({})), signIn: async () => {}, signOut: async () => {}, onLateError() {}, db: {
    collection: c => ({ onSnapshot(f) { subs.push([c, f]); setTimeout(() => f(snap(c))); return () => {}; } }),
    doc: k => ({ set: async v => { store[k] = v; tell(); }, delete: async () => { delete store[k]; tell(); } }) } });
  addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('days');
    const show = () => { el.innerHTML = '<span>Pretend it’s</span><select id="pretend" aria-label="Pretend day" style="font:inherit;min-height:44px;border-radius:12px;padding:0 10px;color:#1d1a12;background:#fff">' + ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((n, i) => `<option value="${i}" ${day(i) === window.demoDay ? 'selected' : ''}>${n}</option>`).join('') + '</select><button type="button" id="reset" style="color:#1d1a12;background:#fff">Start over</button>'; };
    show();
    el.addEventListener('change', e => { window.demoDay = day(+e.target.value); window.demoDraw(); });
    el.addEventListener('click', e => { if (e.target.id === 'reset') { store = seed(); window.demoDay = day(0); tell(); window.demoDraw(); show(); } });
  });
})();

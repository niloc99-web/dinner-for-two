// Made-up week, kept only in this page. It never touches the real plan.
(() => {
  const W = '2027-01-17', day = n => `2027-01-${17 + n}`;
  const S = t => t.split(',').map(x => { const [, a, n, q, u] = x.trim().match(/^(\w) (.+?) ([\d.]+) ?(.*)$/); return { a, n, q: +q, u }; });
  const rec = (name, protein, cuisine, time, kcal, shop) => ({ name, role: 'Main', protein, cuisine, time, serves: 4, kcal, sides: [], shop: S(shop), ing: S(shop).map(x => `${x.q} ${x.u} ${x.n.toLowerCase()}`.replace(/  +/g, ' ')), steps: ['This is only an example, so there are no steps here.'] });
  const recipes = {
    lemon: rec('Lemon chicken and broccoli', 'Chicken', 'American', 40, 800, 'M Chicken thighs 2 lb,P Broccoli 1 lb,P Lemons 2,G Jasmine rice 1 lb,P Garlic 3 clove'),
    taco: rec('Ground beef tacos', 'Beef', 'Mexican', 30, 820, 'M Ground beef 1.5 lb,P Cilantro 1 bunch,P Yellow onion 1,D Cheddar 8 oz,G Corn tortillas 1 bag'),
    salmon: rec('Salmon with asparagus', 'Seafood', 'American', 30, 780, 'M Salmon 1.5 lb,P Asparagus 1 bunch,P Potatoes 4,P Lemons 1'),
    shrimp: rec('Shrimp and spinach pasta', 'Seafood', 'Italian', 25, 790, 'M Shrimp 1 lb,P Spinach 6 oz,P Garlic 4 clove,G Linguine 1 lb,D Parmesan 2 oz'),
    chops: rec('Pork chops and apples', 'Pork', 'American', 35, 810, 'M Pork chops 2 lb,P Apples 3,P Yellow onion 1'),
    chili: rec('Bean chili', 'Vegetarian', 'American', 45, 760, 'G Canned black beans 2 can,G Canned tomatoes 1 can,P Yellow onion 1,P Bell peppers 2'),
  };
  const pantry = {"Garlic and onions": ["Garlic", "Yellow onion", "White onion", "Shallots", "Ginger"], "Grains and pasta": ["Jasmine rice", "Long grain rice", "Dried pasta", "Spaghetti", "Linguine", "Noodles", "Panko"], "Bread": ["Sandwich bread", "Corn tortillas", "Flour tortillas", "Sandwich buns"], "Fridge basics": ["Eggs", "Butter", "Milk", "Parmesan", "Mayonnaise"], "Spices and dried herbs": ["Salt", "Black pepper", "White pepper", "Garlic powder", "Onion powder", "Paprika", "Smoked paprika", "Chili powder", "Curry powder", "Cumin", "Oregano", "Dried thyme", "Bay leaves", "Red pepper flakes", "Gochugaru", "Cinnamon"], "Oils and sauces": ["Olive oil", "Vegetable oil", "Sesame oil", "Soy sauce", "Fish sauce", "Rice wine", "Apple cider vinegar", "Rice vinegar", "Ketchup", "Hot sauce", "Dijon mustard", "Honey", "Sesame seeds"], "Cans and jars": ["Canned diced tomatoes", "Canned crushed tomatoes", "Tomato paste", "Canned black beans", "Canned kidney beans", "Chicken broth", "Beef broth", "Coconut milk"], "Baking": ["Flour", "White sugar", "Brown sugar", "Cornstarch", "Baking powder", "Vanilla"], "Freezer": ["Frozen peas", "Frozen vegetables", "Backup chicken"], "Household": ["Foil", "Parchment paper", "Paper towels", "Dish soap"]};
  const nights = ['lemon', 'lemon', 'taco', 'taco', 'salmon', null, 'shrimp'];
  const seed = () => { const d = { [`weeks/${W}`]: { start: W, main: 'Aldi', second: '', where: {}, prices: {}, deals: [] } }; for (const k in recipes) d['recipes/' + k] = recipes[k]; const id = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-'); for (const g in pantry) for (const n of pantry[g]) d['pantry/' + id(n)] = { name: n, group: g, low: n === 'Paper towels', by: 'you' }; nights.forEach((n, i) => { d['days/' + day(i)] = n ? { kind: 'dinner', recipe: n, sides: [], by: 'planner' } : { kind: 'out', by: 'planner' }; }); return d; };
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

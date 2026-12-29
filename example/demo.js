// Made-up week, kept only in this page. It never touches the real plan.
(() => {
  const W = '2027-01-17', day = n => `2027-01-${17 + n}`;
  const S = t => t.split(',').map(x => { const [, a, n, q, u] = x.trim().match(/^(\w) (.+?) ([\d.]+) ?(.*)$/); return { a, n, q: +q, u }; });
  const rec = (name, protein, cuisine, time, kcal, shop) => ({ name, role: 'Main', protein, cuisine, time, serves: 4, kcal, sides: [], shop: S(shop), ing: S(shop).map(x => `${x.q} ${x.u} ${x.n.toLowerCase()}`.replace(/  +/g, ' ')), steps: ['This one isn’t written out. Open the lemon chicken, the tacos or the chili to see the style.'] });
  const recipes = {
    lemon: rec('Lemon chicken and broccoli', 'Chicken', 'American', 40, 800, 'M Chicken thighs 2 lb,P Broccoli 1 lb,P Lemons 2,G Jasmine rice 2 cup,P Garlic 1 tbsp'),
    taco: rec('Ground beef tacos', 'Beef', 'Mexican', 30, 820, 'M Ground beef 1.5 lb,P Cilantro 1 bunch,P Yellow onion 1,D Cheddar 8 oz,B Corn tortillas 12,S Chili powder 1,S Cumin 1,S Vegetable oil 1'),
    salmon: rec('Salmon with asparagus', 'Seafood', 'American', 30, 780, 'M Salmon 1.5 lb,P Asparagus 1 bunch,P Potatoes 4,P Lemons 1'),
    shrimp: rec('Shrimp and spinach pasta', 'Seafood', 'Italian', 25, 790, 'M Shrimp 1 lb,P Spinach 6 oz,P Garlic 4 clove,G Linguine 1 lb,D Parmesan 2 oz'),
    chops: rec('Pork chops and apples', 'Pork', 'American', 35, 810, 'M Pork chops 2 lb,P Apples 3,P Yellow onion 1'),
    chili: rec('Bean chili', 'Vegetarian', 'American', 45, 760, 'G Canned black beans 2 can,G Canned diced tomatoes 1 can,P Garlic 2 clove,P Yellow onion 1 cup,P Bell peppers 2,S Chili powder 1,S Cumin 1,S Olive oil 1'),
  };
  // Written out in full: exact amounts, times, and what to look for.
  const full = {
    lemon: [['2 lb boneless, skinless chicken thighs (about 8)', '1 lb broccoli, cut into 1½-inch florets', '2 lemons: zest and 3 tbsp juice from one, the other in wedges', '3 cloves garlic, minced (1 tbsp)', '2 cups jasmine rice (about 1 lb)', '2½ cups water', '3 tbsp olive oil, divided', '2 tsp salt, divided', '½ tsp black pepper'], [
      'Heat the oven to 425°F with a rack in the middle. Put a large rimmed sheet pan inside to heat for 10 minutes.',
      'Rinse 2 cups rice in a strainer for 30 seconds. Put it in a medium pot with 2½ cups water and ½ tsp salt. Bring to a boil over high heat, cover, turn the heat to low and cook 12 minutes. Turn the heat off and leave the lid on for 10 minutes. Look for: no water left at the bottom when you tilt the pot.',
      'While the rice cooks, pat the chicken dry. Toss it in a bowl with 2 tbsp oil, the lemon zest, the garlic, 1 tsp salt and ½ tsp pepper.',
      'Lay the chicken on the hot pan with space between the pieces. Roast 10 minutes. Look for: you hear a sizzle when the chicken goes down.',
      'Toss the broccoli with 1 tbsp oil and ½ tsp salt. Take the pan out, put the broccoli around the chicken and roast 12 minutes more. Look for: dark brown edges on the broccoli, and 165°F in the thickest piece of chicken.',
      'Pour 3 tbsp lemon juice over everything and let the chicken rest 5 minutes. Serve half with half the rice and the lemon wedges. Refrigerate the rest within 2 hours for tomorrow.']],
    taco: [['1½ lb ground beef', '1 yellow onion, diced small (about 1 cup)', '12 corn tortillas', '8 oz cheddar, grated (2 cups)', '1 bunch cilantro, chopped', '1 tbsp vegetable oil', '1 tbsp chili powder', '2 tsp cumin', '1 tsp salt', '½ cup water'], [
      'Heat 1 tbsp oil in a 12-inch skillet over medium-high heat for 2 minutes. Look for: the oil shimmers and slides easily.',
      'Add the onion and cook 5 minutes, stirring every minute. Look for: soft and see-through, with a few brown edges.',
      'Add the beef and press it into one flat layer. Leave it alone for 3 minutes, then break it into small pieces and cook 4 minutes more. Look for: no pink left, and 160°F if you check it.',
      'Tilt the pan and spoon off all but about 1 tbsp of fat. Stir in 1 tbsp chili powder, 2 tsp cumin and 1 tsp salt and cook 1 minute. Look for: the spices smell strong and toasted.',
      'Pour in ½ cup water, turn the heat to medium-low and simmer 5 minutes. Look for: a thick sauce that coats the meat, with no puddle.',
      'Warm the tortillas in a dry pan over medium heat, 30 seconds a side. Look for: they bend without cracking.',
      'Fill 6 tortillas for tonight with half the beef, cheddar and cilantro. Refrigerate the rest of the beef within 2 hours.']],
    chili: [['2 cans (15 oz each) black beans, drained and rinsed', '1 can (14.5 oz) diced tomatoes with their juice', '1 yellow onion, diced (about 1 cup)', '2 bell peppers, cut into ½-inch pieces', '2 cloves garlic, minced (2 tsp)', '2 tbsp olive oil', '2 tbsp chili powder', '2 tsp cumin', '1 tsp salt', '1 cup water'], [
      'Heat 2 tbsp oil in a large pot over medium heat for 2 minutes. Look for: the oil shimmers.',
      'Add the onion and peppers and cook 8 minutes, stirring now and then. Look for: the onion is see-through and the peppers bend easily.',
      'Add the garlic, 2 tbsp chili powder, 2 tsp cumin and 1 tsp salt. Stir for 1 minute. Look for: it smells toasted. If the garlic browns, go straight to the next step.',
      'Add the beans, tomatoes with their juice and 1 cup water. Bring to a boil over high heat, then turn it to low and simmer with the lid half on for 25 minutes. Look for: small, slow bubbles the whole time.',
      'Mash about a quarter of the beans against the side of the pot and simmer 5 minutes more. Look for: a spoon dragged across the bottom leaves a gap for a second.',
      'Taste, and add salt ¼ tsp at a time. Refrigerate leftovers within 2 hours.']],
  };
  for (const k in full) [recipes[k].ing, recipes[k].steps] = full[k];
  const prep = {
    lemon: ['Cut 1 lb broccoli into 1½-inch florets.', 'Zest 1 lemon and squeeze 3 tbsp juice. Cut the other into wedges.', 'Mince 3 garlic cloves.', 'Pat 2 lb chicken thighs dry.'],
    taco: ['Dice 1 yellow onion small (about 1 cup).', 'Grate 8 oz cheddar.', 'Chop 1 bunch cilantro.', 'Mix 1 tbsp chili powder, 2 tsp cumin and 1 tsp salt.'],
    chili: ['Dice 1 yellow onion, and cut 2 bell peppers into ½-inch pieces. They go in together.', 'Mince 2 garlic cloves and put them with the spices.', 'Drain and rinse 2 cans of black beans.'] };
  for (const k in prep) recipes[k].clear = { ing: recipes[k].ing, steps: recipes[k].steps, prep: prep[k].map(t => ({ t })) };
  const pantry = {"Garlic and onions": ["Garlic", "Yellow onion", "White onion", "Shallots", "Ginger"], "Grains and pasta": ["Jasmine rice", "Long grain rice", "Dried pasta", "Spaghetti", "Linguine", "Noodles", "Panko"], "Bread": ["Sandwich bread", "Corn tortillas", "Flour tortillas", "Sandwich buns"], "Fridge basics": ["Eggs", "Butter", "Milk", "Parmesan", "Mayonnaise"], "Spices and dried herbs": ["Salt", "Black pepper", "White pepper", "Garlic powder", "Onion powder", "Paprika", "Smoked paprika", "Chili powder", "Curry powder", "Cumin", "Oregano", "Dried thyme", "Bay leaves", "Red pepper flakes", "Gochugaru", "Cinnamon"], "Oils and sauces": ["Olive oil", "Vegetable oil", "Sesame oil", "Soy sauce", "Fish sauce", "Rice wine", "Apple cider vinegar", "Rice vinegar", "Ketchup", "Hot sauce", "Dijon mustard", "Honey", "Sesame seeds"], "Cans and jars": ["Canned diced tomatoes", "Canned crushed tomatoes", "Tomato paste", "Canned black beans", "Canned kidney beans", "Chicken broth", "Beef broth", "Coconut milk"], "Baking": ["Flour", "White sugar", "Brown sugar", "Cornstarch", "Baking powder", "Vanilla"], "Freezer": ["Frozen peas", "Frozen vegetables", "Backup chicken"], "Household": ["Foil", "Parchment paper", "Paper towels", "Dish soap"]};
  // [count, unit, amount in one pack, pack, lowest before it goes on the list, days it keeps, bought on]
  const count = { Garlic: [8, 'clove', 10, 'head', 2, 30, '2026-12-21'], 'Yellow onion': [3, '', 1, '', 0, 30, '2026-12-22'], 'White onion': [1, '', 1, '', 0], Shallots: [2, '', 1, '', 0], 'Jasmine rice': [.5, 'lb', 5, 'bag', 0], 'Long grain rice': [2, 'lb', 5, 'bag', 0], 'Dried pasta': [1, 'lb', 1, 'box', 0], Spaghetti: [1, 'lb', 1, 'box', 0], Linguine: [1, 'lb', 1, 'box', 0], Noodles: [2, 'pack', 1, 'pack', 0], 'Corn tortillas': [20, '', 30, 'pack', 0], 'Flour tortillas': [8, '', 10, 'pack', 0], 'Sandwich buns': [4, '', 8, 'pack', 0], Eggs: [5, '', 12, 'dozen', 2], Butter: [3, 'tbsp', 32, 'box', 4], Parmesan: [6, 'oz', 8, 'wedge', 0], 'Canned diced tomatoes': [2, 'can', 1, 'can', 0], 'Canned crushed tomatoes': [1, 'can', 1, 'can', 0], 'Tomato paste': [1, 'can', 1, 'can', 0], 'Canned black beans': [1, 'can', 1, 'can', 0], 'Canned kidney beans': [2, 'can', 1, 'can', 0], 'Chicken broth': [4, 'cup', 4, 'carton', 0], 'Beef broth': [4, 'cup', 4, 'carton', 0], 'Coconut milk': [1, 'can', 1, 'can', 0], 'Frozen vegetables': [2, 'bag', 1, 'bag', 0], 'Backup chicken': [1, 'pack', 1, 'pack', 0] };
  const ct = n => { const c = count[n]; return c ? { q: c[0], u: c[1], pack: [c[2], c[3]], min: c[4], keep: c[5] || 0, bought: c[6] || W, on: W, at: 1 } : {}; };
  const nights = ['lemon', 'lemon', 'taco', 'taco', 'salmon', null, 'shrimp'];
  const seed = () => { const d = { [`weeks/${W}`]: { start: W, main: 'Aldi', second: '', where: {}, prices: {}, deals: [] } }; for (const k in recipes) d['recipes/' + k] = recipes[k]; const id = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-'); for (const g in pantry) for (const n of pantry[g]) d['pantry/' + id(n)] = { name: n, group: g, low: n === 'Paper towels', by: 'you', ...ct(n), ...(/Spices|Oils/.test(g) && { level: { Cumin: .2, 'Olive oil': .5, Paprika: .5, 'Soy sauce': .5, Oregano: .3 }[n] || 1, on: W }) }; d['got/2027-01-10~bell-peppers'] = { week: '2027-01-10', n: 'Bell peppers', q: 2, by: 'you', at: 1, on: '2027-01-15' }; nights.forEach((n, i) => { d['days/' + day(i)] = n ? { kind: 'dinner', recipe: n, sides: [], by: 'planner' } : { kind: 'open', by: 'planner' }; }); return d; };
  let store = seed(); const subs = [];
  const snap = c => ({ docs: Object.keys(store).filter(k => k.startsWith(c + '/')).map(k => ({ id: k.slice(c.length + 1), data: () => store[k] })), metadata: { fromCache: true } });
  const tell = () => subs.forEach(([c, f]) => f(snap(c)));
  window.demoDay = day(0); window.DINNER_CONFIG = {};
  window.dinnerSync = () => ({ onUser: f => setTimeout(() => f({})), signIn: async () => {}, signOut: async () => {}, onLateError() {}, db: {
    collection: c => ({ onSnapshot(f) { subs.push([c, f]); setTimeout(() => f(snap(c))); return () => {}; } }),
    doc: k => ({ set: async v => { store[k] = v; tell(); }, delete: async () => { delete store[k]; tell(); } }) } });
  addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('days');
    const show = () => { el.innerHTML = '<span>Pretend it’s</span><select id="pretend" aria-label="Pretend day" style="font:inherit;min-height:44px;border-radius:12px;padding:0 10px;color:#1c2119;background:#fff">' + ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((n, i) => `<option value="${i}" ${day(i) === window.demoDay ? 'selected' : ''}>${n}</option>`).join('') + '</select><button type="button" id="reset" style="color:#1c2119;background:#fff">Start over</button>'; };
    show();
    el.addEventListener('change', e => { window.demoDay = day(+e.target.value); window.demoDraw(); });
    el.addEventListener('click', e => { if (e.target.id === 'reset') { store = seed(); window.demoDay = day(0); tell(); window.demoDraw(); show(); } });
  });
})();

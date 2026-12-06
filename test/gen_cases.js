// 100 deterministic test cases (seeded PRNG)
let s = 20261206; const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
const cases = [];
for (let i = 0; i < 100; i++) {
  const dogKg = +(0.5 + rnd() * 69.4).toFixed(i % 3 === 0 ? 1 : 2);   // dogs 0.5–69.9 kg
  const catKg = +(0.5 + rnd() * 11.5).toFixed(i % 2 === 0 ? 1 : 2);   // cats 0.5–12 kg
  cases.push({ id: i + 1, dogKg, catKg, lvKg: dogKg });
}
// include a few edge values
Object.assign(cases[0], { dogKg: 1, catKg: 1, lvKg: 1 });
Object.assign(cases[1], { dogKg: 69.9, catKg: 12, lvKg: 69.9 });
Object.assign(cases[2], { dogKg: 20, catKg: 4, lvKg: 20 });
require('fs').writeFileSync(__dirname + '/cases.json', JSON.stringify(cases));
console.log(cases.length, 'cases');

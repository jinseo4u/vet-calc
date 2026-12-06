// Compare app results (displayed values) vs live-site results for 100 cases
const fs = require('fs');
const cases = require('./cases.json'), app = require('./app_results.json'), site = require('./site_results.json');
const rows = []; let pass = 0, fail = 0;
const disp1 = x => Math.round(x * 10) / 10;           // app display for LVIDd (mm)
for (let i = 0; i < cases.length; i++) {
  const c = cases[i], a = app[i];
  const sDog = parseFloat(site.chemopet[i][0]), sCat = parseFloat(site.chemopet[i][1]), sLv = parseFloat(site.vetartis[i]);
  const okDog = a.dogBsa.toFixed(3) === sDog.toFixed(3);
  const okCat = a.catBsa.toFixed(3) === sCat.toFixed(3);
  const okLv = disp1(a.lvidd) === disp1(sLv) && Math.abs(a.lvidd - sLv) < 1e-9;
  const ok = okDog && okCat && okLv; ok ? pass++ : fail++;
  rows.push({ run: c.id, dogKg: c.dogKg, appDogBSA: a.dogBsa.toFixed(3), siteDogBSA: site.chemopet[i][0],
    catKg: c.catKg, appCatBSA: a.catBsa.toFixed(3), siteCatBSA: site.chemopet[i][1],
    lvKg: c.lvKg, appLVIDd: disp1(a.lvidd), siteLVIDd: site.vetartis[i], result: ok ? 'PASS' : 'FAIL' });
}
console.table(rows.slice(0, 10));
console.log(`\nTotal runs: ${rows.length}  PASS: ${pass}  FAIL: ${fail}  (comparisons: ${rows.length * 3})`);
const hdr = Object.keys(rows[0]);
fs.writeFileSync(__dirname + '/test_report.csv', [hdr.join(','), ...rows.map(r => hdr.map(h => r[h]).join(','))].join('\n'));
process.exit(fail ? 1 : 0);

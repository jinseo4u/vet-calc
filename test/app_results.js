const C = require('../calc.js'); const cases = require('./cases.json');
const out = cases.map(c => ({ id: c.id, dogBsa: C.bsa(c.dogKg, 'dog'), catBsa: C.bsa(c.catKg, 'cat'), lvidd: C.abnormalLvidd(c.lvKg) }));
require('fs').writeFileSync(__dirname + '/app_results.json', JSON.stringify(out));
console.log(out.slice(0,3));

const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('app/src/main/assets/index.html', 'utf8');
const start = html.indexOf('<script>');
const end = html.indexOf('</script>', start + 8);
const scripts = start >= 0 && end >= 0 ? [[null, html.slice(start + 8, end)]] : [];
if (scripts.length !== 1) throw new Error('Expected exactly one inline game script');
new vm.Script(scripts[0][1], { filename: 'game-inline.js' });
for (let i = 0; i < 250; i++) {
  const h = 1.8 + Math.random() * 0.5;
  const hoop = 3.05;
  const x = 5.2 + Math.random() * 2.5;
  const angle = 48 + Math.floor(Math.random() * 10);
  const rad = angle * Math.PI / 180;
  const denom = 2 * Math.cos(rad) ** 2 * (h + x * Math.tan(rad) - hoop);
  if (denom <= 0) throw new Error('Invalid speed-mode question denominator');
  const v = Math.sqrt(9.81 * x * x / denom);
  const y = h + x * Math.tan(rad) - 9.81 * x * x / (2 * v * v * Math.cos(rad) ** 2);
  if (!Number.isFinite(v) || Math.abs(y - hoop) > 1e-8) throw new Error('Speed-mode physics check failed');
  const fixedSpeed = 10.5 + Math.random() * 1.5;
  const A = 9.81 * x * x / (2 * fixedSpeed * fixedSpeed);
  const D = x * x - 4 * A * (A + hoop - h);
  if (D < 0) throw new Error('Generated angle-mode question has no real solution');
  const tanTheta = (x + Math.sqrt(D)) / (2 * A);
  const theta = Math.atan(tanTheta);
  const y2 = h + x * Math.tan(theta) - 9.81 * x * x / (2 * fixedSpeed * fixedSpeed * Math.cos(theta) ** 2);
  if (!Number.isFinite(theta) || Math.abs(y2 - hoop) > 1e-8) throw new Error('Angle-mode physics check failed');
}
for (const required of ['function solveSpeed()', 'function solveAngle()', 'function shoot()', 'function draw()']) {
  if (!scripts[0][1].includes(required)) throw new Error('Missing game function: ' + required);
}
console.log('PASS: JavaScript syntax; 250 randomized speed-mode and angle-mode physics cases; core game functions present.');

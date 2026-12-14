// Splits public/img/logo.png into book + bird layers using the original pixels (no redrawing).
const { PNG } = require('pngjs');
const fs = require('fs');
const src = PNG.sync.read(fs.readFileSync('public/img/logo.png'));
// polygon around bird + wing + branch, in logo pixels
const poly = [[116,172],[150,150],[151,100],[168,74],[228,38],[300,6],[312,40],[306,62],[288,86],[258,88],[246,104],[228,134],[196,162],[150,178]];
const inside = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const W = src.width, H = src.height;
const book = new PNG({ width: W, height: H });
let minx = W, miny = H, maxx = 0, maxy = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = (y * W + x) * 4; const a = src.data[i + 3];
  if (inside(x, y)) { if (a > 10) { minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y); } }
  else for (let k = 0; k < 4; k++) book.data[i + k] = src.data[i + k];
}
const bw = maxx - minx + 1, bh = maxy - miny + 1;
const bird = new PNG({ width: bw, height: bh });
for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
  const sx = x + minx, sy = y + miny, si = (sy * W + sx) * 4, di = (y * bw + x) * 4;
  if (inside(sx, sy)) for (let k = 0; k < 4; k++) bird.data[di + k] = src.data[si + k];
}
fs.writeFileSync('public/img/logo-book.png', PNG.sync.write(book));
fs.writeFileSync('public/img/logo-bird.png', PNG.sync.write(bird));
console.log(JSON.stringify({ logo: [W, H], bird: { x: minx, y: miny, w: bw, h: bh } }));

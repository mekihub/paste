const fs = require('fs'), path = require('path');
const now = Date.now(); let n = 0;
for (const dir of ['pastes']) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.json')) continue;
    const p = path.join(dir, f);
    try {
      const d = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (d.expires && d.expires < now) { fs.unlinkSync(p); n++; }
    } catch (e) {}
  }
}
console.log('Terhapus:', n);

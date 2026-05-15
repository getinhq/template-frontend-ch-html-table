import fs from 'fs';
const html = fs.readFileSync('index.html','utf8');
for (const tag of ['<thead','<tbody','<caption','scope=']) {
  if (!html.includes(tag)) { console.error('missing', tag); process.exit(1); }
}
console.log('ok');

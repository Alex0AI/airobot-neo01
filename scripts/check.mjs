import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'../docs/robot');
const html=await readFile(path.join(root,'index.html'),'utf8');
for(const asset of [...html.matchAll(/(?:src|href)="\.\/([^"#]+)"/g)].map(m=>m[1]))await stat(path.join(root,asset.split('?')[0]));
const data=JSON.parse(await readFile(path.join(root,'data/resources.json'),'utf8'));assert.ok(data.resources.length>=35);const ids=new Set(),urls=new Set();for(const r of data.resources){assert.ok(r.id&&r.title&&r.titleZh&&r.provider&&r.tags);assert.ok(new URL(r.url).protocol==='https:');assert.ok(!ids.has(r.id));assert.ok(!urls.has(r.url));ids.add(r.id);urls.add(r.url);assert.ok(['foundations','ros','simulation','control','perception','learning','hardware','datasets'].includes(r.category));}assert.ok(!/MissionGet|小觅|觅深科技/.test(html));console.log(`Verified assets, AIROBOT branding and ${data.resources.length} unique HTTPS resources.`);

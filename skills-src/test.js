// node skills-src/test.js : every built script parses, data is valid, and the gacha math matches a known case
const fs=require('fs'),path=require('path'),assert=require('assert'),out=path.join(__dirname,'..','skills');
for(const s of JSON.parse(fs.readFileSync(path.join(out,'index.json'))))for(const l of ['','.glass','.clean']){
  const h=fs.readFileSync(path.join(out,s.slug,'artifact'+l+'.html'),'utf8'),md=fs.readFileSync(path.join(out,s.slug,'SKILL'+l+'.md'),'utf8');
  assert(!/\{\{[A-Z]+\}\}/.test(h+md),s.slug+l+' has an unfilled placeholder');assert(md.includes(h.trim()),s.slug+l+' skill is missing its template');
  for(const m of h.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))m[1].includes('json')?JSON.parse(m[2]):new Function(m[2]);
}
const g=fs.readFileSync(path.join(out,'gacha-audit','artifact.html'),'utf8'),odds=new Function(g.match(/function odds[\s\S]*?\nvar W=/)[0].replace(/\nvar W=$/,'')+';return odds')();
const flat=odds({rate:.1,soft:0,step:0,hard:0,share:1});assert(Math.abs(flat.mean-10)<.01);assert.equal(flat.q(.5),7); // plain geometric
const two=odds({rate:.5,soft:0,step:0,hard:2,share:.5,guarantee:true});assert(Math.abs(two.mean-2.25)<1e-4);assert.equal(two.ceil,4); // 1.5 pulls each, 1.5 tries
const soft=odds({rate:.006,soft:74,step:.06,hard:90,share:.5,guarantee:true});assert(soft.mean>92&&soft.mean<95,soft.mean);
console.log('ok, soft pity mean',soft.mean.toFixed(1),'p50',soft.q(.5),'p90',soft.q(.9),'p99',soft.q(.99));

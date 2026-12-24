// node skills-src/build.js : composes skills/<slug>/ and skills/index.json from skills-src/
// Each skill ships in three looks: SKILL.md + artifact.html (basic), SKILL.glass.md + artifact.glass.html, SKILL.clean.md + artifact.clean.html
const fs=require('fs'),path=require('path'),src=__dirname,out=path.join(src,'..','skills');
const style=fs.readFileSync(path.join(src,'_style.css'),'utf8').trim(),chart=fs.readFileSync(path.join(src,'_chart.js'),'utf8').trim(),foot=fs.readFileSync(path.join(src,'_foot.html'),'utf8').trim();
const output=`## Output: an HTML artifact

Build one self-contained HTML file from the template at the bottom of this skill.

- Change only the JSON inside \`<script type="application/json" id="data">\`. Leave the markup, styles and render script exactly as they are, unless the user asks for a change.
- Write the title in Title Case ("Q1 Backlog", not "Q1 backlog"). No trailing period on titles, labels or one-line notes.
- Keep the JSON valid: double quotes, no trailing commas.
- Show it as an artifact if your tool supports artifacts (Claude artifacts, ChatGPT canvas). Otherwise give it as one code block the user can save as \`.html\` and open in a browser.
- Use the real numbers the user gave. If you assumed a number, list it under the artifact. Never present an assumption as data.
- After the artifact, add three bullets: the main finding, the biggest risk, the next action.

## Template

The example data inside is a placeholder. Replace all of it.

\`\`\`html
{{ARTIFACT}}
\`\`\`
`;
const LOOKS={basic:'',glass:'\n'+fs.readFileSync(path.join(src,'_glass.css'),'utf8').trim(),clean:'\n'+fs.readFileSync(path.join(src,'_clean.css'),'utf8').trim()};
const index=[];
fs.mkdirSync(out,{recursive:true});
for(const slug of fs.readdirSync(src).filter(d=>fs.existsSync(path.join(src,d,'meta.json')))){
  const dir=path.join(src,slug),meta=JSON.parse(fs.readFileSync(path.join(dir,'meta.json'),'utf8'));
  fs.mkdirSync(path.join(out,slug),{recursive:true});
  let skill;
  for(const look of ['glass','clean','basic']){
    const x=look==='basic'?'':'.'+look;
    const art=fs.readFileSync(path.join(dir,'artifact.html'),'utf8').replace('{{STYLE}}',()=>style+LOOKS[look]).replace('{{FOOT}}',()=>foot).replace('{{CHART}}',()=>chart).trim();
    skill=fs.readFileSync(path.join(dir,'skill.md'),'utf8').replace('{{OUTPUT}}',()=>output).replace('{{ARTIFACT}}',()=>art);
    fs.writeFileSync(path.join(out,slug,'artifact'+x+'.html'),art+'\n');
    fs.writeFileSync(path.join(out,slug,'SKILL'+x+'.md'),skill);
  }
  index.push({...meta,words:skill.split(/\s+/).length});
}
const ORDER=['feature-prototype','economy-review','gacha-audit','rice-prioritization','pricing-ladder','liveops-calendar','ab-test-plan','retention-diagnosis','design-brief'];index.sort((a,b)=>ORDER.indexOf(a.slug)-ORDER.indexOf(b.slug));
index.forEach((s,i)=>s.look=i%2?'clean':'glass'); // the look the site features
fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(index,null,1)+'\n');
console.log('built',index.length,'skills');

global.window={};const fs=require('fs');
for(const f of ['pages-1','pages-2','examples','scripts','glossary','quiz','vignettes','tools','worksheets','strings'])(0,eval)(fs.readFileSync('/home/claude/cbt3/data/'+f+'.js','utf8'));
const tok=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean);
const C=tok(fs.readFileSync('/home/claude/chart.txt','utf8')),N=+process.argv[2]||5;const set=new Set();for(let i=0;i+N<=C.length;i++)set.add(C.slice(i,i+N).join(' '));
const walk=(o,p)=>{if(typeof o=='string'){if(/\[?1\]?$/.test(p)&&p.endsWith('.1'))return;const t=tok(o);let hit=[];for(let i=0;i+N<=t.length;i++)if(set.has(t.slice(i,i+N).join(' '))){let j=i+N;while(j<t.length&&set.has(t.slice(j-N+1,j+1).join(' ')))j++;hit.push(t.slice(i,j).join(' '));i=j-1}if(hit.length)console.log(p,'|',hit.join(' || '))}else if(o&&typeof o=='object')for(const k in o)walk(o[k],p+'.'+k)};
for(const k of Object.keys(window).filter(k=>k.startsWith('CBT_')))walk(window[k],k);

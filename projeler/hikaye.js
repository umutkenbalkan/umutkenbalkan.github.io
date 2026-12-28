{ // the drawing follows the step being read. x = where the request stands, g = gate: 0 absent, 1 closed, 2 open
document.body.classList.add("js");const S=[{},{leak:1},{leak:1,x:532,open:1},{leak:1,x:334,g1:1},{leak:1,x:532,g1:2,open:1},{leak:1,x:434,g1:2,g2:1}],v=document.querySelector('.stick svg'),steps=[...document.querySelectorAll('.step')];let now=-1;
const show=n=>{if(n==now)return;now=n;const s=S[n];v.classList.toggle('leaked',!!s.leak);v.classList.toggle('fooled',!!s.x);
for(const g of['g1','g2'])v.dataset[g]=s[g]||0;
v.classList.remove('opened','go');v.style.setProperty('--x','200px');v.style.setProperty('--k',.29);void v.getBoundingClientRect();
if(s.x){v.classList.add('go');v.style.setProperty('--x',s.x+'px');v.style.setProperty('--k',(s.x-142)/202)}if(s.open)v.classList.add('opened')};
const pick=()=>{const line=innerHeight*(innerWidth>760?.55:.72);let n=steps[0];for(const e of steps)if(e.getBoundingClientRect().top<line)n=e;steps.forEach(e=>e.classList.toggle('on',e==n));show(+n.dataset.s)};
addEventListener('scroll',pick,{passive:true});addEventListener('resize',pick);pick()}

{ // language switch: Turkish text sits in data-tr, English in the page
const els=[...document.querySelectorAll('[data-tr]')],b=document.getElementById('lang');els.forEach(e=>e.dataset.en=e.textContent);
let l;const set=n=>{l=n;document.documentElement.lang=n;els.forEach(e=>e.textContent=e.dataset[n]);b.textContent=n=='tr'?'en':'tr';b.setAttribute('aria-label',n=='tr'?'Switch to English':'Türkçeye geç')};
let s;try{s=localStorage.getItem('lang')}catch{}
set(s=='tr'||s=='en'?s:navigator.language.startsWith('tr')?'tr':'en');
b.addEventListener('click',()=>{set(l=='tr'?'en':'tr');try{localStorage.setItem('lang',l)}catch{}});
// objects settle into place like paper, once
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('w'),120)}}),{threshold:.25});
document.querySelectorAll('.o').forEach(o=>{o.classList.add('w');io.observe(o)});
}

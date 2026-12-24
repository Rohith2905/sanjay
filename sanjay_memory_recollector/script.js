const spreads=[...document.querySelectorAll('.spread')];
const prev=document.getElementById('prev'),next=document.getElementById('next'),status=document.getElementById('pageStatus');
const intro=document.querySelector('.intro'),wrap=document.querySelector('.book-wrap');
let current=0,opened=false;
function showPage(n){current=Math.max(0,Math.min(spreads.length-1,n));spreads.forEach((s,i)=>{s.classList.toggle('spread-active',i===current);s.style.zIndex=i===current?'2':'1'});status.textContent=current===0?'COVER · 1 / 7':current===spreads.length-1?'THE END · 7 / 7':`MEMORY ${current} · ${current+1} / 7`;prev.disabled=current===0;next.disabled=current===spreads.length-1;}
function openBook(){if(opened)return;opened=true;intro.classList.add('hidden');wrap.classList.add('visible');showPage(0)}
document.getElementById('openBook').addEventListener('click',openBook);
prev.addEventListener('click',()=>{openBook();showPage(current-1)});next.addEventListener('click',()=>{openBook();if(current===spreads.length-1)location.href='../sanjay_swipe_letter_album/index.html';else showPage(current+1)});
spreads.forEach(s=>s.addEventListener('click',e=>{if(!opened){openBook();return}if(e.clientX>window.innerWidth/2)showPage(current+1);else showPage(current-1)}));
showPage(0);
const petalLayer=document.querySelector('.petals');for(let i=0;i<34;i++){const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'%';p.style.animationDuration=(9+Math.random()*13)+'s';p.style.animationDelay=(-Math.random()*20)+'s';p.style.opacity=(.35+Math.random()*.55);p.style.transform=`scale(${.55+Math.random()*.8})`;petalLayer.appendChild(p)}

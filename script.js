// 8-point parol star
(function(){
  const pts=[];
  for(let i=0;i<16;i++){
    const r=i%2?52:98, a=Math.PI/8*i-Math.PI/2;
    pts.push((100+r*Math.cos(a)).toFixed(1)+','+(120+r*Math.sin(a)).toFixed(1));
  }
  document.getElementById('star').setAttribute('points',pts.join(' '));
})();

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);

// Countdown to Dec 25
function tick(){
  const now=new Date(); let y=now.getFullYear();
  let target=new Date(y,11,25);
  if(now>new Date(y,11,26)) target=new Date(y+1,11,25);
  const diff=target-now;
  if(now>=new Date(y,11,25)&&now<new Date(y,11,26)){
    ['d','h','m','s'].forEach(k=>$(k).textContent='0');
    $('cdMsg').textContent='Pasko na! Maligayang Pasko!'; return;
  }
  const s=Math.floor(diff/1000);
  $('d').textContent=Math.floor(s/86400);
  $('h').textContent=Math.floor(s%86400/3600);
  $('m').textContent=Math.floor(s%3600/60);
  $('s').textContent=s%60;
}
tick(); setInterval(tick,1000);

// Snow
const sc=$('snow'), sx=sc.getContext('2d'); let flakes=[];
function size(){sc.width=innerWidth;sc.height=innerHeight;
  flakes=Array.from({length:Math.min(90,Math.floor(innerWidth/12))},()=>({
    x:Math.random()*sc.width,y:Math.random()*sc.height,r:1+Math.random()*2.5,v:.4+Math.random()*1,d:Math.random()*6}));}
size(); addEventListener('resize',size);
function snow(t){
  sx.clearRect(0,0,sc.width,sc.height); sx.fillStyle='rgba(255,255,255,.8)';
  flakes.forEach(f=>{f.y+=f.v;f.x+=Math.sin(t/1500+f.d)*.4;
    if(f.y>sc.height){f.y=-5;f.x=Math.random()*sc.width}
    sx.beginPath();sx.arc(f.x,f.y,f.r,0,7);sx.fill();});
  requestAnimationFrame(snow);
}
if(!reduce) requestAnimationFrame(snow);

// Confetti burst from the parol
const cc=$('confetti'), cx=cc.getContext('2d'); let bits=[];
function csize(){cc.width=innerWidth;cc.height=innerHeight}
csize(); addEventListener('resize',csize);
function burst(){
  const r=$('parol').getBoundingClientRect(), colors=['#d62839','#f4b942','#fff4dc','#1f6f50','#7bd88f'];
  for(let i=0;i<140;i++){
    const a=Math.random()*Math.PI*2, sp=4+Math.random()*9;
    bits.push({x:r.left+r.width/2,y:r.top+r.height/2,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-4,
      w:6+Math.random()*6,h:4+Math.random()*5,c:colors[i%colors.length],rot:Math.random()*6,vr:(Math.random()-.5)*.4,life:140});
  }
  if(!bits.length||bits.length===140) loop();
}
function loop(){
  cx.clearRect(0,0,cc.width,cc.height);
  bits=bits.filter(b=>b.life>0&&b.y<cc.height+20);
  bits.forEach(b=>{b.vy+=.22;b.x+=b.vx;b.y+=b.vy;b.vx*=.99;b.rot+=b.vr;b.life--;
    cx.save();cx.translate(b.x,b.y);cx.rotate(b.rot);cx.fillStyle=b.c;cx.fillRect(-b.w/2,-b.h/2,b.w,b.h);cx.restore();});
  if(bits.length) requestAnimationFrame(loop);
}
$('parol').addEventListener('click',()=>{
  const p=$('parol'); p.classList.remove('lit'); void p.offsetWidth; p.classList.add('lit');
  if(!reduce) burst();
  toast('Maligayang Pasko po!');
});

// Toast
let tt; function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2000)}

// Copy buttons
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(b.dataset.copy);toast('Na-copy na ang number!')}
  catch{toast('Hindi ma-copy. I-type na lang po.')}
}));

// Lightbox + missing image fallback
const lb=$('lightbox');
document.querySelectorAll('.qr').forEach(btn=>{
  const img=btn.querySelector('img');
  const miss=()=>btn.classList.add('missing');
  img.addEventListener('error',miss);
  if(img.complete&&!img.naturalWidth) miss();
  btn.addEventListener('click',()=>{
    if(btn.classList.contains('missing')) return;
    $('lbTitle').textContent=btn.dataset.title; $('lbImg').src=img.src; $('lbImg').alt=img.alt; lb.showModal();
  });
});
lb.addEventListener('click',e=>{if(e.target===lb) lb.close()});

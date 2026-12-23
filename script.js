const $=s=>document.querySelector(s),src=Array.from({length:91},(_,i)=>`frames/${String(i).padStart(3,'0')}.webp`),c=$('canvas'),x=c.getContext('2d');let atual=0;
const imgs=src.map((s,i)=>{const m=new Image;m.onload=()=>{if(i==atual)x.drawImage(m,0,0,368,496)};m.src=s;return m});
function rola(){const f=$('#filme'),p=Math.min(1,Math.max(0,-f.getBoundingClientRect().top/(f.offsetHeight-innerHeight)));
atual=Math.round(Math.min(1,p/.9)*(imgs.length-1));if(imgs[atual].complete)x.drawImage(imgs[atual],0,0,368,496);
$('#topo').style.opacity=1-Math.max(0,p-.6)*5;const e=$('#fim');e.style.opacity=Math.max(0,(p-.8)*8);e.style.visibility=p>.8?'visible':'hidden'}
addEventListener('scroll',rola,{passive:true});addEventListener('resize',rola);rola();
function link(){const t=`Olá! Quero ${$('#qtd').value} pote(s) ${$('#tam').value} de alho triturado.\nNome: ${$('#nome').value}\nEndereço: ${$('#end').value}`;$('#zap').href='https://wa.me/5511947566884?text='+encodeURIComponent(t)}
function marca(n){document.querySelectorAll('.pote').forEach(b=>{const s=b.dataset.n==n;b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)});$('.fila').classList.add('tem');$('#tam').value=n;link()}
let espera;document.querySelectorAll('.pote').forEach(b=>b.onclick=()=>{marca(b.dataset.n);clearTimeout(espera);espera=setTimeout(()=>$('#compra').scrollIntoView({behavior:'smooth'}),900)});
$('#tam').onchange=e=>marca(e.target.value);['qtd','nome','end'].forEach(i=>$('#'+i).oninput=link);link();

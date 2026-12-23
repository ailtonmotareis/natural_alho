const $=s=>document.querySelector(s),src=Array.from({length:91},(_,i)=>`frames/${String(i).padStart(3,'0')}.webp`),c=$('canvas'),x=c.getContext('2d');let atual=0;
const imgs=src.map(s=>{const m=new Image;m.onload=()=>m.ok=true;m.onerror=()=>m.falhou=true;m.src=s;return m});
// toca uma única vez ao abrir a página (24 quadros por segundo)
let antes=0;
function toca(t){const m=imgs[atual];
if((m.ok||m.falhou)&&t-antes>=1000/24){antes=t;if(m.ok){x.clearRect(0,0,368,496);x.drawImage(m,0,0,368,496)}
if(atual==imgs.length-1){$('#fim').classList.add('mostra');return}atual++}
requestAnimationFrame(toca)}
requestAnimationFrame(toca);
function link(){const t=`Olá! Quero ${$('#qtd').value} pote(s) ${$('#tam').value} de alho triturado.\nNome: ${$('#nome').value}\nEndereço: ${$('#end').value}`;$('#zap').href='https://wa.me/5511947566884?text='+encodeURIComponent(t)}
function marca(n){document.querySelectorAll('.pote').forEach(b=>{const s=b.dataset.n==n;b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)});$('.fila').classList.add('tem');$('#tam').value=n;link()}
let espera;document.querySelectorAll('.pote').forEach(b=>b.onclick=()=>{marca(b.dataset.n);clearTimeout(espera);espera=setTimeout(()=>$('#compra').scrollIntoView({behavior:'smooth'}),900)});
$('#tam').onchange=e=>marca(e.target.value);['qtd','nome','end'].forEach(i=>$('#'+i).oninput=link);link();

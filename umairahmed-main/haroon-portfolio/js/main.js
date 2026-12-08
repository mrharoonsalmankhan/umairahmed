(function(){
var nav=document.querySelector('.nav ul');
document.querySelector('.menu').addEventListener('click',function(){nav.classList.toggle('open')});
// scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
// counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){
if(!e.isIntersecting)return;co.unobserve(e.target);
var n=e.target,end=parseFloat(n.dataset.to),dec=+n.dataset.dec||0,suf=n.dataset.suf||'',t0=null;
function step(t){t0=t0||t;var p=Math.min((t-t0)/2000,1),v=end*(1-Math.pow(1-p,3));
n.textContent=v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)}
requestAnimationFrame(step)})},{threshold:.6});
document.querySelectorAll('[data-to]').forEach(function(el){co.observe(el)});
// testimonials
var track=document.querySelector('.track'),qs=track.children,dots=document.querySelector('.dots'),i=0,timer;
for(var k=0;k<qs.length;k++){(function(k){var b=document.createElement('button');b.setAttribute('aria-label','Testimonial '+(k+1));b.onclick=function(){go(k,true)};dots.appendChild(b)})(k)}
function go(n,reset){i=(n+qs.length)%qs.length;track.style.transform='translateX(-'+i*100+'%)';
[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i)});
if(reset){clearInterval(timer);timer=setInterval(function(){go(i+1)},6000)}}
[].forEach.call(qs,function(q){q.onclick=function(){go(i+1,true)}});
go(0,true);
// endless marquee
var m=document.querySelector('.mtrack');m.innerHTML+=m.innerHTML;
document.getElementById('yr').textContent=new Date().getFullYear();
})();

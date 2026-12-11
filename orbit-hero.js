(function(){
const root=document.getElementById('orbitHero');if(!root)return;
const IMG='https://cdn.21st.dev/video-assets/user_301d0tM3ttjC11Mt7h14MfjnxiI/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp';
// [angle, arc, y, height, kind, extra]
const P=[[-18.1,33.5,-34.3,84.2,'card',['ic-g','Σ','SGPA','Live for every semester.']],[-4.9,29.2,102,74.5,'card',['ic-p','✦','CGPA','Weighted by credits.']],
[47.3,38.9,43.6,74.1,'card',['ic-o','◎','Target','Plan your goal.']],[-41.5,29.6,86.4,89.7,'t1'],[44.3,29,157.6,75.6,'t2'],
[-103.8,24,-30,92,'card',['ic-b','A+','Grades','Tap to set.']],[112.6,20.8,-22,90,'drk'],[-105.2,21,90.9,73,'t3'],[-127.3,16,72.5,78,'glass'],
[115.5,25,120,70,'card',['ic-k','9','Depts','CSE to Civil.']],[150,22,-30,92,'card',['ic-t','↯','Offline','Works anywhere.']],[178,26,70,84,'t1'],[-150,22,-25,100,'glass'],[-175,18,150,50,'glass']];
const dots=(c)=>['CSE','ECE','ME','IT'].map((t,i)=>`<i style="background:${['#7357e8','#f0629f','#33bfd1','#f4a53c'][i]}">${t}</i>`).join('')+'<i class="plus">+</i>';
root.innerHTML=`<div class="oh-stage">
<h1 class="abs oh1"><span class="l1">Know your CGPA</span><span class="l2">before results do.</span></h1>
<p class="abs osub">Pick your department, tap your grades and watch<br>your SGPA, CGPA and goals update live.</p>
<a class="abs ob go" href="#profileForm" data-go="form">Get started free →</a><a class="abs ob watch" href="#features" data-go="features">See features</a>
<svg class="abs lines" viewBox="0 0 1440 981"><path d="M219 446C219 520 262 598 420 612"/><path d="M1216 548C1214 604 1176 646 1016 662"/></svg>
<div class="abs scene"><div class="world"><img class="man" src="${IMG}" alt="" onerror="this.style.display='none'"><div class="ringwrap"><div class="orb"><div class="spin"></div></div></div></div></div>
<div class="oc cardL"><span class="wave"><b></b><b></b><b></b><b></b><b></b></span><h4>Turn grades<br>into progress.</h4><p>Track, plan and<br>reach your goal.</p></div>
<div class="oc cardR"><span class="av">${dots()}</span><h4>9 departments,<br>one calculator.</h4><p>Curriculum loaded<br>for you.</p></div>
<div class="abs badge"><svg class="ring" viewBox="0 0 90 90"><defs><path id="oh-c" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"/></defs><text><textPath href="#oh-c" textLength="222">BUILT FOR PTU • 9 DEPARTMENTS —</textPath></text></svg><svg class="star" viewBox="-15 -15 30 30"><path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414"/></svg></div>
<span class="abs tl-line corner"></span><p class="abs trusted corner">Made for PTU students,<br>by a PTU student.</p><div class="abs av avs">${dots()}</div>
<svg class="abs br-star" viewBox="-11 -12 22 24"><path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#141414"/></svg><span class="abs br-line corner"></span><p class="abs calm corner">Less guesswork.<br>More clarity.</p></div>`;
root.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();const t=document.getElementById(a.dataset.go==='form'?'profileForm':'features');t.scrollIntoView({behavior:'smooth',block:'center'});if(a.dataset.go==='form')setTimeout(()=>document.getElementById('studentName').focus({preventScroll:true}),500)});
// A ring of curved panels: each is cut into thin strips placed on a cylinder so it bends; the ring is tilted and spun.
const spin=root.querySelector('.spin'),R=339,MAXSTEP=3.4,rad=Math.PI/180,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const path=document.createElement('div');path.className='path';path.style.cssText=`width:${2*(R+3)}px;height:${2*(R+3)}px;left:${-(R+3)}px;top:${-(R+3)}px;transform:translateY(-52px) rotateX(90deg)`;spin.parentNode.insertBefore(path,spin);
const inner=(k,x,W,H)=>k==='card'?`<div class="pn glass" style="width:${W}px;height:${H}px"><div class="ct"><i class="${x[0]}">${x[1]}</i><b style="top:${H/2-21}px">${x[2]}</b><small style="top:${H/2+4}px">${x[3]}</small></div></div>`:`<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
const panels=P.map(p=>{const[phi,arc,y,H,k,x]=p,n=Math.ceil(arc/MAXSTEP),d=arc/n,W=R*arc*rad,slice=W/n,chord=2*R*Math.sin(d*rad/2)+1.2,el=document.createElement('div');let h='';el.className='pnl';
 for(let i=0;i<n;i++){const a=phi-arc/2+d*(i+.5);h+=`<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord/2).toFixed(2)}px;top:${y-H/2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R*Math.cos(d*rad/2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i*slice)-(chord-slice)/2).toFixed(2)}px">${inner(k,x,W.toFixed(1),H)}</div></div>`}
 el.innerHTML=h;spin.appendChild(el);return{el,phi,back:null}});
const place=a=>{spin.style.transform=`rotateY(${a.toFixed(2)}deg)`;panels.forEach(p=>{const b=Math.cos((p.phi+a)*rad)<.02;if(b!==p.back){p.back=b;p.el.classList.toggle('bk',b)}})};
place(0);
if(typeof ResizeObserver!=='undefined')new ResizeObserver(([e])=>root.style.setProperty('--oh-s',e.contentRect.width/1440)).observe(root);
if(reduce||navigator.webdriver){root.classList.add('still');return}
let on=true;if('IntersectionObserver'in window)new IntersectionObserver(([e])=>on=e.isIntersecting).observe(root);
const t0=performance.now(),SPEED=360/46;(function f(now){if(on&&root.offsetParent!==null)place((now-t0)/1000*SPEED);requestAnimationFrame(f)})(t0);
})();

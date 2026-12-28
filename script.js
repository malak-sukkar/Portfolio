try{if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.remove('dark')}catch{}

const projects=[
{title:"SkillBridge",type:"web",style:"art1",image:"skillbridge.png",demo:"https://bootcamp-connect-staging.onrender.com/",desc:"A team-built web application developed during my bootcamp. I worked on front-end interfaces, connected them to back-end services through REST APIs and tested user journeys.",tags:["JavaScript","REST APIs","Supabase"]},
{title:"Sukkar Chocolate",type:"web",style:"art2",image:"sukkar.png",demo:"https://malak-sukkar.github.io/Sukkar-Chocolate/",desc:"A five-week chocolate ordering project with a custom order form, order tracking and an admin dashboard. The project explored how to organise customer orders online.",tags:["Web development","UI/UX","Order management"]},
{title:"3D Portfolio",type:"creative",style:"art3",image:"3D-portfolio.png",demo:"https://malak-sukkar.github.io/malak-3d-portfolio/",desc:"An interactive portfolio using Three.js and Blender. I investigated slow mobile loading and compressed the 3D model to improve performance.",tags:["Three.js","Blender","JavaScript"]},
{title:"Calculator",type:"tools",style:"art1",image:"calculator.png",demo:"https://malak-sukkar.github.io/Calculator/",desc:"A calculator project focused on logical thinking and accurate calculation functions. Try this simplified interactive example below.",tags:["JavaScript","Logic"]}
];
const grid=document.getElementById('projectGrid');
projects.forEach((p,i)=>{let el=document.createElement('article');el.className='project';el.dataset.type=p.type;el.innerHTML='<div class="projectart '+p.style+'" aria-hidden="true">'+(p.image?'<img class="project-preview" src="'+p.image+'" alt="" loading="lazy">':'<div class="mini"><div class="minibar"></div><div class="minibody"><i></i><i></i><i></i></div></div>')+'</div><div class="projectbody"><h3>'+p.title+'</h3><p>'+p.desc.split('. ')[0]+'.</p><div class="tags">'+p.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div><div class="project-actions"><button class="btn" data-project="'+i+'">View details</button>'+(p.demo?'<a class="btn primary" href="'+p.demo+'" target="_blank" rel="noopener noreferrer">'+(p.demoLabel||'Live Demo')+'</a>':p.interactive?'<button class="btn primary" data-project="'+i+'">Try calculator</button>':'')+'</div></div>';grid.appendChild(el)});
const modal=document.getElementById('projectModal'),cm=document.getElementById('contactModal');
grid.addEventListener('click',e=>{let b=e.target.closest('[data-project]');if(!b)return;let p=projects[+b.dataset.project];document.getElementById('modalTitle').textContent=p.title;document.getElementById('modalDesc').textContent=p.desc;const projectImage=document.getElementById('modalProjectImage');projectImage.hidden=!p.image;if(p.image)projectImage.src=p.image;else projectImage.removeAttribute('src');document.getElementById('modalTags').innerHTML=p.tags.map(t=>'<span class="tag">'+t+'</span>').join('');const demo=document.getElementById('modalDemo');demo.hidden=!p.demo;demo.textContent=p.demoLabel||'Live Demo';if(p.demo)demo.href=p.demo;else demo.removeAttribute('href');modal.showModal()});
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('selected',x===b));document.querySelectorAll('.project').forEach(x=>x.hidden=b.dataset.filter!=='all'&&x.dataset.type!==b.dataset.filter)});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
[modal,cm].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
const themeButton=document.getElementById('theme');
function updateThemeButton(){
 const dark=document.body.classList.contains('dark');
 themeButton.textContent=dark?'☀':'☾';
 themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
 themeButton.title=dark?'Switch to light mode':'Switch to dark mode';
}
updateThemeButton();
themeButton.onclick=()=>{
 const dark=document.body.classList.toggle('dark');
 try{localStorage.setItem('portfolio-theme',dark?'dark':'light')}catch{}
 updateThemeButton();
};
const art=document.getElementById('art');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=window.matchMedia('(pointer: fine)');
function resetTilt(){art.style.setProperty('--tilt-x','0deg');art.style.setProperty('--tilt-y','0deg')}
function syncMotionPreference(){
 if(reducedMotion.matches){art.classList.add('paused');resetTilt()}
 else{art.classList.remove('paused')}
}
syncMotionPreference();
reducedMotion.addEventListener('change',syncMotionPreference);
art.addEventListener('pointermove',e=>{
 if(reducedMotion.matches||!finePointer.matches||art.classList.contains('paused')||!['circle','frame'].includes(document.body.dataset.portrait))return;
 const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 art.style.setProperty('--tilt-x',(-y*9)+'deg');art.style.setProperty('--tilt-y',(x*12)+'deg');
});
art.addEventListener('pointerleave',resetTilt);
const nav=document.getElementById('nav'),menu=document.getElementById('menu'),drawer=document.getElementById('mobileDrawer');
menu.onclick=()=>{drawer.showModal();document.body.classList.add('drawer-open');menu.setAttribute('aria-expanded','true')};
document.getElementById('closeDrawer').onclick=()=>drawer.close();
drawer.addEventListener('close',()=>{document.body.classList.remove('drawer-open');menu.setAttribute('aria-expanded','false')});
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.close()));
drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()}});
window.matchMedia('(min-width:641px)').addEventListener('change',e=>{if(e.matches&&drawer.open)drawer.close()});
if('IntersectionObserver'in window){let ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('section').forEach(s=>ob.observe(s))}

document.getElementById('contactForm').onsubmit=async e=>{e.preventDefault();let msg=document.getElementById('sender').value+'\n'+document.getElementById('message').value;try{await navigator.clipboard.writeText(msg);document.getElementById('notice').textContent='Message copied.'}catch{document.getElementById('notice').textContent='Clipboard unavailable. Select and copy your message above.'}};


document.getElementById('copyEmail').addEventListener('click', async e => {
 const button=e.currentTarget;
 const email='malaksukkar302@gmail.com';
 try {
  await navigator.clipboard.writeText(email);
 } catch {
  const field=document.createElement('textarea');
  field.value=email; field.style.position='fixed'; field.style.opacity='0';
  document.body.appendChild(field); field.select(); document.execCommand('copy'); field.remove();
 }
const status=document.getElementById('emailCopyStatus');
 status.textContent='Email copied';
 button.title='Email copied';
 setTimeout(()=>{status.textContent='';button.title='Copy my email address'},2200);
});














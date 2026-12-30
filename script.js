try{if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.remove('dark')}catch{}

const projects=[
{title:"SkillBridge",type:"web",style:"art1",image:"assets/skillbridge.png",demo:"https://bootcamp-connect-staging.onrender.com/",cardDescription:"A team-based networking platform connecting software and business development learners through profiles, skill sharing and private messaging.",desc:"Overview\nSkillBridge is a team-based web application developed during my bootcamp. It connects software development and business development learners, allowing them to create profiles, showcase their skills, discover potential connections and communicate through private messaging.\n\nKey Features\n• User registration and login\n• Personal profiles with skills and interests\n• Search and matching between learners\n• Private messaging\n• Admin dashboard\n• Account deletion\n\nMy Role\nI focused on front-end development using React, building user interfaces and connecting them to the back end through REST APIs. I collaborated with my teammates using AI-assisted development tools (Codex) and helped test features and identify issues throughout the project.\n\nTechnologies & Tools\n• React\n• JavaScript\n• REST APIs\n• AI-assisted development (Codex)",tags:["React","JavaScript","REST APIs","AI-assisted development (Codex)"]},
{title:"Sukkar Chocolate",type:"web",style:"art2",image:"assets/sukkar.png",demo:"https://malak-sukkar.github.io/Sukkar-Chocolate/",cardDescription:"A chocolate ordering platform featuring a product gallery, personalised orders, image uploads, order tracking, email notifications and an admin dashboard.",desc:"Overview\nSukkar Chocolate is a web application I independently developed during a five-week bootcamp project for a handmade chocolate business in Homs, Syria. Customers can browse the product gallery, customise chocolate orders and track their orders. The platform also includes an admin dashboard for managing orders and website content.\n\nKey Features\n• Product gallery\n• Custom chocolate orders\n• Image uploads\n• Order tracking\n• Email notifications\n• Admin dashboard for managing orders and website content\n\nMy Role\nI independently developed the entire application using React and Supabase, with AI-assisted development. I designed the user interface, built the ordering system and admin dashboard, and connected the application to the database. I also integrated EmailJS to send email notifications and tested the customer ordering process and admin features.\n\nTechnologies & Tools\n• React\n• JavaScript\n• Supabase\n• EmailJS\n• AI-assisted development (Codex)",tags:["React","JavaScript","Supabase","EmailJS","AI-assisted development (Codex)"]},
{title:"Sukkar Chocolate Valentine",type:"web",style:"art2",image:"assets/valantine.png",demo:"https://malak-sukkar.github.io/sukkar-chocolate-valentine/",cardDescription:"A Valentine’s Day landing page showcasing Sukkar Chocolate’s handmade chocolate hearts through a seasonal design and personalised box experience.",desc:"Overview\nSukkar Chocolate Valentine is a seasonal landing page created for Sukkar Chocolate’s Valentine’s Day collection. It showcases a handmade chocolate heart with a hidden surprise, introducing customers to the product through a romantic design and a personalised ordering experience.\n\nKey Features\n• Valentine’s Day themed design\n• Chocolate heart product showcase\n• Personalised box options\n• Product experience section\n• Contact section\n• Responsive layout\n\nMy Role\nI developed the landing page for Sukkar Chocolate’s Valentine’s Day collection, focusing on the visual design, product presentation and customer experience. I designed the page to highlight the chocolate heart and guide visitors towards creating their own box.\n\nTechnologies & Tools\n• HTML\n• CSS\n• JavaScript",tags:["HTML","CSS","JavaScript","Landing page"]},
{title:"3D Portfolio",type:"creative",style:"art3",image:"assets/3D-portfolio.png",demo:"https://malak-sukkar.github.io/malak-3d-portfolio/",cardDescription:"A graduation project awarded 78%, featuring an interactive 3D portfolio built with Three.js and Blender.",desc:"Overview\n3D Portfolio is my graduation project, awarded 78%. It is an interactive web experience featuring a custom 3D workspace created with Blender and displayed using Three.js. The project explores how 3D environments can be used to present a developer’s portfolio.\n\nKey Features\n• Interactive 3D workspace\n• Custom 3D models\n• Real-time 3D rendering\n• 3D model optimisation for mobile devices\n\nMy Role\nI developed the interactive 3D experience using Three.js and JavaScript, and created the 3D workspace using Blender. I also optimised the 3D model by reducing its file size, which resolved a white-screen issue on mobile devices.\n\nTechnologies & Tools\n• JavaScript\n• Three.js\n• Blender",tags:["JavaScript","Three.js","Blender"]},
{title:"Calculator",type:"tools",style:"art1",image:"assets/calculator.png",demo:"https://malak-sukkar.github.io/Calculator/",cardDescription:"A web-based calculator built with JavaScript, supporting basic arithmetic operations and multi-step calculations.",desc:"Overview\nCalculator is a web-based application that supports basic arithmetic operations and multi-step calculations through a simple, easy-to-use interface.\n\nKey Features\n• Basic arithmetic operations\n• Multi-step calculations\n• Calculation result display\n• Clear function\n\nMy Role\nI developed the calculator using JavaScript to handle calculations and button interactions. I designed the interface and tested different calculation sequences to ensure accurate results.\n\nTechnologies & Tools\n• HTML\n• CSS\n• JavaScript",tags:["HTML","CSS","JavaScript"]},
{title:"Online Payment Service",type:"web",style:"art1",image:"assets/online-payment-service.png",repo:"https://github.com/malak-sukkar/An-Online-Payment-Service-",cardDescription:"An academic payment application built with Django, supporting money transfers, payment requests, currency conversion and transaction history.",desc:"Overview\nOnline Payment Service is an academic web application I developed for the Web Applications and Services module using Python and Django. It simulates an online payment system where users can manage accounts, transfer money, request payments, convert currencies and view their transaction history.\n\nKey Features\n• User registration and authentication\n• Money transfers between users\n• Payment requests\n• Multi-currency support (GBP, EUR, USD)\n• Currency conversion\n• Transaction history\n• Admin dashboard\n\nMy Role\nI developed the web application using Python and Django, implementing user authentication, money transfers, payment requests and currency conversion. I also designed the user interface using HTML and CSS, managed data with SQLite and tested the main payment workflows.\n\nTechnologies & Tools\n• Python\n• Django\n• HTML5\n• CSS3\n• SQLite",tags:["Python","Django","HTML5","CSS3","SQLite"]}
];
const grid=document.getElementById('projectGrid');
projects.forEach((p,i)=>{let el=document.createElement('article');el.className='project';el.dataset.type=p.type;const projectLink=p.demo||p.repo;const linkLabel=p.repo?'repository':'live demo';el.innerHTML='<div class="projectart '+p.style+'" aria-hidden="true">'+(p.image?'<img class="project-preview" src="'+p.image+'" alt="" loading="lazy">':'<div class="mini"><div class="minibar"></div><div class="minibody"><i></i><i></i><i></i></div></div>')+'</div><div class="projectbody"><h3>'+p.title+'</h3><p>'+(p.cardDescription||p.desc.split('. ')[0]+'.')+'</p><div class="tags">'+p.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div><div class="project-actions"><button class="btn" data-project="'+i+'">View details</button>'+(projectLink?'<a class="btn primary project-demo" href="'+projectLink+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+p.title+' '+linkLabel+'" data-tooltip="'+linkLabel+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>':p.interactive?'<button class="btn primary" data-project="'+i+'">Try calculator</button>':'')+'</div></div>';grid.appendChild(el)});
const modal=document.getElementById('projectModal');
grid.addEventListener('click',e=>{let b=e.target.closest('[data-project]');if(!b)return;let p=projects[+b.dataset.project];document.getElementById('modalTitle').textContent=p.title;document.getElementById('modalDesc').textContent=p.desc;const projectImage=document.getElementById('modalProjectImage');projectImage.hidden=!p.image;if(p.image)projectImage.src=p.image;else projectImage.removeAttribute('src');document.getElementById('modalTags').innerHTML=p.tags.map(t=>'<span class="tag">'+t+'</span>').join('');const demo=document.getElementById('modalDemo');const projectLink=p.demo||p.repo;const linkLabel=p.repo?'repository':'live demo';demo.hidden=!projectLink;demo.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>';demo.setAttribute('aria-label','Open '+p.title+' '+linkLabel);demo.dataset.tooltip=linkLabel;if(projectLink)demo.href=projectLink;else demo.removeAttribute('href');modal.showModal()});
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('selected',x===b));document.querySelectorAll('.project').forEach(x=>x.hidden=b.dataset.filter!=='all'&&x.dataset.type!==b.dataset.filter)});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
[modal].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
const themeButton=document.getElementById('theme');
function updateThemeButton(){
 const dark=document.body.classList.contains('dark');
 themeButton.dataset.themeMode=dark?'dark':'light';
 themeButton.querySelector('.theme-icon').textContent=dark?'☀':'☾';
 themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
 themeButton.setAttribute('aria-pressed',String(dark));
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
window.matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches&&drawer.open)drawer.close()});
if('IntersectionObserver'in window){let ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('section').forEach(s=>ob.observe(s))}

const emailJsConfig = {
 serviceId: 'service_hg9l3i8',
 templateId: 'template_tkg9j69',
 publicKey: '4VH2qPB463eEgvI7J'
};

document.getElementById('contactForm').addEventListener('submit', async event => {
 event.preventDefault();
 const form = event.currentTarget;
 const submitButton = form.querySelector('button[type="submit"]');
 const status = document.getElementById('formStatus');
 const { serviceId, templateId, publicKey } = emailJsConfig;
 if ([serviceId, templateId, publicKey].some(value => value.startsWith('YOUR_EMAILJS_'))) {
  status.textContent = 'Email delivery needs to be connected to EmailJS before messages can be sent.';
  return;
 }
 if (!window.emailjs) {
  status.textContent = 'The email service did not load. Please try again in a moment.';
  return;
 }
 submitButton.disabled = true;
 status.textContent = 'Sending your message…';
 try {
  await window.emailjs.sendForm(serviceId, templateId, form, { publicKey });
  status.textContent = 'Thanks! Your message has been sent.';
  form.reset();
 } catch (error) {
  status.textContent = 'Your message could not be sent. Please try again.';
  console.error('EmailJS send failed:', error?.text || error);
 } finally {
  submitButton.disabled = false;
 }
});

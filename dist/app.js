const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let savedMotion; try { savedMotion = localStorage.getItem('portfolio-motion'); } catch {}
window.portfolioMotion = { enabled: savedMotion ? savedMotion === 'on' : !motionPreference.matches };
const reduceMotion = !window.portfolioMotion.enabled;
function syncMotion() {
  const enabled = window.portfolioMotion.enabled;
  document.documentElement.dataset.motion = enabled ? 'on' : 'off';
  const button = document.getElementById('motion-toggle');
  button.textContent = enabled ? 'Motion on' : 'Motion off';
  button.setAttribute('aria-pressed', String(enabled));
  button.title = enabled ? 'Pause star motion' : 'Enable star motion and scroll transitions';
  dispatchEvent(new Event('portfolio-motion'));
  if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh());
}
document.getElementById('motion-toggle').addEventListener('click', () => {
  window.portfolioMotion.enabled = !window.portfolioMotion.enabled;
  savedMotion = window.portfolioMotion.enabled ? 'on' : 'off';
  try { localStorage.setItem('portfolio-motion', savedMotion); } catch {}
  syncMotion();
});
motionPreference.addEventListener('change', () => { if (!savedMotion) { window.portfolioMotion.enabled = !motionPreference.matches; syncMotion(); } });
syncMotion();
const header=document.querySelector('.header');
const menuButton=document.querySelector('.menu-toggle');
function closeMenu(){header.classList.remove('menu-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');menuButton.textContent='☰';}
menuButton.addEventListener('click',()=>{const open=header.classList.toggle('menu-open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');menuButton.textContent=open?'×':'☰';});
header.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',event=>{if(!header.contains(event.target))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
function updateHeader(){header.classList.toggle('is-scrolled',scrollY>100);const intro=document.querySelector('.intro').getBoundingClientRect();const journey=document.querySelector('.journey-section').getBoundingClientRect();header.classList.toggle('is-dark',(intro.top<65&&intro.bottom>65)||(journey.top<65&&journey.bottom>65));}
addEventListener('scroll',updateHeader,{passive:true});updateHeader();
document.getElementById('year').textContent=new Date().getFullYear();

const projects={
attendance:{title:'AI Attendance',status:'AI & workflow automation',lead:'Turning attendance records into useful follow-up, with a multi-agent workflow built around n8n and OpenAI.',stack:['n8n','OpenAI GPT','SQLite'],overview:'Built to identify students below attendance thresholds and generate personalized recovery plans. The workflow connects attendance analysis with AI-powered reasoning and communication.',built:['Attendance checks and filtering to identify students below a threshold.','AI-powered analysis and personalized recovery plans.','A reusable workflow for academic monitoring and follow-up.'],next:'WhatsApp alerts, an AI attendance advisor, and predictive analytics are future improvements listed in the repository.',flow:['Attendance records','Threshold check','AI reasoning','Recovery plan'],href:'https://github.com/aash1sh9/ai-attendance-monitoring-system'},
wash:{title:'WASH AI',status:'Hackathon finalist',lead:'WhatsApp Assisted Smart Hub — an AI-powered summarizer that turns exported conversations into insights and actionable summaries.',stack:['Python','OpenAI API'],overview:'Long group conversations can bury the things that matter. WASH AI works with exported WhatsApp conversations to extract key information and produce clear, useful summaries.',built:['Processes exported WhatsApp conversations.','Extracts key insights from the conversation.','Produces actionable summaries using OpenAI.'],recognition:'Shortlisted among finalists from 1,000+ builders in the OpenAI–OutSkill AI Hackathon.',flow:['Exported chat','AI analysis','Key insights','Actionable summary']},
payroll:{title:'PayrollSystem',status:'Currently building',lead:'A Java payroll foundation that I’m continuing to develop into a more complete employee management tool.',stack:['Java','OOP','Collections'],overview:'The current console application models full-time and part-time employees using an abstract Employee class, inheritance, and runtime polymorphism. Each employee type implements its own salary calculation.',built:['Full-time salaries from base salary, bonuses, and allowances.','Part-time salaries from hours worked and hourly rate.','Employee records, payroll totals, average salary, and highest-paid employee.','Validation for employee name, ID, and base salary.'],next:'The repository roadmap includes additional employee types, deductions, CSV exports, database persistence, and eventually a Spring Boot API with a React dashboard. These are planned features, not part of the current console build.',flow:['Employee details','Employee type','Salary calculation','Payroll summary'],href:'https://github.com/aash1sh9/PayrollSystem'},
carbon:{title:'Carbon Footprint',status:'Web experiment',lead:'An interactive daily-impact estimator for exploring how travel, food, energy use, and shopping contribute to a carbon footprint.',stack:['React','JavaScript','Gemini API'],overview:'A small web app that translates everyday choices into estimated emissions. Interactive inputs update category breakdowns and help make the numbers easier to explore.',built:['Inputs for transport, food, household energy, and shopping.','Estimated daily emissions and category breakdowns.','An AI tips interface with Gemini integration.'],note:'This is an exploratory estimator using fixed emission factors, not an independently validated carbon accounting tool.',flow:['Daily choices','Category estimates','Impact breakdown','AI tips'],href:'https://github.com/aash1sh9/carbon-footprint-app'}
};
const dialog=document.getElementById('project-dialog');const dialogContent=document.getElementById('dialog-content');let previousFocus;
function openProject(id){const p=projects[id];if(!p)return;previousFocus=document.activeElement;dialogContent.innerHTML=`<span class="dialog-status">${p.status}</span><h2 id="dialog-title">${p.title}</h2><p class="dialog-lead">${p.lead}</p><div class="tags">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div><div class="dialog-flow" aria-label="Project workflow">${p.flow.map((s,i)=>`${i?'<b aria-hidden="true">→</b>':''}<span>${s}</span>`).join('')}</div><div class="dialog-block"><h3>The idea</h3><p>${p.overview}</p></div><div class="dialog-block"><h3>${id==='payroll'?'Working foundation':'What it does'}</h3><ul>${p.built.map(s=>`<li>${s}</li>`).join('')}</ul></div>${p.next?`<div class="dialog-block"><h3>What’s next</h3><p>${p.next}</p></div>`:''}${p.recognition?`<div class="dialog-block"><h3>Recognition</h3><p>${p.recognition}</p></div>`:''}${p.note?`<div class="dialog-block"><h3>Project scope</h3><p>${p.note}</p></div>`:''}<div class="dialog-actions">${p.href?`<a class="text-link" href="${p.href}" target="_blank" rel="noopener noreferrer">View repository <span class="round">↗</span></a>`:'<a class="text-link" href="mailto:aashishraj09a@gmail.com?subject=Tell%20me%20about%20WASH%20AI">Talk about this project <span class="round">↗</span></a>'}</div>`;dialog.showModal();dialog.scrollTop=0;document.body.classList.add('body-locked');document.querySelector('.dialog-close').focus();}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.open)));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('body-locked');previousFocus?.focus({preventScroll:true});});

if(window.gsap&&window.ScrollTrigger&&!reduceMotion){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.about-copy,.work-heading,.recognition-head').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));gsap.utils.toArray('.timeline-item').forEach(el=>gsap.from(el,{opacity:.3,y:22,duration:.6,scrollTrigger:{trigger:el,start:'top 80%',end:'top 45%',scrub:.5}}));}

// A floating preview follows fine pointers; full details remain accessible by tap or keyboard.
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const preview = document.createElement('div');
preview.className = 'cursor-preview'; preview.setAttribute('aria-hidden','true');
document.body.append(preview);
let activeRow = null, previewFrame = 0, previewX = 0, previewY = 0, targetX = 0, targetY = 0;
function positionPreview() {
  previewFrame = 0;
  if (!activeRow) return;
  const smoothing = window.portfolioMotion.enabled ? .22 : 1;
  previewX += (targetX - previewX) * smoothing;
  previewY += (targetY - previewY) * smoothing;
  preview.style.transform = `translate3d(${previewX}px,${previewY}px,0) rotate(${window.portfolioMotion.enabled ? Math.max(-4,Math.min(4,(targetX-previewX)*.035)) : 0}deg)`;
  if (Math.abs(targetX-previewX)+Math.abs(targetY-previewY)>.5) previewFrame=requestAnimationFrame(positionPreview);
}
function hidePreview() { activeRow=null;preview.classList.remove('visible');cancelAnimationFrame(previewFrame);previewFrame=0; }
document.querySelectorAll('.project-row').forEach(row=>{
  row.addEventListener('pointerenter',e=>{
    if (!finePointer.matches || e.pointerType==='touch' || dialog.open) return;
    activeRow=row;
    const content=row.querySelector('.project-hover').cloneNode(true);
    content.classList.remove('project-hover');content.classList.add('preview-content');
    preview.replaceChildren(content);
    previewX=Math.min(e.clientX+24,innerWidth-334);previewY=Math.max(16,Math.min(e.clientY-100,innerHeight-360));
    targetX=previewX;targetY=previewY;positionPreview();preview.classList.add('visible');
  });
  row.addEventListener('pointermove',e=>{
    if (activeRow!==row) return;
    targetX=Math.max(16,Math.min(e.clientX+24,innerWidth-334));
    targetY=Math.max(16,Math.min(e.clientY-100,innerHeight-preview.offsetHeight-16));
    if (!previewFrame) previewFrame=requestAnimationFrame(positionPreview);
  });
  row.addEventListener('pointerleave',hidePreview);
  row.addEventListener('click',hidePreview);
});
addEventListener('scroll',hidePreview,{passive:true});
addEventListener('blur',hidePreview);
finePointer.addEventListener('change',hidePreview);

const shareButton=document.getElementById('share-portfolio');
const shareStatus=document.getElementById('share-status');
const shareDialog=document.getElementById('share-dialog');
let shareTimer;
function announceShare(message){shareStatus.textContent=message;clearTimeout(shareTimer);shareTimer=setTimeout(()=>shareStatus.textContent='',5000);}
shareButton.addEventListener('click',async()=>{
  const url=new URL(location.href);url.hash='';url.search='';
  if (url.hostname==='localhost'||url.hostname==='127.0.0.1') { announceShare('This is a local preview. Sharing will be available on the published site.');return; }
  const data={title:'Aashish Raj — AI & Automation',text:'Explore my projects, current builds, and work in AI and automation.',url:url.href};
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share(data); return; }
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(url.href);announceShare('Portfolio link copied. Ready to share.');
  } catch(error) {
    if(error.name==='AbortError')return;
    document.getElementById('share-url').value=url.href;shareDialog.showModal();document.getElementById('share-url').select();
  }
});
document.getElementById('share-close').addEventListener('click',()=>shareDialog.close());
shareDialog.addEventListener('close',()=>shareButton.focus());

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let savedMotion; try { savedMotion = localStorage.getItem('portfolio-motion'); } catch {}
window.portfolioMotion = { enabled: savedMotion ? savedMotion === 'on' : !motionPreference.matches };
let motionAnimations = [];
function startScrollAnimations() {
  if (!window.gsap || !window.ScrollTrigger || motionAnimations.length) return;
  gsap.registerPlugin(ScrollTrigger);
  motionAnimations = gsap.utils.toArray('.about-copy,.work-heading,.recognition-head').map(element=>gsap.from(element,{y:35,opacity:0,duration:.85,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 90%',once:true}}));
  motionAnimations.push(...gsap.utils.toArray('.timeline-item').map(element=>gsap.from(element,{opacity:.3,y:22,duration:.6,scrollTrigger:{trigger:element,start:'top 80%',end:'top 45%',scrub:.5}})));
}
function stopScrollAnimations() {
  for (const animation of motionAnimations) {
    animation.scrollTrigger?.kill(false,true);
    animation.progress(1).kill();
  }
  motionAnimations = [];
}
function syncMotion() {
  const enabled = window.portfolioMotion.enabled;
  document.documentElement.dataset.motion = enabled ? 'on' : 'off';
  const button = document.getElementById('motion-toggle');
  button.textContent = enabled ? 'Motion on' : 'Motion off';
  button.setAttribute('aria-pressed', String(enabled));
  button.title = enabled ? 'Pause star motion' : 'Enable star motion and scroll transitions';
  if (enabled) startScrollAnimations();
  else stopScrollAnimations();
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
const colorSchemePreference = matchMedia('(prefers-color-scheme: dark)');
let savedTheme; try { savedTheme = localStorage.getItem('portfolio-theme'); } catch {}
const themeButtons = [...document.querySelectorAll('[data-theme-toggle]')];
function syncTheme(theme,persist=false) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  const isDark = theme === 'dark';
  for (const button of themeButtons) {
    button.setAttribute('aria-label',isDark?'Switch to light theme':'Switch to dark theme');
    button.setAttribute('aria-pressed',String(isDark));
    button.title = isDark?'Switch to light theme':'Switch to dark theme';
    button.querySelector('span').textContent = isDark?'☼':'☾';
  }
  document.querySelector('meta[name="theme-color"]').content = isDark?'#1e1c1a':'#f9f9f9';
  if (persist) {
    savedTheme = theme;
    try { localStorage.setItem('portfolio-theme',theme); } catch {}
  }
  if (window.ScrollTrigger) requestAnimationFrame(()=>ScrollTrigger.refresh());
}
themeButtons.forEach(button=>button.addEventListener('click',()=>syncTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true)));
colorSchemePreference.addEventListener('change',event=>{if(!savedTheme)syncTheme(event.matches?'dark':'light');});
syncTheme(savedTheme==='light'||savedTheme==='dark'?savedTheme:colorSchemePreference.matches?'dark':'light');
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
attendance:{title:'AI Attendance Monitoring System',status:'Workflow automation project',lead:'An n8n workflow that checks SQLite attendance records, flags students below a threshold, and uses OpenAI for processing; the project also documents a student chat interface.',stack:['n8n','OpenAI API','SQLite'],overview:'The repository describes scheduled attendance checks against a SQLite database, threshold filtering, AI processing, and a student-facing chat interface for attendance questions.',built:['Scheduled attendance checks against SQLite records.','Filtering to identify students below a defined attendance threshold.','OpenAI processing in the n8n workflow.','A student-facing chat interface to query attendance status.'],next:'The repository lists WhatsApp alerts, an AI attendance advisor, and predictive analytics as future improvements.',flow:['SQLite records','Scheduled n8n check','Threshold + OpenAI','Student chat'],href:'https://github.com/aash1sh9/ai-attendance-monitoring-system'},
wash:{title:'W.A.S.H AI',status:'Ongoing Development',lead:'An ongoing project to turn exported WhatsApp conversations into insights and actionable summaries.',stack:['Python','OpenAI API'],overview:'W.A.S.H AI is described as working with exported WhatsApp conversations to extract key information and produce clear summaries.',built:['Processes exported WhatsApp conversations.','Extracts key insights from the conversation.','Produces actionable summaries using OpenAI.'],flow:['Exported chat','AI analysis','Key insights','Actionable summary']},
payroll:{title:'PayrollSystem',status:'Academic / Learning Project',lead:'A Java OOP coursework project modeling payroll calculations for full-time and part-time employees.',stack:['Java','OOP','Collections'],overview:'The current console application models full-time and part-time employees using an abstract Employee class, inheritance, and runtime polymorphism. Each employee type implements its own salary calculation.',built:['Full-time salaries from base salary, bonuses, and allowances.','Part-time salaries from hours worked and hourly rate.','Employee records, payroll totals, average salary, and highest-paid employee.','Validation for employee name, ID, and base salary.'],next:'The repository roadmap lists additional employee types, deductions, CSV exports, persistence, and a future Spring Boot API with a React dashboard. These are planned, not current features.',flow:['Employee details','Employee type','Salary calculation','Payroll summary'],href:'https://github.com/aash1sh9/PayrollSystem'},
carbon:{title:'Carbon Footprint',status:'Web experiment',lead:'An interactive daily-impact estimator for exploring how travel, food, energy use, and shopping contribute to a carbon footprint.',stack:['React','JavaScript','Gemini API'],overview:'A small web app that translates everyday choices into estimated emissions. Interactive inputs update category breakdowns and help make the numbers easier to explore.',built:['Inputs for transport, food, household energy, and shopping.','Estimated daily emissions and category breakdowns.','An AI tips interface with Gemini integration.'],note:'This is an exploratory estimator using fixed emission factors, not an independently validated carbon accounting tool.',flow:['Daily choices','Category estimates','Impact breakdown','AI tips'],href:'https://github.com/aash1sh9/carbon-footprint-app'}
};
const dialog=document.getElementById('project-dialog');const dialogContent=document.getElementById('dialog-content');let previousFocus;
dialog.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();dialog.close();}});
function openProject(id){const p=projects[id];if(!p)return;previousFocus=document.activeElement;dialogContent.innerHTML=`<span class="dialog-status">${p.status}</span><h2 id="dialog-title">${p.title}</h2><p class="dialog-lead">${p.lead}</p><div class="tags">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div><section class="case-preview" aria-labelledby="case-preview-title"><div class="case-preview-heading"><h3 id="case-preview-title">Workflow overview</h3><span>Based on documented behavior</span></div><ol class="case-flow" aria-label="${p.title} workflow">${p.flow.map(s=>`<li>${s}</li>`).join('')}</ol><p class="case-caption">Process summary only; this is not a verified deployment architecture or product screenshot.</p></section><div class="dialog-block"><h3>The idea</h3><p>${p.overview}</p></div><div class="dialog-block"><h3>${id==='payroll'?'Working foundation':'What it does'}</h3><ul>${p.built.map(s=>`<li>${s}</li>`).join('')}</ul></div><div class="dialog-block case-contribution"><h3>My contribution</h3><p>Contribution details need your confirmation before publication.</p></div>${p.next?`<div class="dialog-block"><h3>What’s next</h3><p>${p.next}</p></div>`:''}${p.recognition?`<div class="dialog-block"><h3>Recognition</h3><p>${p.recognition}</p></div>`:''}${p.note?`<div class="dialog-block"><h3>Project scope</h3><p>${p.note}</p></div>`:''}<div class="dialog-actions">${p.href?`<a class="text-link" href="${p.href}" target="_blank" rel="noopener noreferrer">View repository <span class="round">↗</span></a>`:'<a class="text-link" href="mailto:aashishraj09a@gmail.com?subject=Tell%20me%20about%20WASH%20AI">Talk about this project <span class="round">↗</span></a>'}${p.demo?`<a class="text-link" href="${p.demo}" target="_blank" rel="noopener noreferrer">View live demo <span class="round">↗</span></a>`:''}</div>`;dialog.showModal();dialog.scrollTop=0;document.body.classList.add('body-locked');document.querySelector('.dialog-close').focus();}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.open)));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('body-locked');previousFocus?.focus({preventScroll:true});});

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

const terminal = document.getElementById('terminal-output');
const terminalForm = document.getElementById('terminal-form');
const terminalInput = document.getElementById('terminal-input');
const terminalCommands = ['about','projects','skills','experience','contact','help','clear'];
const terminalResponses = {
  about:['Aashish Raj — computer science student and AI & automation builder.','B.Tech Computer Science & Engineering, Rungta International Skills University, Bhilai.'],
  projects:['AI Attendance Monitoring System','W.A.S.H AI','PayrollSystem','Carbon Footprint App'],
  skills:['Python · Java · JavaScript · HTML · CSS','n8n · API integration · workflow automation','OpenAI · Gemini API · Azure OpenAI · Microsoft Foundry · Hugging Face · Google Cloud','Areas of interest: agentic AI, multi-agent systems, machine learning, and data science.','Git · GitHub · VS Code · Streamlit · Plotly · LaTeX'],
  experience:['GeeksforGeeks Campus Body — RISU: Student Co-Lead & Tech Lead.','Google Gemini Student Ambassador.'],
  contact:['Email: aashishraj09a@gmail.com','GitHub: github.com/aash1sh9','LinkedIn: linkedin.com/in/aashish-raj-a27120362/','Open to collaboration around software, AI, and automation.'],
  help:['Available commands: about, projects, skills, experience, contact, clear.']
};
const terminalHistory = [];
let terminalHistoryIndex = 0;
let terminalDraft = '';
function appendTerminalLine(text, kind='response') {
  const line = document.createElement('p');
  line.className = `terminal-output-line terminal-${kind}`;
  line.textContent = text;
  terminal.append(line);
  while (terminal.children.length > 100) terminal.firstElementChild.remove();
  terminal.scrollTop = terminal.scrollHeight;
}
terminalForm.addEventListener('submit',event=>{
  event.preventDefault();
  const input = terminalInput.value.trim();
  if (!input) return;
  terminalHistory.push(input);
  terminalHistoryIndex = terminalHistory.length;
  terminalDraft = '';
  const [command,...args] = input.toLowerCase().split(/\s+/);
  if (command === 'clear' && args.length === 0) {
    terminal.replaceChildren();
    terminalInput.value = '';
    return;
  }
  appendTerminalLine(`aashish@portfolio:~$ ${input}`,'command');
  if (!terminalCommands.includes(command)) {
    appendTerminalLine(`Command not found: ${command}. Type help to see available commands.`,'error');
  } else if (args.length) {
    appendTerminalLine(`${command} does not take arguments. Type help to see available commands.`,'error');
  } else {
    for (const response of terminalResponses[command] ?? []) appendTerminalLine(response);
  }
  terminalInput.value = '';
});
terminalInput.addEventListener('keydown',event=>{
  if (event.key === 'ArrowUp' && terminalHistory.length) {
    event.preventDefault();
    if (terminalHistoryIndex === terminalHistory.length) terminalDraft = terminalInput.value;
    terminalHistoryIndex = Math.max(0,terminalHistoryIndex - 1);
    terminalInput.value = terminalHistory[terminalHistoryIndex];
  } else if (event.key === 'ArrowDown' && terminalHistoryIndex < terminalHistory.length) {
    event.preventDefault();
    terminalHistoryIndex = Math.min(terminalHistory.length,terminalHistoryIndex + 1);
    terminalInput.value = terminalHistoryIndex === terminalHistory.length ? terminalDraft : terminalHistory[terminalHistoryIndex];
  } else if (event.key === 'Tab') {
    const prefix = terminalInput.value.trim().toLowerCase();
    const matches = terminalCommands.filter(command=>command.startsWith(prefix));
    if (prefix && matches.length === 1) {
      event.preventDefault();
      terminalInput.value = `${matches[0]} `;
    } else if (prefix && matches.length > 1) {
      appendTerminalLine(`Commands: ${matches.join(', ')}`);
    }
  }
});

const workflowExamples = {
  general:{
    disclosure:'Illustrative general flow',
    summary:'A conceptual path from a user request through an AI agent and its tools to an answer.',
    steps:[
      {label:'User input',detail:'A person provides a question, task, or goal.'},
      {label:'AI agent',detail:'The agent interprets the request and determines what to do next.'},
      {label:'Tool selection',detail:'The agent chooses an available tool that can help with the task.'},
      {label:'APIs / external tools',detail:'External services return information or perform a requested operation.'},
      {label:'Processing',detail:'The agent interprets the result and prepares a response.'},
      {label:'Final output',detail:'The response or result is returned to the person.'}
    ]
  },
  wash:{
    disclosure:'Concept sketch · not verified WASH AI implementation',
    summary:'An illustrative multi-agent pattern inspired by WASH AI’s documented conversation insights and summaries; it does not describe the project’s verified internals.',
    steps:[
      {label:'Exported chat',detail:'WASH AI is documented as working with exported WhatsApp conversations.'},
      {label:'Coordinator agent',detail:'Illustrative role: routes the task to specialist agents. This role is not verified in WASH AI.'},
      {label:'Analysis agent',detail:'Illustrative role: identifies useful conversation information. The multi-agent assignment is conceptual.'},
      {label:'Summary agent',detail:'Illustrative role: drafts a concise summary. The multi-agent assignment is conceptual.'},
      {label:'Synthesis',detail:'Illustrative step: combines specialist results into one response.'},
      {label:'Insights & summary',detail:'WASH AI is documented as producing insights and actionable summaries.'}
    ]
  }
};
const workflowTabs = [...document.querySelectorAll('[data-agent-mode]')];
const workflowPanel = document.getElementById('agent-tabpanel');
const workflowList = document.getElementById('agent-flow');
const workflowDisclosure = document.getElementById('agent-disclosure');
const workflowSummary = document.getElementById('agent-summary');
const workflowDetail = document.getElementById('agent-step-detail');
function renderWorkflow(mode){
  const example = workflowExamples[mode];
  if (!example) return;
  const activeTab = workflowTabs.find(tab=>tab.dataset.agentMode===mode);
  workflowTabs.forEach(tab=>{
    const active = tab===activeTab;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  workflowPanel.setAttribute('aria-labelledby',activeTab.id);
  workflowDisclosure.textContent = example.disclosure;
  workflowSummary.textContent = example.summary;
  workflowList.dataset.mode = mode;
  workflowList.setAttribute('aria-label',`${example.disclosure} workflow`);
  workflowList.replaceChildren();
  example.steps.forEach((step,index)=>{
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'agent-node';
    button.setAttribute('aria-pressed',String(index===0));
    button.title = step.detail;
    const number = document.createElement('span');
    number.className = 'agent-node-index';
    number.textContent = String(index+1).padStart(2,'0');
    const label = document.createElement('span');
    label.className = 'agent-node-label';
    label.textContent = step.label;
    button.append(number,label);
    button.addEventListener('click',()=>{
      workflowList.querySelectorAll('.agent-node').forEach(node=>node.setAttribute('aria-pressed',String(node===button)));
      workflowDetail.textContent = step.detail;
    });
    item.append(button);
    workflowList.append(item);
  });
  workflowDetail.textContent = example.steps[0].detail;
}
workflowTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>renderWorkflow(tab.dataset.agentMode));
  tab.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key==='Home' ? 0 : event.key==='End' ? workflowTabs.length-1 : (index+(event.key==='ArrowRight'?1:-1)+workflowTabs.length)%workflowTabs.length;
    workflowTabs[nextIndex].focus();
    renderWorkflow(workflowTabs[nextIndex].dataset.agentMode);
  });
});
renderWorkflow('general');

const currentBuilds = [
  {status:'Ongoing Development',statusClass:'status-ongoing',title:'W.A.S.H AI',description:'Ongoing development focused on insights and actionable summaries from exported WhatsApp conversations.',technologies:['Python','OpenAI API']},
  {status:'Exploring',statusClass:'status-exploring',title:'Agentic AI & multi-agent systems',description:'A confirmed area of interest; no specific implementation is claimed here.'},
  {status:'Exploring',statusClass:'status-exploring',title:'AI automation & workflows',description:'Exploring practical automation patterns and intelligent software workflows.'},
  {status:'Exploring',statusClass:'status-exploring',title:'Software engineering & web technologies',description:'Continuing to explore software development and web technologies.'}
];
const buildingList = document.getElementById('building-list');
for (const item of currentBuilds) {
  const article = document.createElement('article');
  article.className = 'building-item';
  article.setAttribute('role','listitem');
  const status = document.createElement('span');
  status.className = `building-status ${item.statusClass}`;
  status.textContent = item.status;
  const content = document.createElement('div');
  content.className = 'building-copy';
  const title = document.createElement('h3');
  title.textContent = item.title;
  const description = document.createElement('p');
  description.textContent = item.description;
  content.append(title,description);
  if (item.technologies?.length) {
    const stack = document.createElement('div');
    stack.className = 'tags';
    for (const technology of item.technologies) {
      const tag = document.createElement('span');
      tag.textContent = technology;
      stack.append(tag);
    }
    content.append(stack);
  }
  article.append(status,content);
  if (item.href) {
    const link = document.createElement('a');
    link.className = 'text-link building-link';
    link.href = item.href;
    link.innerHTML = `${item.linkLabel} <span class="round" aria-hidden="true">↗</span>`;
    article.append(link);
  }
  buildingList.append(article);
}

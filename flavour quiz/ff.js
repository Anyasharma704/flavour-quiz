
const QS = [
  {
    q:"What's your current mood right now?",
    opts:[
      {tag:"fresh",   mark:"A", label:"Electric & restless"},
      {tag:"dreamy",  mark:"B", label:"Soft & faraway"},
      {tag:"bold",    mark:"C", label:"Fired up & focused"},
      {tag:"cozy",    mark:"D", label:"Warm & unhurried"},
    ]
  },
  {
    q:"Your perfect weekend looks like:",
    opts:[
      {tag:"bold",    mark:"A", label:"Somewhere new, no plan"},
      {tag:"cozy",    mark:"B", label:"Books, silence, tea"},
      {tag:"social",  mark:"C", label:"People, noise, laughter"},
      {tag:"creative",mark:"D", label:"Making something by hand"},
    ]
  },
  {
    q:"Which word fits you best?",
    opts:[
      {tag:"sweet",   mark:"A", label:"Gentle"},
      {tag:"complex", mark:"B", label:"Layered"},
      {tag:"bold",    mark:"C", label:"Intense"},
      {tag:"fresh",   mark:"D", label:"Bright"},
    ]
  },
  {
    q:"Where do you eat your ice cream?",
    opts:[
      {tag:"cozy",    mark:"A", label:"Home, feet up"},
      {tag:"fresh",   mark:"B", label:"Outside, golden hour"},
      {tag:"social",  mark:"C", label:"Somewhere loud & fun"},
      {tag:"dreamy",  mark:"D", label:"Rooftop, late night"},
    ]
  },
  {
    q:"Pick a texture that calls to you:",
    opts:[
      {tag:"bold",    mark:"A", label:"Crunchy chunks"},
      {tag:"sweet",   mark:"B", label:"Silky smooth"},
      {tag:"fresh",   mark:"C", label:"Light & airy"},
      {tag:"complex", mark:"D", label:"Swirled layers"},
    ]
  }
];

const FLAVORS = {
  strawberry:{
    type:"sweet soul",
    name:"Strawberry",
    nameEm:"& Cream",
    scoop1:"#E88098",scoop2:"#FBCFD8",
    desc:"Warmth in human form. People feel instantly at ease around you — your energy is sincere, quietly magnetic, and unhurried. You find beauty in ordinary things done well.",
    traits:["warm-hearted","genuine","nostalgic","quietly magnetic"]
  },
  matcha:{
    type:"complex soul",
    name:"Ceremonial",
    nameEm:"Matcha",
    scoop1:"#6FA888",scoop2:"#B8DEC8",
    desc:"You prefer depth over noise. You move with intention, think before you speak, and your inner world is vast. There is always more to you than anyone first sees.",
    traits:["thoughtful","layered","rare","quietly powerful"]
  },
  bold:{
    type:"bold soul",
    name:"Dark",
    nameEm:"Chocolate",
    scoop1:"#6A3828",scoop2:"#A06048",
    desc:"Intense, magnetic, unforgettable. You walk into a room and something shifts. You do not do half-measures. Your conviction is your superpower.",
    traits:["intense","fearless","magnetic","unfiltered"]
  },
  fresh:{
    type:"bright soul",
    name:"Mango",
    nameEm:"Sorbet",
    scoop1:"#E89830",scoop2:"#F8CC78",
    desc:"Pure sunshine — vibrant, refreshing, and impossible not to smile around. You bring brightness wherever you land, and your enthusiasm is genuinely contagious.",
    traits:["vibrant","joyful","spontaneous","refreshing"]
  },
  dreamy:{
    type:"dreamy soul",
    name:"Lavender",
    nameEm:"& Honey",
    scoop1:"#9878C8",scoop2:"#CCB8F0",
    desc:"You live somewhere between reality and imagination — exactly where the interesting things happen. Sensitive, creative, deeply romantic. People feel seen with you.",
    traits:["dreamy","creative","empathetic","ethereal"]
  },
  cozy:{
    type:"classic soul",
    name:"Cookies",
    nameEm:"& Cream",
    scoop1:"#8878A0",scoop2:"#D0C8E8",
    desc:"Everyone's favourite. Classic with a twist — you bring people together effortlessly, know how to hold a room, and make every moment feel a little warmer.",
    traits:["fun-loving","inclusive","reliable","always a vibe"]
  },
  social:{
    type:"social soul",
    name:"Cookies",
    nameEm:"& Cream",
    scoop1:"#8878A0",scoop2:"#D0C8E8",
    desc:"Everyone's favourite. Classic with a twist — you bring people together effortlessly, know how to hold a room, and make every moment feel a little warmer.",
    traits:["fun-loving","inclusive","reliable","always a vibe"]
  },
  creative:{
    type:"complex soul",
    name:"Ceremonial",
    nameEm:"Matcha",
    scoop1:"#6FA888",scoop2:"#B8DEC8",
    desc:"You prefer depth over noise. You move with intention, think before you speak, and your inner world is vast. There is always more to you than anyone first sees.",
    traits:["thoughtful","layered","rare","quietly powerful"]
  }
};

let answers=[];
let currentQ=0;

function startQuiz(){
  document.getElementById('startScreen').style.display='none';
  document.getElementById('dots').style.display='flex';
  document.getElementById('mainTitle').innerHTML='Question<br><em>one.</em>';
  document.getElementById('mainSub').textContent='';
  renderQ(0);
  document.getElementById('quizScreen').style.display='block';
}

function renderQ(i){
  const q=QS[i];
  const qs=document.getElementById('quizScreen');
  qs.innerHTML=`
    <div class="q-block">
      <div class="q-num">${i+1} / 5</div>
      <div class="q-text">${q.q}</div>
      <div class="options" id="opts">
        ${q.opts.map((o,idx)=>`
          <button class="opt" onclick="pick(${i},${idx},'${o.tag}')">
            <span class="opt-mark">${o.mark}</span>
            <span class="opt-label">${o.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  updateDots(i);
  const titles=["Question<br><em>one.</em>","Question<br><em>two.</em>","Question<br><em>three.</em>","Question<br><em>four.</em>","Question<br><em>five.</em>"];
  document.getElementById('mainTitle').innerHTML=titles[i];
}

function updateDots(i){
  document.querySelectorAll('.dot').forEach((d,idx)=>{
    d.classList.remove('active','done');
    if(idx<i) d.classList.add('done');
    if(idx===i) d.classList.add('active');
  });
}

function pick(qIdx,optIdx,tag){
  const opts=document.querySelectorAll('.opt');
  opts.forEach(o=>o.classList.remove('picked'));
  opts[optIdx].classList.add('picked');
  answers[qIdx]=tag;
  morphScoop(tag);
  setTimeout(()=>{
    if(qIdx<4){
      currentQ=qIdx+1;
      renderQ(currentQ);
    } else {
      showResult();
    }
  },380);
}

const SCOOP_COLORS={
  fresh:  ["#E89830","#F8CC78"],
  dreamy: ["#9878C8","#CCB8F0"],
  bold:   ["#6A3828","#A06048"],
  cozy:   ["#8878A0","#D0C8E8"],
  sweet:  ["#E88098","#FBCFD8"],
  complex:["#6FA888","#B8DEC8"],
  energetic:["#E89830","#F8CC78"],
  social: ["#8878A0","#D0C8E8"],
  creative:["#6FA888","#B8DEC8"],
  outdoor:["#E89830","#B8DEC8"],
};

function morphScoop(tag){
  const c=SCOOP_COLORS[tag]||["#E88098","#FBCFD8"];
  const s1=document.getElementById('s1');
  const s2=document.getElementById('s2');
  s1.style.transition='fill 0.7s ease';
  s2.style.transition='fill 0.7s ease';
  s1.setAttribute('fill',c[0]);
  s2.setAttribute('fill',c[1]);
}

function getFlavorKey(){
  const counts={};
  answers.forEach(t=>{counts[t]=(counts[t]||0)+1;});
  const top=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0][0];
  return top;
}

function showResult(){
  document.getElementById('quizScreen').style.display='none';
  document.getElementById('dots').style.display='none';
  const key=getFlavorKey();
  const f=FLAVORS[key]||FLAVORS.strawberry;

  morphScoop(key);

  document.getElementById('mainTitle').innerHTML='Your<br><em>flavor.</em>';
  document.getElementById('mainSub').textContent='';

  const rs=document.getElementById('resultScreen');
  rs.innerHTML=`
    <div class="result-area">
      <div class="result-type">${f.type}</div>
      <div class="result-name">${f.name}<br><em>${f.nameEm}</em></div>
      <div class="result-divider"></div>
      <p class="result-desc">${f.desc}</p>
      <div class="result-traits">${f.traits.map(t=>`<span class="trait">${t}</span>`).join('')}</div>
      <div class="result-actions">
        <button class="btn-share" onclick="doShare('${f.name} ${f.nameEm}')">Share my flavor</button>
        <button class="btn-again" onclick="restart()">Try again</button>
      </div>
    </div>
  `;
  rs.style.display='block';
  popParticles();
}

function popParticles(){
  const colors=['#B8893A','#E88098','#6FA888','#9878C8','#E89830'];
  for(let i=0;i<24;i++){
    const p=document.createElement('div');
    const sz=4+Math.random()*6;
    const tx=(Math.random()-0.5)*320;
    const ty=-(60+Math.random()*220);
    p.style.cssText=`position:fixed;width:${sz}px;height:${sz}px;border-radius:${Math.random()>0.5?'50%':'2px'};background:${colors[i%colors.length]};left:50vw;top:40vh;pointer-events:none;z-index:999;animation:pop 0.9s cubic-bezier(0.22,1,0.36,1) ${i*0.025}s both`;
    p.style.setProperty('--tx',tx+'px');
    p.style.setProperty('--ty',ty+'px');
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),1200);
  }
  if(!document.getElementById('popKF')){
    const st=document.createElement('style');
    st.id='popKF';
    st.textContent='@keyframes pop{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--tx),var(--ty)) scale(0);opacity:0}}';
    document.head.appendChild(st);
  }
}

function restart(){
  answers=[];currentQ=0;
  document.getElementById('resultScreen').style.display='none';
  document.getElementById('resultScreen').innerHTML='';
  document.getElementById('s1').setAttribute('fill','#F4A0C0');
  document.getElementById('s2').setAttribute('fill','#F4A0C0');
  document.getElementById('s1').style.transition='';
  document.getElementById('s2').style.transition='';
  document.getElementById('mainTitle').innerHTML='Question<br><em>one.</em>';
  document.getElementById('mainSub').textContent='';
  document.getElementById('dots').style.display='flex';
  renderQ(0);
  document.getElementById('quizScreen').style.display='block';
}

function doShare(name){
  const t=`My ice cream flavor is ${name}. What's yours?`;
  if(navigator.share){navigator.share({title:'My Ice Cream Flavor',text:t});}
  else if(navigator.clipboard){navigator.clipboard.writeText(t);}
}

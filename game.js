'use strict';
const app = document.querySelector('#app');
const fa = n => Number(n).toLocaleString('fa-IR',{useGrouping:false});
const wordPool = [
  'برف','مترو','ایستگاه','پالتو','روزنامه','قطار','بایگانی','پرونده','تلگراف','رادیو',
  'سفارت','کتابخانه','هتل','ساعت','چای','دوربین','نامه','کلید','چمدان','مهر',
  'کافه','تلفن','نقشه','اتوبوس','دفترچه','گذرنامه','خیابان','پل','کتاب','چراغ',
  'صندوق نامه','دستکش','شال گردن','کلاه','روزنامه‌فروش','ماشین تحریر','عینک','چتر','تاکسی','بلیت',
  'پستچی','نگهبان','مترجم','خبرنگار','عکاس','راننده','پزشک','مهندس','دانشجو','معلم',
  'تئاتر','سینما','موزه','دانشگاه','پارک','رستوران','بازار','کارخانه','اداره','فروشگاه',
  'پله','آسانسور','پنجره','پرده','میز','صندلی','قفسه','کمد','گاوصندوق','پاکت',
  'مداد','خودکار','کاغذ','تمبر','دستبند','آینه','چکمه','چتر نجات','چراغ قوه','قطب‌نما',
  'گوشی تلفن','دستگاه ضبط','پلاک','تابلو','نردبان','بخاری','شومینه','دودکش','شکلات','نان',
  'سوپ','سیب زمینی','قند','فنجان','کبریت','سکه','اسکناس','کیف پول','دفتر خاطرات','تلسکوپ'
];
const dossiers=[["red-winter","زمستان سرخ","مسکو · ۱۹۸۵","چرا یک افسر کاگ‌ب با کیسهٔ خرید منتظر ایستاده بود؟","اولگ گوردیفسکی، افسر کاگ‌ب، سال‌ها برای بریتانیا هم کار می‌کرد. وقتی او را از لندن به مسکو فراخواندند و بازجویی کردند، زیر نظر بود. یک روز در مسکو با کیسهٔ خریدی در دست منتظر ماند. مردی از کنارش گذشت و شکلات خورد.","کیسهٔ خرید پیام درخواست کمک بود. شکلات خوردن مرد رهگذر یعنی بریتانیایی‌ها پیام را گرفته‌اند. عملیات «پیملیکو» به جریان افتاد و گوردیفسکی همان سال با کمک بریتانیا از شوروی خارج شد.","https://www.theguardian.com/world/2025/mar/21/oleg-gordievsky-obituary","گاردین، زندگی گوردیفسکی",""],["garbo","جاسوسان کاغذی","لیسبون · ۱۹۴۱","چطور از بریتانیا گزارش می‌فرستاد وقتی در پرتغال بود؟","خوان پوجول به آلمانی‌ها قول داده بود به انگلستان برود و برایشان جاسوسی کند. سر از لیسبون درآورد. با این حال، گزارش‌هایش یکی پس از دیگری می‌رسیدند. او حتی از آدم‌هایی خبر می‌داد که در بریتانیا برایش کار می‌کردند.","پوجول با کمک راهنمای سفر و نشریات، از لیسبون دربارهٔ زندگی در بریتانیا گزارش می‌نوشت. مأمورانش همه خیالی بودند. بعدها با نام «گاربو» با اطلاعات بریتانیا همکاری کرد و همین شبکه را برای گمراه کردن آلمان به کار گرفت.","https://www.mi5.gov.uk/history/world-war-ii/agent-garbo","سرویس امنیتی بریتانیا، گاربو","بندر|کشتی|تراموا|کارت پستال|خودنویس|جوهر|کافه|چاپخانه|سردبیر|مترجم|هتل|چمدان|بلیت|قطار|پستچی|تمبر|پاکت|تلفن|کتابخانه|کاغذ|دکه|بالکن|میدان|عکاس|ماشین تحریر|قطب‌نما|ملوان|چتر|ساعت جیبی|دوچرخه"],["nickel","پنج سنتِ مشکوک","بروکلین · ۱۹۵۳","وقتی پول از دستش افتاد، چرا دو تکه شد؟","پسر روزنامه‌رسان داشت پولی را که از مشتری گرفته بود نگاه می‌کرد. یکی از سکه‌ها زیادی سبک بود. از دستش افتاد و باز شد. توی آن عکس کوچکی بود، پر از ردیف‌های عدد. این پول قرار بود به دست چه کسی برسد؟","سال ۱۹۵۷، چهار سال بعد از کشف سکه، یک مأمور شوروی به نام رینو هایهانن به غرب پناه برد. معلوم شد پیام برای خود او بوده. مسکو در آن پیام ورودش را به آمریکا خوشامد گفته بود.","https://www.fbi.gov/history/cases-and-criminals/hollow-nickel-rudolph-abel","اف‌بی‌آی، پروندهٔ سکهٔ توخالی","دکه|دوچرخه|کیف پول|اسکناس|چاپخانه|بقالی|پل|مترو|پیاده‌رو|سطل زباله|آژیر|تاکسی|مغازه|آپارتمان|کارآگاه|تلفن|دوربین|ذره‌بین|کیوسک|شیرینی‌فروشی|نقاش|قلم‌مو|کارگاه|دایره‌المعارف|گیشه|پاکت|پله|کلاه|کلید|زنگ در"],["argo","فیلمی که ساخته نشد","تهران · بهمن ۱۳۵۸","چرا برای فیلمی که قرار نبود ساخته شود، استودیو زدند؟","در هالیوود شرکتی به نام «استودیو شش» راه افتاد. پروژه‌اش فیلمی علمی‌تخیلی به نام «آرگو» بود. آن سوی دنیا، شش نفر در تهران قرار بود در نقش عوامل همین فیلم به فرودگاه بروند.","آن شش نفر دیپلمات‌های آمریکایی بودند که در خانه‌های دیپلمات‌های کانادایی پناه گرفته بودند. کانادا و آمریکا برای خروجشان همکاری کردند. گروه با پوشش جست‌وجوی محل فیلم‌برداری، روز ۲۸ ژانویهٔ ۱۹۸۰ از ایران خارج شد.","https://www.cia.gov/stories/story/ten-fascinating-cia-missions","آرشیو سیا، عملیات آرگو","مهرآباد|چمدان|گذرنامه|بلیت|خلبان|باند پرواز|برج مراقبت|مهماندار|تاکسی|سالن انتظار|صف|بلندگو|مهر|عینک آفتابی|دوربین|سه‌پایه|کارگردان|بازیگر|فیلم‌نامه|پوستر|گریم|سینما|میکروفون|لباس|نورافکن|تهیه‌کننده|صندلی|پرده|لنز|نقشه"]].map(([id,title,date,hook,intro,end,url,source,list],i)=>({id,title,date,hook,intro,end,url,source,num:fa(1000+i+1).slice(1),words:list?list.split("|"):wordPool.filter(w=>w!=="شکلات").concat("پوتین چرمی")}));
let selected=0;
const state = {
  screen: 'archive', players: 6, spies: 1, minutes: 5, spiesKnow: false,
  word: '', spySlots: [], index: 0, total: 0, deadline: 0, lastTick: null, lastWord: null
};
let timerHandle = null, audioContext = null;
const maxSpies = () => Math.max(1,Math.floor((state.players-1)/2));
function randomIndex(length) {
  if (window.crypto?.getRandomValues) {
    const n = new Uint32Array(1); const bound = Math.floor(0x100000000/length)*length;
    do { crypto.getRandomValues(n); } while (n[0]>=bound);
    return n[0]%length;
  }
  return Math.floor(Math.random()*length);
}
function shuffle(items) {
  for (let i=items.length-1;i>0;i--) {
    const j=randomIndex(i+1); [items[i], items[j]]=[items[j],items[i]];
  }
  return items;
}
function go(screen) {
  document.querySelector('#confirm')?.remove();
  state.screen=screen;
  render();
  window.scrollTo(0,0);
}
function header(back) {
  return `<header class="header"><div class="brand"><div class="brand-mark" aria-hidden="true"></div><div><div class="brand-title" role="img" aria-label="کارآگاه حقیقی"></div><div class="brand-sub" role="img" lang="en" aria-label="True Detective"></div></div></div>${back?'<button class="back" data-action="'+back+'">بازگشت ↩</button>':''}</header>`;
}
function primary(action,label) { return `<button class="primary" data-action="${action}">${label}</button>`; }
function secondary(action,label) { return `<button class="secondary" data-action="${action}">${label}</button>`; }
function progress() {return '<div class="steps" aria-label="پیشرفت توزیع نقش‌ها">'+Array.from({length:state.players},(_,i)=>`<span class="${i<state.index?'done':i===state.index?'active':''}"></span>`).join('')+'</div>';}
function stepper(key,min,max) {return `<div class="stepper"><button aria-label="کاهش" data-step="${key}" data-delta="-1" ${state[key]<=min?'disabled':''}>−</button><strong>${fa(state[key])}</strong><button aria-label="افزایش" data-step="${key}" data-delta="1" ${state[key]>=max?'disabled':''}>+</button></div>`;}
const packetTags={'red-winter':'محرمانه',garbo:'پست هوایی · لیسبون',nickel:'مدرک ۰۰۳ · بروکلین',argo:'آرگو | گروه تولید'};
function packet(d){
  return `<div class="envelope" aria-hidden="true"><span class="seal">${d.id==='nickel'?'۵¢':'✦'}</span><span class="packet-label">${packetTags[d.id]}</span></div>`;
}
function playPacket(){
  initAudio();
  const ctx=audioContext;
  if(!ctx)return;
  try{
    const [duration,hz,delay]=[[.09,880,.075],[.23,3200,.1],[.29,1800,.03],[.045,4200,.092]][selected];
    const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    for(const start of [0,reduced ? delay : .28]){
      const b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*duration),ctx.sampleRate);
      const samples=b.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*.17*(1-i/samples.length)**2;
      const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      src.buffer=b;filter.type='bandpass';filter.frequency.value=hz*(start ? 0.8 : 1);
      filter.Q.value=selected===3?7:.7;
      src.connect(filter);filter.connect(ctx.destination);src.start(ctx.currentTime+start);
    }
  }catch{}
}
// Keep the full Persian text shaped and accessible. Only mask the unread range.
const seenText = new Set();
let finishTyping = null;
const roleBeats = [0, 76, 165, 235, 332, 414, 510];

function keyClick(){
  const ctx=audioContext;
  if(ctx?.state!=='running')return;
  try{
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.032),ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++){
      const t=i/ctx.sampleRate;
      const impact=Math.exp(-350*t)+.45*Math.exp(-300*Math.abs(t-.014));
      data[i]=impact*((Math.random()-.5)*.09+.025*Math.sin(4400*t));
    }
    const source=ctx.createBufferSource();
    source.buffer=buffer;
    source.connect(ctx.destination);
    source.start();
  }catch{} // Audio is optional.
}

function typingSteps(text, privateCard){
  const ends=Array.from(new Intl.Segmenter('fa').segment(text),s=>s.index+s.segment.length);
  if(privateCard){
    // Identical audible rhythm for every role and secret length.
    return roleBeats.map((at,i)=>({
      at,end:ends[Math.ceil((i+1)*ends.length/roleBeats.length)-1],sound:true
    }));
  }
  let at=0;
  return ends.map(end=>{
    const char=text[end-1];
    const step={at,end,sound:!(/\s/.test(char))};
    at+=18+Math.random()*22+(/[.؟!]/.test(char)?220:/[،,؛]/.test(char)?110:0);
    return step;
  });
}

function finishOpening(){
  const opening=app.querySelector('.opening');
  opening?.querySelector('.envelope').remove();
  opening?.classList.remove('opening');
}

function typeDocument(){
  const privateCard=state.screen==='reveal';
  const selector={case:'.paper p b, .paper p + p',history:'.paper p:first-of-type',reveal:'.role-card .word'}[state.screen];
  if(!selector || !window.CSS?.highlights || !window.Highlight || !Intl.Segmenter)return;
  const key=privateCard?'player-'+state.index:state.screen+'-'+selected;
  if(seenText.has(key)){
    if(privateCard)finishOpening();
    return;
  }
  seenText.add(key);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const nodes=Array.from(app.querySelectorAll(selector),el=>el.firstChild);
  if(!nodes.length)return;
  const ranges=nodes.map(node=>{
    const range=document.createRange();
    range.selectNodeContents(node);
    return range;
  });
  CSS.highlights.set('untyped',new Highlight(...ranges));
  initAudio();
  let timer;
  finishTyping=()=>{
    clearTimeout(timer);
    CSS.highlights.delete('untyped');
    finishOpening();
    finishTyping=null;
  };
  let offset=privateCard?1450:70;
  const steps=nodes.flatMap((node,i)=>{
    const part=typingSteps(node.data,privateCard).map(step=>({...step,at:offset+step.at,i}));
    offset=part.at(-1).at+300;
    return part;
  });
  let index=0;
  function advance(){
    const step=steps[index++];
    ranges[step.i].setStart(nodes[step.i],step.end);
    if(step.sound)keyClick();
    if(index===steps.length)finishTyping();
    else timer=setTimeout(advance,steps[index].at-step.at);
  }
  timer=setTimeout(advance,steps[0].at);
}

function render() {
  finishTyping?.();
  const d=dossiers[selected]; app.dataset.screen=state.screen;
  app.dataset.case=state.screen==='archive'?'base':d.id;
  let markup='';
  switch(state.screen) {
    case 'archive':
      markup=header()+`<section class="content"><h1>آرشیو پرونده‌ها</h1>${dossiers.map((c,i)=>`<button class="case-cover" data-case="${c.id}" data-action="case" data-index="${i}"><div class="art"><div class="case-tab">پرونده ${c.num}</div></div><div class="case-meta"><div><h2>${c.title}</h2><div class="case-date">${c.date}</div></div><span class="open-arrow" aria-hidden="true">←</span></div><p class="hook">${c.hook}</p></button>`).join('')}</section>`; break;
    case 'case':
      markup=header('archive')+`<section class="content"><div class="cover-detail" role="img" aria-label="تصویرسازی ${d.title}"></div><div class="paper"><div class="paper-title"><h2>${d.title}</h2><span class="stamp">محرمانه</span></div><div class="small">${d.date}</div><p><b>${d.hook}</b></p><p>${d.intro}</p></div><div class="actions">${primary('setup','آماده‌سازی بازی')}${secondary('history','پشت پرونده')}</div></section>`; break;
    case 'setup':
      markup=header('case')+`<section class="content"><div class="setup-intro"><span class="mini-cover" aria-hidden="true"></span><div><h2>آماده‌سازی پرونده</h2><p class="intro">${d.title}</p></div></div><div class="setup-panel"><div class="setting"><div><h3>بازیکنان</h3><p>همه افراد حاضر</p></div>${stepper('players',3,20)}</div><div class="setting"><div><h3>جاسوس‌ها</h3><p>تعداد نقش‌های مخفی</p></div>${stepper('spies',1,maxSpies())}</div><div class="setting"><div><h3>زمان بازجویی</h3><p>دقیقه</p></div>${stepper('minutes',1,15)}</div>${state.spies>1?'<label class="setting"><div><h3>جاسوس‌ها همدیگر را می‌شناسند</h3><p>شناسایی پیش از شروع بازی</p></div><input id="know" class="toggle" type="checkbox" '+(state.spiesKnow?'checked':'')+'></label>':''}</div><div class="summary"><span>مأموران: <strong>${fa(state.players-state.spies)}</strong></span><span>جاسوس‌ها: <strong>${fa(state.spies)}</strong></span></div><div class="actions">${primary('create','توزیع نقش‌ها')}</div></section>`; break;
    case 'handoff':
      markup=header()+`<section class="content">${progress()}<div class="center">${packet(d)}<div><h2>بازیکن ${fa(state.index+1)}</h2><p>گوشی را بگیر و مطمئن شو کسی صفحه را نمی‌بیند.</p></div></div><div class="actions">${primary('reveal','مشاهده نقش من')}${secondary('cancel','لغو دور')}</div></section>`; break;
    case 'reveal': {
      const spy=state.spySlots.includes(state.index);
      markup=header()+`<section class="content">${progress()}<div class="center opening">${packet(d)}<p>فقط خودت این کارت را ببین.</p><div class="role-card ${spy?'spy':''}"><div class="role-emblem" aria-hidden="true">${spy?'◉':'✦'}</div><div class="role-label">${spy?'نقش تو: جاسوس':'نقش تو: مأمور'}</div>${spy?'<div class="word">نفوذی</div><div class="role-hint">بلوف بزن، نقش خودت را پنهان کن و کلمه را کشف کن.</div>':'<div><div class="word-label">کلمه محرمانه</div><div class="word">'+state.word+'</div></div><div class="role-hint">با سؤال‌های غیرمستقیم، جاسوس را کشف کن.</div>'}</div></div><div class="actions">${primary('conceal','پنهان کردن کارت')}</div></section>`; break;
    }
    case 'recognize':
      markup=header()+`<section class="content"><div class="center"><h2>شناسایی جاسوس‌ها</h2><p>همه بازیکنان چشم‌هایشان را ببندند. فقط جاسوس‌ها برای چند لحظه چشم‌هایشان را باز کنند و همدیگر را بشناسند. سپس همه آماده شوند.</p></div><div class="actions">${primary('ready','شناسایی انجام شد')}</div></section>`; break;
    case 'ready':
      markup=header()+`<section class="content"><div class="center">${packet(d)}<h2>مأموریت آماده است</h2><p>همه نقش خود را می‌دانند. با اولین سؤال شروع کنید و مراقب باشید کلمه را لو ندهید.</p></div><div class="summary"><span>${fa(state.players)} بازیکن</span><span>${fa(state.minutes)} دقیقه</span></div><div class="actions">${primary('start','شروع بازجویی')}${secondary('cancel','لغو دور')}</div></section>`; break;
    case 'discussion':
      markup=header()+`<section class="content"><div><h2>بازجویی در جریان است</h2><p class="intro">${d.title} · پرونده ${d.num}</p></div><div class="timer-shell"><div id="ring" class="timer-ring"><div class="timer-inner"><div id="clock" class="timer-text">۰۰:۰۰</div><div class="timer-caption">زمان باقی‌مانده</div></div></div><div id="timerStatus" class="timer-status">جاسوس را پیدا کنید</div></div><div class="actions">${secondary('finish','پایان بازجویی')}<p class="footnote">اگر جاسوس حدس نهایی صحیح را اعلام کرد، بازجویی را پایان دهید.</p></div></section>`; break;
    case 'round-over':
      markup=header()+`<section class="content"><div class="center"><h2>بازجویی تمام شد</h2><p>حالا حضوری رأی بدهید، یا اگر جاسوس حدس صحیح زده است، نتیجه را اعلام کنید.</p></div><div class="actions">${primary('result','افشای حقیقت')}</div></section>`; break;
    case 'result':
      markup=header('archive')+`<section class="content"><div><h2>پرونده بسته شد</h2><p class="intro">${d.title}</p></div><div class="paper"><div class="paper-title"><h3>کلمه محرمانه</h3><span class="stamp">افشا شد</span></div><div class="result-word">${state.word}</div><div class="result-spies">جاسوس‌ها در ترتیب دریافت نقش: <strong>${state.spySlots.slice().sort((a,b)=>a-b).map(n=>fa(n+1)).join('، ')}</strong></div></div><div class="actions">${primary('rematch','بازی دوباره')}${secondary('history','پشت پرونده')}</div></section>`; break;
    case 'history':
      markup=header(state.word?'result':'case')+`<section class="content"><h2>پشت پرونده</h2><div class="cover-detail"></div><div class="paper"><h3>${d.title}</h3><p>${d.end}</p><p class="small">روایت تاریخی است. تصویرها و نقش‌های بازی بازسازی هنری‌اند.</p><a class="source-link" target="_blank" rel="noopener noreferrer" href="${d.url}">${d.source}</a></div><div class="actions">${primary('archive','بازگشت به آرشیو')}</div></section>`; break;
  }
  app.innerHTML=markup;
  typeDocument();
  if(state.screen==='discussion') updateTimer();
}
function makeRound() {
  stopTimer();
  const options=dossiers[selected].words.filter(w=>w!==state.lastWord);
  state.word=options[randomIndex(options.length)];
  state.lastWord=state.word;
  state.spySlots=shuffle(Array.from({length:state.players},(_,i)=>i)).slice(0,state.spies);
  state.index=0;
  for(const key of seenText)if(key.startsWith('player-'))seenText.delete(key);
  go('handoff');
}
function initAudio() {
  try {
    const AC=window.AudioContext||window.webkitAudioContext;
    if(AC&&!audioContext) audioContext=new AC();
    if(audioContext?.state==='suspended') audioContext.resume().catch(()=>{});
  } catch(_) {}
}
function tick(second) {
  if(!audioContext||audioContext.state!=='running') return;
  try {
    const t=audioContext.currentTime, osc=audioContext.createOscillator(), gain=audioContext.createGain();
    osc.type='triangle'; osc.frequency.setValueAtTime(second%2?680:510,t); osc.frequency.exponentialRampToValueAtTime(230,t+0.055);
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.13,t+.007);gain.gain.exponentialRampToValueAtTime(.001,t+.085);
    osc.connect(gain);gain.connect(audioContext.destination);osc.start(t);osc.stop(t+.09);
  } catch(_) {}
}
function stopTimer(){if(timerHandle!==null){clearInterval(timerHandle);timerHandle=null;}}
function startTimer(){
  initAudio();state.total=state.minutes*60;state.deadline=Date.now()+state.total*1000;state.lastTick=null;
  go('discussion');timerHandle=setInterval(updateTimer,100);
}
function updateTimer(){
  if(state.screen!=='discussion') return;
  const remaining=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
  const clock=document.querySelector('#clock'), ring=document.querySelector('#ring'), status=document.querySelector('#timerStatus');
  if(!clock) return;
  const f=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  clock.textContent=f(Math.floor(remaining/60))+':'+f(remaining%60);
  ring.style.setProperty('--progress',(remaining/state.total*100)+'%');
  ring.classList.toggle('warning',remaining<=20);
  status.textContent=remaining<=20?'زمان رو به پایان است':'جاسوس را پیدا کنید';
  if(remaining<=20&&remaining>0&&state.lastTick!==remaining){state.lastTick=remaining;tick(remaining);}
  if(remaining===0){stopTimer();go('round-over');}
}
function confirmAction(message,action,label){
  const div=document.createElement('div');div.className='dialog-backdrop';div.id='confirm';div.innerHTML=`<div class="dialog" role="dialog" aria-modal="true"><h2>مطمئنی؟</h2><p>${message}</p><button class="primary" data-action="${action}">${label}</button><button class="secondary" data-action="close-dialog">ادامه بازی</button></div>`;
  document.body.append(div);div.querySelector('button').focus();
}
function clearRound(){stopTimer();state.word='';state.spySlots=[];state.index=0;}
document.addEventListener('click',e=>{
  if(finishTyping && !e.target.closest('button,a,input,label')){
    finishTyping();
    return;
  }
  const step=e.target.closest('[data-step]');
  if(step){
    const key=step.dataset.step, delta=Number(step.dataset.delta);
    if(key==='players'){state.players=Math.min(20,Math.max(3,state.players+delta));state.spies=Math.min(state.spies,maxSpies());}
    if(key==='spies')state.spies=Math.max(1,Math.min(maxSpies(),state.spies+delta));
    if(key==='minutes')state.minutes=Math.min(15,Math.max(1,state.minutes+delta));
    if(state.spies===1)state.spiesKnow=false;
    render();return;
  }
  const button=e.target.closest('[data-action]');if(!button) return;
  const action=button.dataset.action;
  switch(action){
    case 'archive': clearRound();go('archive');break;
    case 'case': if(button.dataset.index!==undefined) selected=Number(button.dataset.index);clearRound();go('case');break;
    case 'setup': go('setup');break;
    case 'history': go('history');break;
    case 'create': makeRound();break;
    case 'reveal': playPacket();go('reveal');break;
    case 'conceal':
      state.index++;
      go(state.index<state.players?'handoff':state.spies>1&&state.spiesKnow?'recognize':'ready');break;
    case 'ready': go('ready');break;
    case 'start': startTimer();break;
    case 'finish': confirmAction('اگر رای‌گیری یا حدس نهایی انجام شده، بازجویی را پایان بدهید.','end-confirm','پایان بازجویی');break;
    case 'end-confirm': document.querySelector('#confirm')?.remove();stopTimer();go('round-over');break;
    case 'result': go('result');break;
    case 'rematch':makeRound();break;
    case 'cancel':confirmAction('نقش‌های فعلی پاک می‌شوند.','cancel-confirm','لغو دور');break;
    case 'cancel-confirm':document.querySelector('#confirm')?.remove();clearRound();go('setup');break;
    case 'close-dialog':document.querySelector('#confirm')?.remove();break;
  }
});
document.addEventListener('change',e=>{if(e.target.id==='know')state.spiesKnow=e.target.checked;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){finishTyping?.();if(state.screen==='reveal')go('handoff');}});
render();

// The archive renders immediately underneath the skippable launch overlay.
function launchGame(overlay){
  const video=overlay.querySelector('video');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    overlay.remove();
    return;
  }
  app.inert=true;
  const timeout=setTimeout(closeLaunch,4500);
  let frame;
  function closeLaunch(){
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    video.pause();
    overlay.remove();
    app.inert=false;
  }
  function syncTitles(){
    if(!overlay.isConnected)return;
    if(video.currentTime>=2.4)overlay.classList.add('titles');
    else frame=requestAnimationFrame(syncTitles);
  }
  overlay.addEventListener('click',closeLaunch);
  video.addEventListener('ended',closeLaunch);
  video.addEventListener('error',closeLaunch);
  video.muted=true;
  video.play().then(syncTitles,closeLaunch);
}
const launch=document.querySelector('#launch');
if(launch)launchGame(launch);

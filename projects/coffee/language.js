/* Lucian UX/UI Prompt #267 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#267 */
(() => {
  const root=$('.u267'),button=$('.u267-gb'),box=$('.u267-dd');
  box.id='locale-list';
  button.setAttribute('aria-controls',box.id);
  box.innerHTML=['简体中文','English'].map((label,i)=>`<button type="button" role="option" class="u267-op" lang="${i?'en':'zh-CN'}"><span>${label}</span><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('');
  const choices=[...box.children];
  function mark(){
    $('.u267-cd').textContent=t('中','EN');
    button.ariaLabel=t('选择语言，当前为中文','Select language, English selected');
    box.ariaLabel=t('选择语言','Choose language');
    choices.forEach((b,i)=>{
      b.classList.toggle('is-on',i===+en);
      b.setAttribute('aria-selected',i===+en);
    });
  }
  function open(value){
    root.classList.toggle('is-open',value);
    button.setAttribute('aria-expanded',value);
    box.setAttribute('aria-hidden',!value);
    box.inert=!value;
    if(value)choices[+en].focus({preventScroll:true});
  }
  const visible=()=>[...document.querySelectorAll('nav a,.copy .label,#feature h3,#feature p,.actions a,.actions button,[data-en]:not(nav a),.sectionHead,.intro,#locations,#address,#menu .filters')].filter(el=>{
    const r=el.getBoundingClientRect();
    return r.top<innerHeight&&r.bottom>0&&!el.matches('.label span,.sectionHead');
  });
  let busy=false;
  async function pick(next){
    open(false);button.focus({preventScroll:true});
    if(en===next||busy)return;
    busy=true;
    const target=[...document.querySelectorAll('main section,footer')].find(el=>el.getBoundingClientRect().bottom>115);
    const old=target?.getBoundingClientRect().top;
    const swap=visible();
    const widths=swap.map(el=>el.offsetWidth);
    if(!motion.matches)await Promise.all(swap.map((el,i)=>el.animate([{translate:'0 0',opacity:1},{translate:'0 -100%',opacity:0}],{duration:260,delay:45*Math.min(i,5),easing:'ease-in',fill:'forwards'}).finished.catch(()=>{})));
    swap.forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
    en=next;
    try{localStorage.setItem('offset-lang',en?'en':'zh')}catch{}
    toast.replaceChildren();renderPage();mark();
    if(target&&scrollY>100)window.scrollBy({top:target.getBoundingClientRect().top-old,behavior:'instant'});
    if(!motion.matches)visible().forEach((el,i)=>{
      el.animate([{translate:'0 100%',opacity:0},{translate:'0 0',opacity:1}],{duration:380,delay:45*Math.min(i,5),fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1.2)'});
      if(el.matches('nav a,.actions a,.actions button')&&widths[i])el.animate([{width:widths[i]+'px'},{width:el.offsetWidth+'px'}],{duration:350,easing:'cubic-bezier(.3,1.3,.5,1)'});
    });
    busy=false;
  }
  button.onclick=()=>open(!root.classList.contains('is-open'));
  choices.forEach((b,i)=>b.onclick=()=>pick(Boolean(i)));
  root.onkeydown=e=>{
    if(e.key==='Escape'){open(false);button.focus()}
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      if(box.inert)open(true);
      else choices[1-choices.indexOf(document.activeElement)]?.focus();
    }
  };
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))open(false)});
  root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))open(false)});
  mark();open(false);
})();

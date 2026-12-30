const $=s=>document.querySelector(s);
const find=id=>products.find(p=>p.id===id);
const image=p=>'assets/'+p.id+'.webp';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let en=false;
try{en=localStorage.getItem('offset-lang')==='en'}catch{}
const t=(zh,eng)=>en?eng:zh;
const nameOf=p=>t(p.name,p.en);
const notes=p=>t(p.notes,p.description);
const option=v=>en?(labels[v]||v):v;
const hero=$('.hero');
const featured=['salt','orange','matcha'].map(find);
let slide=0,paused=motion.matches,clock,startX,startY,wheel=0,lastWheel=0;
function showSlide(change=0){
  slide=(slide+change+featured.length)%featured.length;
  const p=featured[slide];
  $('#feature').innerHTML=`<h1 lang="en">${p.en.replace(/ (\w+)$/,' <br><em>$1</em>')}</h1>
  <h3>${t(p.name,'House special')}　·　¥${p.price}</h3><p>${notes(p)}</p>
  <div class="actions"><a href="#menu" class="link">${t('浏览菜单','Explore menu')} ↓</a><button data-view="${p.id}">${t('风味与规格','Tasting notes')} ↗</button></div>`;
  hero.dataset.slide=p.id;
  $('#cover').src=image(p);
  $('#cover').alt=nameOf(p);
  $('#pos').textContent='0'+(slide+1);
  $('.track div').style.width=(slide+1)*100/3+'%';
  if(change&&!motion.matches)for(const el of [$('#feature'),$('#cover')])el.animate([{opacity:0,transform:'translateX('+change*26+'px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'});
  resetClock();
}
function resetClock(){
  clearInterval(clock);
  $('#play').textContent=paused?'▶':'Ⅱ';
  $('#play').ariaLabel=paused?t('播放','Play'):t('暂停','Pause');
  if(!paused)clock=setInterval(()=>{
    if(!document.hidden&&!$('dialog').open&&!hero.querySelector('.actions :focus')&&hero.getBoundingClientRect().bottom>100&&!$('.u267.is-open'))showSlide(1);
  },6000);
}
$('#play').onclick=e=>{paused=!paused;resetClock();if(!paused)e.currentTarget.blur()};
motion.onchange=e=>{paused=e.matches;resetClock()};
$('#prev').onclick=()=>showSlide(-1);
$('#next').onclick=()=>showSlide(1);
hero.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY};
hero.ontouchend=e=>{
  const dx=startX-e.changedTouches[0].clientX;
  if(Math.abs(dx)>Math.max(50,Math.abs(startY-e.changedTouches[0].clientY)))showSlide(Math.sign(dx));
};
hero.addEventListener('wheel',e=>{
  if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
  e.preventDefault();
  if(e.timeStamp-lastWheel>220)wheel=0;
  lastWheel=e.timeStamp;
  if(wheel===null)return;
  wheel+=e.deltaX;
  if(Math.abs(wheel)>50){showSlide(Math.sign(wheel));wheel=null}
},{passive:false});

function card(p,grid=false){
  return `<article><button class="product" data-view="${p.id}">
  ${grid?`<span class="thumb"><img loading="lazy" src="${image(p)}" alt=""></span>`:''}
  <strong>${nameOf(p)}${en?'':`<small>${p.en}</small>`}</strong>
  ${grid?`<small>${notes(p)}</small>`:'<i></i>'}
  <b>¥${p.price}${p.g?' / '+p.g+'g':''}</b></button></article>`;
}
const tabs=$('#menu .filters');
let category=-1;
function renderMenu(){
  tabs.innerHTML=['全部',...groups].map((label,i)=>`<button aria-pressed="${category===i-1}">${t(label,i?english[i-1]:'All')}</button>`).join('');
  $('#drinks').innerHTML=groups.map((name,i)=>category<0||category===i?
    `<div><h3>${t(name,'')} <em>${english[i]}</em></h3>${products.filter(p=>p.type===name).map(p=>card(p)).join('')}</div>`:'').join('');
}
tabs.onclick=e=>{
  if(!e.target.matches('button'))return;
  category=[...tabs.children].indexOf(e.target)-1;
  renderMenu();
  tabs.children[category+1].focus({preventScroll:true});
};
let locationIndex=0,zoom=1;
const streets=[['Shanghai','17 Wutong Lane','梧桐里','Wutong Ln','静安公园','Jing’an Park'],['Shenzhen','102, Block 5, Binhai Studios','滨海艺坊','Binhai Studios','海滨公园','Bay Park'],['Guangzhou','26 Rongwan Street','榕湾街','Rongwan St','滨海步道','Seaside Walk']];
function selectStore(index){
  locationIndex=index;
  const s=stores[index],a=streets[index];
  const name=t(s.name,a[0]+' · '+s.en);
  $('#shopPhoto').src='assets/'+s.image+'.webp';
  $('#shopPhoto').alt=name;
  $('#locations').innerHTML=stores.map((store,i)=>`<button aria-pressed="${i===index}">${t(store.city+' · '+store.area,streets[i][0])}</button>`).join('');
  $('#address').innerHTML=`<h3>${name}</h3><p>${t(s.area+'区'+s.address,a[1])}</p><small>${t('营业时间','OPENING HOURS')}</small><p>${t('周一至周五','Mon – Fri')}　${s.weekday}<br>${t('周六、周日','Sat – Sun')}　${s.weekend}</p><a href="mailto:hello@offset.example">hello@offset.example ↗</a>`;
  const angle=[-9,13,-22][index];
  $('#map').innerHTML=`<svg class="plan" viewBox="0 0 700 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><pattern id="blocks" width="142" height="108" patternUnits="userSpaceOnUse"><rect width="142" height="108" fill="#d49a80"/><path d="M0 0H142V108H0Z M85 0V108M85 42H142" fill="none" stroke="#803b38" stroke-width="4"/><path fill="#be806c" d="M9 8h54v21H32v40H9zM92 52h42v47H92z"/></pattern></defs>
  <g transform="rotate(${angle} 350 250)"><rect x="-300" y="-300" width="1300" height="1200" fill="url(#blocks)"/>
  <path d="M-250 40Q50 100 110 365T900 460" stroke="#94b1b7" stroke-width="${index?102:45}" fill="none"/>
  <path d="M-200 265H950M-150 620L610 -110M475 -200V950M-150 98H900" stroke="#692532" stroke-width="11" fill="none"/>
  <rect x="395" y="249" width="158" height="31" rx="7" fill="#561827"/><text x="474" y="271" text-anchor="middle" fill="#fff6dc" font-size="17">${t(a[2],a[3])}</text>
  <circle cx="350" cy="265" r="12" fill="#721828" stroke="#fff6dc" stroke-width="4"/></g>
  <text x="300" y="390" text-anchor="middle" font-size="19" fill="#592536">${t(a[4],a[5])}</text></svg><span class="mark">${brandMark()}</span>`;
  setZoom(1);
}
function setZoom(v){
  zoom=Math.max(.8,Math.min(2,v));
  $('#map').style.scale=zoom;
  [...$('#zoom').children].forEach((b,i)=>{b.ariaLabel=t(['放大','缩小','复位'][i],['Zoom in','Zoom out','Reset'][i]);b.disabled=(i===0&&zoom===2)||(i===1&&zoom===.8)});
}
$('#zoom').onclick=e=>{if(e.target.matches('button'))setZoom([zoom+.25,zoom-.25,1][[...e.currentTarget.children].indexOf(e.target)])};
$('#locations').onclick=e=>{
  if(e.target.matches('button')){
    selectStore([...e.currentTarget.children].indexOf(e.target));
    $('#locations').children[locationIndex].focus({preventScroll:true});
  }
};
function renderPage(){
  document.documentElement.lang=t('zh-CN','en');
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.dataset.zh??=el.textContent;
    el.textContent=t(el.dataset.zh,el.dataset.en);
  });
  $('#prev').ariaLabel=t('上一款','Previous');
  $('#next').ariaLabel=t('下一款','Next');
  $('#cart').ariaLabel=t('购物袋','Bag');
  $('#close').ariaLabel=t('关闭','Close');
  showSlide();renderMenu();selectStore(locationIndex);
  for(const [id,list] of [['#bags',beans],['#goods',goods],['#pastries',bakery]])$(id).innerHTML=list.map(p=>card(p,true)).join('');
}
renderPage();
const dialog=$('dialog'), panel=$('#panel'), toast=$('#toast');
let cart=[], timer;
const defaults=p=>Object.values(p.options).map(values=>values[0]);
const price=(p,options)=>p.price*(options.some(o=>o.endsWith('双袋'))?2:1)+(options.includes(milk[1])?4:0);
const total=()=>cart.reduce((n,item)=>n+item.unit*item.qty,0);
function updateCount(){
  $('#count').textContent=cart.reduce((n,item)=>n+item.qty,0);
}
function add(p,options=defaults(p),qty=1){
  const key=[p.id,...options].join('/');
  const line=cart.find(item=>item.key===key);
  if(line)line.qty+=qty;
  else cart.push({p,key,options,qty,unit:price(p,options)});
  updateCount();
  dialog.close();
  toast.innerHTML=`<button>${nameOf(p)} · ${t('查看购物袋','View bag')} →</button>`;
  clearTimeout(timer);
  timer=setTimeout(()=>toast.replaceChildren(),3200);
}
function openPanel(title,html){
  toast.replaceChildren();
  panel.innerHTML=`<h3 id="title">${title}</h3>`+html;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
function stepper(qty,index=''){
  return `<div class="step"><button data-index="${index}" data-delta="-1" aria-label="${t('减少数量','Decrease')}">−</button>${qty}<button data-index="${index}" data-delta="1" aria-label="${t('增加数量','Increase')}">+</button></div>`;
}
function customize(p){
  const options=defaults(p);
  let qty=1;
  openPanel(nameOf(p),`${p.photo?`<img src="${image(p)}" alt="${nameOf(p)}">`:''}${en?'':'<h2>'+p.en+'</h2>'}<p>${notes(p)}</p>`+
    Object.entries(p.options).map(([label,values],i)=>`<small>${option(label)}</small><div class="filters">${values.map((v,j)=>`<button class="choice" data-group="${i}" aria-pressed="${!j}" data-value="${v}">${option(v)}</button>`).join('')}</div>`).join('')+
    '<div class="row">'+t("数量","Quantity")+'<div id="quantity"></div></div><button class="cta" id="confirm"></button>');
  function sync(){
    $('#quantity').innerHTML=stepper(qty);
    $('#quantity button').disabled=qty===1;
    $('#confirm').textContent=t('加入购物袋　¥','Add to bag　¥')+qty*price(p,options);
  }
  sync();
  panel.onclick=e=>{
    const b=e.target;
    if(b.matches('.choice')){
      b.parentNode.querySelector('[aria-pressed=true]').setAttribute('aria-pressed',false);
      b.setAttribute('aria-pressed',true);
      options[b.dataset.group]=b.dataset.value;
    }else if(b.dataset.delta)qty=Math.max(1,qty+Number(b.dataset.delta));
    else if(b.id==='confirm')return add(p,options,qty);
    else return;
    sync();
  };
}
function viewCart(){
  panel.onclick=null;
  if(!cart.length){
    openPanel(t('购物袋','Bag'),`<p>${t('购物袋还是空的。','Your bag is empty.')}</p><a class="dark" href="#menu">${t('浏览菜单','Explore menu')}</a>`);
    $('#panel a').onclick=()=>dialog.close();
    return;
  }
  openPanel(t('购物袋','Bag'),cart.map(({p,qty,unit,options},i)=>`<div class="line">${p.photo?`<img src="${image(p)}" alt="">`:''}<div><b>${nameOf(p)}</b><p>${options.map(option).join(' · ')||notes(p)}</p>${stepper(qty,i)}</div><b>¥${qty*unit}</b></div>`).join('')+
    `<div class="row"><b>${t('合计','Total')}</b><h3 style="margin:0">¥${total()}</h3></div><button class="dark" id="browse">${t('继续浏览','Keep exploring')} →</button>`);
  $('#browse').onclick=()=>dialog.close();
  panel.onclick=e=>{
    const {delta,index}=e.target.dataset;
    if(delta){
      const top=dialog.scrollTop;
      cart[index].qty+=Number(delta);
      cart=cart.filter(item=>item.qty>0);
      updateCount();
      viewCart();
      dialog.scrollTop=top;
    }
  };
}
$('#cart').onclick=toast.onclick=viewCart;
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.clientX<dialog.getBoundingClientRect().left && e.target===dialog)dialog.close()};
document.querySelector('main').onclick=e=>{
  const button=e.target.closest('button');
  if(button?.dataset.view)customize(find(button.dataset.view));
  if(button?.dataset.add)add(find(button.dataset.add));
};

// The hero and paper move with native scroll. No wheel or touch scrolling is intercepted.
$('.ribbon div').innerHTML='<span>freshly roasted　✦　daily brew　✦　coffee & bakery　✦　</span>'.repeat(6);

const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add('entered');
    observer.unobserve(entry.target);
  }
},{threshold:.06});
document.querySelectorAll('.paper,.grid,.story>div,.contacts').forEach(el=>{
  el.classList.add('reveal');
  observer.observe(el);
});
let queued=false;
function paint(){
  queued=false;
  if(motion.matches)return;
  const progress=Math.min(1,scrollY/hero.offsetHeight);
  hero.style.setProperty('--roll',progress*38+'deg');
  hero.style.setProperty('--rise',progress*52+'px');
  $('.ribbon div').style.translate=(-scrollY*.22%$('.ribbon span').offsetWidth)+'px 0';
  const r=$('#roast').getBoundingClientRect();
  if(r.top<innerHeight && r.bottom>0)$('#roast').style.setProperty('--shift',(r.top/(innerHeight+r.height)*12-3)+'%');
}
function schedule(){
  if(!queued){queued=true;requestAnimationFrame(paint)}
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
paint();
$('.photo').onpointermove=e=>{
  if(e.pointerType!=='mouse'||motion.matches)return;
  const r=e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*16+'deg');
};
$('.photo').onpointerleave=e=>e.currentTarget.style.setProperty('--tilt','0deg');

let lastPick;
$('.roll').onclick=()=>{
  const choices=[...document.querySelectorAll('#drinks [data-view]')].map(b=>b.dataset.view).filter(id=>id!==lastPick);
  lastPick=choices[Math.floor(Math.random()*choices.length)];
  customize(find(lastPick));
};

// Use the supplied lettering at its original aspect ratio throughout the page.
function brandMark(){
  return '<svg class="lettering" viewBox="96 320 832 384" role="img" aria-label="offset"><image width="1024" height="1024" href="assets/lettering.png" filter="url(#ink)"/></svg>';
}
document.querySelectorAll('.mark').forEach(el=>el.innerHTML=brandMark());

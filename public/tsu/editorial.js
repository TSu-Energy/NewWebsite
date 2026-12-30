(() => {
  const zh = document.documentElement.lang === 'zh';
  const t = (en,cn) => zh?cn:en;
  const ui = document.createElement('dialog');
  ui.className = 'ed-view';
  ui.setAttribute('aria-label',t('Article images','文章配图'));
  ui.innerHTML = `<div class="ed-toolbar">
    <span role="status"></span>
    <a class="ed-read">${t('Read article','阅读全文')} ↗</a>
    <a class="ed-full" target="_blank" rel="noopener">${t('Full size','查看大图')} ↗</a>
    <button class="ed-close" aria-label="${t('Close','关闭')}">×</button></div>
    <div class="ed-screen"><img alt=""></div>
    <div class="ed-toolbar ed-caption">
    <button class="ed-prev" aria-label="${t('Previous','上一张')}">←</button>
    <p lang="zh" aria-live="polite"></p>
    <button class="ed-next" aria-label="${t('Next','下一张')}">→</button></div>`;
  const get = selector=>ui.querySelector(selector);
  let group=[], pos=0, touch;
  function show(step){
    pos=(pos+step+group.length)%group.length;
    const [url,caption]=group[pos];
    get('img').alt=caption;
    get('img').src=url;
    get('.ed-full').href=url;
    get('span').textContent=(pos+1)+' / '+group.length;
    get('p').textContent=caption;
    get('.ed-next').disabled=get('.ed-prev').disabled=group.length<2;
  }
  function open(list,index=0,link=''){
    if(!list.length)return;
    group=list;
    pos=index;
    get('.ed-read').hidden=!link;
    if(link)get('.ed-read').href=link;
    show(0);
    ui.showModal();
    get('.ed-close').focus();
  }
  document.body.append(ui);
  get('.ed-close').onclick=()=>ui.close();
  get('.ed-prev').onclick=()=>show(-1);
  get('.ed-next').onclick=()=>show(1);
  ui.onkeydown=e=>{
    if(e.key==='ArrowRight')show(1);
    if(e.key==='ArrowLeft')show(-1);
  };
  ui.addEventListener('click',e=>{if(e.target===ui)ui.close()});
  ui.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  ui.addEventListener('touchend',e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>Math.max(45,2*Math.abs(dy)))show(dx<0?1:-1);
    touch=null;
  },{passive:true});
  for(const button of document.querySelectorAll('[data-gallery]')){
    button.onclick=()=>open(JSON.parse(button.dataset.gallery),Number(button.dataset.index||0),button.dataset.link);
  }
  const tour=document.querySelector('[data-tour]');
  if(!tour)return;
  const imgs=[...document.querySelectorAll('.ts-prose img')].filter(el=>!el.hidden&&!/公众号|gongzhonghao|wechat\.png/i.test(el.alt+' '+el.src));
  const pictures=()=>imgs.map(el=>[el.currentSrc||el.src,el.alt]);
  imgs.forEach((img,i)=>{
    if(img.closest('a'))return;
    img.setAttribute('role','button');
    img.setAttribute('tabindex','0');
    img.setAttribute('aria-label',t('Enlarge','查看大图')+' · '+(img.alt||i+1));
    img.onclick=()=>open(pictures(),i);
    img.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}
    };
  });
  const headings=[...document.querySelectorAll('.ts-prose h2,.ts-prose h3')];
  if(headings.length){
    const select=document.createElement('select');
    select.setAttribute('aria-label',t('Contents','文章目录'));
    select.add(new Option(t('Contents','文章目录'),''));
    headings.forEach((h,i)=>{
      if(!h.id)h.id='part-'+(i+1);
      const text=h.textContent.trim();
      if(text)select.add(new Option(text,h.id));
    });
    select.onchange=()=>{
      if(!select.value)return;
      const h=document.getElementById(select.value);
      h?.scrollIntoView({block:'start'});
      history.replaceState(null,'','#'+encodeURIComponent(select.value));
      select.selectedIndex=0;
    };
    tour.append(select);
  }
  if(imgs.length){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=zh?'浏览配图 · '+imgs.length:'Images · '+imgs.length;
    button.onclick=()=>open(pictures());
    tour.append(button);
  }
  tour.hidden=!tour.childElementCount;
})();

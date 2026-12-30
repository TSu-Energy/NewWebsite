// Static rendering for both locales. Never insert unescaped article metadata.
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7-7-7 7 7 7',
  up:'M6 18 18 6M6 6h12v12', down:'M12 3v18m-7-7 7 7 7-7',
  menu:'M3 7h18M3 17h18', chevron:'M6 9l6 6 6-6',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-5.8 5-5.8 15 0 20 5.8-5 5.8-15 0-20Z',
  search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  plus:'M4 12h16M12 4v16', cross:'M5 5l14 14m0-14L5 19',
  battery:'M3 7h16v10H3zM22 10v4M12 9l-3 3h4l-3 3',
  lab:'M9 3h6m-5 0v7L4 20v1h16v-1l-6-10V3M8 14h8',
  industry:'M3 21V10l6 4v-4l6 4 1-11h3l2 18ZM7 17h1m3 0h1m3 0h1',
  ship:'M3 20q2 2 4 0t4 0 4 0 5 0M6 17l-3-6 9-3 9 3-3 6M7 9V5h10v4m-5-4V2m0 7v8',
};
const icon = (name='arrow',size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const contact = 'haotian-ma@outlook.com';
const original = 'https://mp.weixin.qq.com/s/RpxanxLqHMcYLVCOL8lZaA';
const roundtable = 'https://mp.weixin.qq.com/s/THn00jQ6c_Dxu2yWS29EGA';
const label = zh => (a,b) => zh ? b : a;
const solutions = [
  ['batteries','Battery modelling','电池与建模','battery','Compare cell performance and operating limits under different loads.','比较不同负载下的电芯性能与运行边界。'],
  ['industries','Industrial parks','产业园区','industry','Map energy use across facilities and plan where storage fits.','梳理园区用能特征，评估储能配置方案。'],
  ['labs','Labs & certification','实验室与认证','lab','Connect test data with technical reports and certification records.','从试验数据到技术报告，管理检测与认证记录。'],
  ['trade','Global trade','全球贸易','ship','Track product emissions and prepare cross-border carbon reports.','核算产品碳排放，准备跨境贸易碳申报资料。'],
];
const products = [
  ['ts-cloud','TSu Cloud','天苏云'],['ts-pass','TSu-Pass','绿境通'],['ai-tool','AI report assistant','AI 报告助笔工具'],
];
const brand=(lang)=>`<a class="ts-brand" href="/${lang}/"><img width="38" height="38" src="/tsu/mark.svg" alt="">TSu Energy</a>`;
export function header(lang,pathname) {
  const zh=lang==='zh', t=label(zh), root='/'+lang+'/';
  const swap=pathname.replace(/^\/(en|zh)(\/|$)/,zh?'/en/':'/zh/');
  const active=pathname.replace(/\/$/,'');
  const menu=(title,segment,list)=>`<details class="ts-group">
    <summary>${title} ${icon('chevron',14)}</summary>
    <div>${list.map(([slug,en,cn])=>`<a href="${root}${segment}/${slug}/">${t(en,cn)}${icon('up',16)}</a>`).join('')}</div>
  </details>`;
  const nav=(href,title)=>`<a href="${href}"${active===href.slice(0,-1)?' aria-current="page"':''}>${title}</a>`;
  return `<a class="ts-skip" href="#main">${t('Skip to content','跳到正文')}</a>
  <header class="ts-header" id="top">
    <div class="ts-wrap ts-bar">
      ${brand(lang)}
      <nav class="ts-nav" id="ts-nav" aria-label="${t('Main navigation','主导航')}">
        ${nav(root,t('Home','首页'))}
        ${menu(t('Solutions','解决方案'),'solutions',solutions)}
        ${menu(t('Products','产品'),'products',products)}
        ${nav(root+'insights/',t('Insights','天苏专栏'))}
        ${nav(root+'about/',t('About','关于我们'))}
      <a class="ts-mobile-contact" href="/${lang}/contact/">${t("Contact us","联系我们")}</a></nav>
      <div class="ts-tools">
        <a class="ts-lang" href="${esc(swap)}" hreflang="${t('zh','en')}" aria-label="${t('切换到中文','Switch to English')}">${icon('globe',18)} ${t('中文','EN')}</a>
        <a class="ts-btn ts-contact" href="${root}contact/">${t('Contact us','联系我们')} ${icon('up',17)}</a>
        <button type="button" class="ts-burger" aria-controls="ts-nav" aria-label="${t('Navigation menu','导航菜单')}" aria-expanded="false">${icon('menu',24)}${icon('cross',24)}</button>
      </div>
    </div>
  </header>`;
}
export function footer(lang) {
  const t=label(lang==='zh'), root='/'+lang+'/';
  return `<footer class="ts-footer"><div class="ts-wrap">
    <div class="ts-foot-top"><div>${brand(lang)}<a class="ts-email" href="mailto:${contact}">${contact} ${icon('up',16)}</a></div>
    <div><b>${t('Solutions','解决方案')}</b>${solutions.map(([slug,en,cn])=>`<a href="${root}solutions/${slug}/">${t(en,cn)}</a>`).join('')}</div>
    <div><b>${t('Products','产品')}</b>${products.map(([slug,en,cn])=>`<a href="${root}products/${slug}/">${t(en,cn)}</a>`).join('')}<a href="${root}sales/">${t('Sales','天苏商城')}</a></div>
    <div><b>${t('Explore','探索天苏')}</b><a href="${root}insights/">${t('All insights','专栏文章')}</a><a href="${root}homes/talk/">${t('Roundtables','天苏纵论')}</a><a href="${root}about/">${t('About TSu','关于我们')}</a><a href="${root}contact/">${t('Contact','联系我们')}</a></div></div>
    <div class="ts-foot-end"><span>© ${new Date().getUTCFullYear()} TSu Energy</span><a href="${root}privacy/">${t('Privacy','隐私政策')}</a><a href="${root}terms/">${t('Terms','服务条款')}</a><a href="https://github.com/TSu-Energy">GitHub ${icon('up',15)}</a></div>
  </div></footer>`;
}
const english={
 '十条-1.md':'Airbus puts its ZEROe hydrogen fuel cell to the test',
 '十条-2.md':'How AI is changing power grid operations',
 '十条-3.md':'Powering China’s Qinling Station in Antarctica',
 '十条-16.md':'China steps up planning for advanced energy storage',
 '十条-17.md':'Amazon brings AI to a solar and storage project',
 '十条-18.md':'Energy storage picked up pace in May',
 '十条-23.md':'Could electricity reach 35% of China’s energy use?',
 '十条-24.md':'New research on sustained high-rate fuel cell operation',
 '十条-29.md':'What drove the jump in PJM capacity prices?',
 '十条-30.md':'A US hydrogen storage project reaches 293 MWh',
 '十条-30 copy 2.md':'China’s clean energy industry over 75 years',
 '十条-32.md':'Silicon-based fuel cells attract $7 million in funding',
 '十条-34.md':'US battery manufacturing gets a $3 billion funding boost',
 '辑录-4.md':'Using machine learning to design better PEM electrolysers',
 '辑录-超声喷涂.md':'Industrial applications of ultrasonic spray coating',
 '辑录-电解槽.md':'Modelling the cost of hydrogen from electrolysis',
};
const date=(d,lang)=>new Intl.DateTimeFormat(lang==='zh'?'zh-CN':'en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(d));
const cat=(p,lang)=>lang==='zh'?p.category?.title:({'天苏十条':'TSu Weekly','天苏辑录':'Research','天苏纵论':'Roundtable'})[p.category?.title]||p.category?.title;
const clean=p=>p.title.replace(/^天苏(辑录|十条|纵论)\s*[|｜]\s*/,'');
const title=(p,lang)=>lang==='zh'?clean(p):english[p.id]||clean(p);
function postLink(p,lang){return '/'+lang+'/'+p.permalink.replace(/^\/|\/$/g,'')+'/'}
function meta(p,lang){return `<span class="ts-meta"><strong>${esc(cat(p,lang))}</strong><time datetime="${new Date(p.publishDate).toISOString().slice(0,10)}">${date(p.publishDate,lang)}</time></span>`}
function card(p,lang){
  return `<a class="ts-card" href="${esc(postLink(p,lang))}"><div class="ts-photo"><img loading="lazy" decoding="async" src="${esc(p.cover)}" alt=""></div>${meta(p,lang)}<div class="ts-card-title"><h3>${esc(title(p,lang))}</h3>${icon('up',22)}</div></a>`;
}
export function home(lang,posts){
  const zh=lang==='zh',t=label(zh),root='/'+lang+'/';
  const slides=[
    ['/tsu/ridge.jpg',t('Energy intelligence','从电芯到电网，'),t('from cell to grid.','读懂能源系统'),t('We model batteries, forecast power demand and help industrial teams plan energy storage.','天苏能源聚焦电池建模、电力需求预测与工业储能规划。'),t('Explore solutions','探索解决方案'),'#solutions'],
    [posts.find(p=>p.id==='十条-34.md')?.cover||'/tsu/ridge.jpg',t('Battery models for','模拟电池在'),t('real operating conditions.','真实工况下的表现'),t('Explore how cell materials and operating limits shape the performance of a storage system.','研究电芯材料与运行边界如何影响储能系统的性能。'),t('Battery modelling','了解电池建模'),root+'solutions/batteries/'],
    ['/images/resource/switch-trade-background.jpg',t('Carbon reporting','跨境贸易，'),t('across borders.','算清产品碳排放'),t('Trace emissions through the supply chain and prepare the data needed for carbon declarations.','追溯供应链排放来源，整理跨境贸易所需的碳申报数据。'),t('Explore TSu-Pass','了解绿境通'),root+'products/ts-pass/']
  ];
  const picks=['十条-34.md','十条-3.md','十条-30.md'].map(id=>posts.find(p=>p.id===id)).filter(Boolean);
  return `<section class="ts-hero" aria-roledescription="${t('carousel','轮播')}" aria-label="${t('Areas of work','业务方向')}">
    <div class="ts-panels" aria-live="polite">
    ${slides.map(([img,line1,line2,desc,action,path],i)=>`<div class="ts-panel" data-index="${i}" ${i?'hidden':''}>
      <img class="ts-bg" alt="" ${i?'loading="lazy"':'fetchpriority="high"'} src="${esc(img)}">
      <div class="ts-wrap ts-copy">
        <div class="ts-kicker">${t('Energy research & engineering','能源研究与工程应用')}</div>
        <h1>${line1}<br>${line2}</h1>
        <p>${desc}</p>
        <div class="ts-row"><a class="ts-btn ts-light" href="${path}">${action} ${icon()}</a>
        <a class="ts-btn ts-outline" href="${root}insights/">${t('Read insights','阅读天苏专栏')} ${icon('up',18)}</a></div>
      </div></div>`).join('')}
    </div>
    <div class="ts-wrap ts-controls"><div class="ts-steps">
      <button aria-label="${t('Previous slide','上一张')}" data-step="-1">${icon('back')}</button><button aria-label="${t('Next slide','下一张')}" data-step="1">${icon()}</button>
      <span class="ts-count">01</span><span class="ts-track"><span></span></span><span class="ts-total">03</span>
      </div><a href="#insights" class="ts-scroll">${t('Scroll to explore','向下探索')} ${icon('down',18)}</a></div>
  </section>
  <section class="ts-wrap ts-feature" id="insights"><div class="ts-heading"><h2>${t('Featured insights','精选文章')}</h2><a href="${root}insights/">${t('All insights','全部文章')} ${icon()}</a></div>
  <div class="ts-cards">${picks.map(p=>card(p,lang)).join('')}</div></section>
  <section class="ts-solutions" id="solutions"><div class="ts-wrap ts-split"><div><div class="ts-kicker">${t('Our work','业务方向')}</div><h2>${t('Solutions','解决方案')}</h2></div>
  <div class="ts-rows">${solutions.map(([slug,en,cn,svg,desc,ds])=>`<a href="${root}solutions/${slug}/">${icon(svg,30)}<div><h3>${t(en,cn)}</h3><p>${t(desc,ds)}</p></div>${icon('up',24)}</a>`).join('')}</div></div></section>
  ${callout(lang)}`;
}
function callout(lang){return `<section class="ts-wrap ts-call"><h2>${lang==='zh'?'有项目想一起研究？':'Discuss a project'}</h2><a href="/${lang}/contact/" class="ts-btn">${lang==='zh'?'联系我们':'Contact us'} ${icon('up')}</a></section>`}
export function insights(lang,posts){
  const t=label(lang==='zh');
  const filters=[['all',t('All','全部')],['天苏十条',t('TSu Weekly','天苏十条')],['天苏辑录',t('Research','天苏辑录')],['天苏纵论',t('Roundtables','天苏纵论')],['WeChat',t('WeChat links','微信原文')]];
  function item(p){
    const issue = p.id === '十条-30 copy 2.md' ? '十条-35' : p.id.replace(/\.md$/, '');
    const search=[p.title,p.excerpt,title(p,'en'),p.category?.title,issue,...(p.tags||[]).map(x=>x.title)].join(' ');
    return `<li data-issue="${esc(issue.match(/^十条-(\d+)$/)?.[1])}" data-group="${esc(p.category?.title)}" data-words="${esc(search)}"><a class="ts-result" href="${esc(postLink(p,lang))}"><img width="190" height="108" loading="lazy" src="${esc(p.cover)}" alt=""><div>${meta(p,lang)}<h2>${esc(title(p,lang))}</h2>${lang==='en'?`<small lang="zh">${esc(clean(p))}</small>`:''}</div>${icon('up',24)}</a></li>`;
  }
  return `<section class="ts-wrap ts-archive" data-archive>
  <div class="ts-kicker">${t('TSu Energy','天苏能源')}</div>
  <h1>${t('Insights','天苏专栏')}</h1>
  <p>${t('Weekly briefings, research and conversations from TSu. Articles are in Chinese.','查阅《天苏十条》往期周报、《天苏辑录》专题研究与《天苏纵论》访谈。')}</p>
  <div class="ts-filter"><div class="ts-tabs">${filters.map(([id,text],i)=>`<button data-filter="${id}" aria-pressed="${!i}">${text}</button>`).join('')}</div>
  <label class="ts-find">${icon('search')}<input type="search" aria-label="${t('Search articles','搜索文章')}" placeholder="${t('Search articles','搜索标题、主题、期号')}"></label></div>
  <div class="ts-report" role="status" aria-live="polite"></div>
  <ul class="ts-list">
  <li data-group="WeChat" data-words="天苏 公众号 微信原文 WeChat TianSu"><a class="ts-result ts-wx" href="${original}" target="_blank" rel="noopener noreferrer"><div class="ts-tag">WeChat</div><div><h2>${t('Read the original post on WeChat','前往微信阅读天苏公众号原文')}</h2><small>${t('External article · Chinese','外部链接 · 微信公众平台')}</small></div>${icon('up',24)}</a></li>
  ${posts.map(p=>item(p)).join('')}
  <li data-group="天苏纵论" data-words="天苏纵论 十校十杰 能源未来 圆桌 访谈 2024 Roundtable universities energy research"><a class="ts-result ts-wx" href="/${lang}/homes/talk/"><div class="ts-tag">${t('Roundtable','天苏纵论')}</div><div><h2>${t('Researchers from ten universities on the future of energy','十校十杰 · 能源未来圆桌访谈')}</h2><small>${t('Event held 28 July 2024 · Selected excerpts','2024 年 7 月 28 日活动 · 访谈摘录')}</small></div>${icon('up',24)}</a></li>
  </ul><div class="ts-empty" hidden><p>${t('No matching articles.','没有匹配的文章。')}</p><button class="ts-btn" data-reset>${t('Clear search and filters','清空搜索与筛选')}</button></div>
  <div class="ts-follow"><div><h2>${t('TSu on WeChat','关注天苏公众号')}</h2><p>${t('Scan the code in WeChat to browse the account history.','使用微信扫一扫，进入公众号查看历史消息。')}</p><a href="${roundtable}" target="_blank" rel="noopener noreferrer">${t('Roundtable on WeChat','微信阅读圆桌访谈原文')} ${icon('up',17)}</a></div><img loading="lazy" width="180" src="/tsu/wechat.png" alt="${t('TSu Energy WeChat QR code','天苏能源公众号二维码')}"></div>
  </section>`;
}
export function contactPage(lang){
  const t=label(lang==='zh');
  return `<section class="ts-wrap ts-reach"><div><div class="ts-kicker">${t('Contact TSu Energy','联系天苏能源')}</div>
  <h1>${t('Get in touch','联系我们')}</h1><p>${t('For research collaborations or project enquiries, email us a short description of the problem you are working on.','如需开展研究合作或讨论项目，欢迎来信简述希望解决的问题。')}</p>
  <a class="ts-direct" href="mailto:${contact}">${contact} ${icon('up',28)}</a>
  <a href="/${lang}/sales/">${t('Sales','天苏商城')} ${icon('up',18)}</a></div>
  <figure><img width="240" src="/tsu/wechat.png" alt="${t('Official WeChat QR code','天苏能源公众号二维码')}"><figcaption>${t('Follow TSu on WeChat','微信扫码关注天苏')}</figcaption></figure></section>`;
}
export function articleIntro(p,lang) {
  return `<div class="ts-article-top"><a href="/${lang}/insights/">${icon('back',17)} ${lang==='zh'?'全部文章':'All insights'}</a>${meta(p,lang)}<h1 lang="zh">${esc(clean(p))}</h1>${lang==='en'?`<p>${esc(title(p,lang))} · In Chinese</p>`:''}${p.author?`<p>${esc(p.author)}</p>`:''}</div>`;
}
export function articleEnd(lang){
  return `<div class="ts-article-end"><a href="/${lang}/insights/">${icon('back',18)} ${lang==='zh'?'返回天苏专栏':'Back to insights'}</a><a href="#top">${lang==='zh'?'返回顶部':'Back to top'} ↑</a></div>`;
}


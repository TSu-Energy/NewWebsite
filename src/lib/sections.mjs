import {card,callout,icon,esc} from './tsu.mjs';
import {team,talks} from './people.mjs';
import {topics} from './topics.mjs';
const solutions=['batteries','industries','labs','trade'];
const products=['ts-cloud','ts-pass','ai-tool'];
const pairs={batteries:'ts-cloud',industries:'ts-cloud',labs:'ai-tool',trade:'ts-pass','ts-cloud':'industries','ts-pass':'trade','ai-tool':'labs'};
const reading={batteries:[34,32,24],industries:[17,3,29],labs:['辑录-4','辑录-超声喷涂',24],trade:[23,16,34],'ts-cloud':[2,18,29],'ts-pass':[23,34,16],'ai-tool':['辑录-4','辑录-电解槽',2]};
const info={
  services:[['Services','服务总览'],['Select your area of work to see what data to prepare and which questions a project can address.','从具体业务出发，了解可研究的问题和需要准备的数据。']],
  solutions:[['Solutions','解决方案'],['Explore projects by application, from measuring individual cells to analysing energy use across a whole industrial park.','从单体电芯到工业园区，按应用场景探索天苏的研究与工程服务。']],
  products:[['Products','产品'],['Explore tools for energy accounting, cross-border reporting and laboratory records.','面向企业用能核算、跨境贸易和实验室报告的三款工具。']],
  about:[['About TSu Energy','关于天苏能源'],['Our work connects electrochemical experiments, mathematical models and the decisions behind energy projects.','天苏能源研究电池、电解槽和电力系统。我们用实验数据检验模型，为储能选型、园区用能和减排方案提供依据。']],
  talk:[['Ten perspectives on energy','十校十杰 · 能源未来'],['On 28 July 2024, researchers from ten universities met to discuss energy and climate. Read selected excerpts in the original Chinese.','2024 年 7 月 28 日，来自十所高校的研究者围绕储能、氢能与气候变化展开对话。以下为十位嘉宾的访谈摘录。']],
  sales:[['Battery modelling services','电池系统建模服务'],['Describe the cell, the operating scenario and the decision you need the model to support.','从电芯特性到电池包运行工况，明确模型要解决的问题、所需数据和交付形式。']],
  pricing:[['Request a quote','项目询价'],['The number of scenarios, available measurements and expected outputs determine the scope of a project.','为便于评估项目工作量，请在询价时说明研究对象、已有数据、工况数量和预期交付物。']],
  blog:[['Publications','文章索引'],['Browse articles in Chinese or visit the full archive to search by topic, issue or image caption.','按时间浏览文章，或前往图文库按主题、期号和图片说明检索。']],
  privacy:[['Privacy information','隐私说明'],['How this site handles article searches, email links and third-party pages.','了解文章检索、邮件联系和外部页面的工作方式。']],
  terms:[['Using this website','网站使用说明'],['How to read archived material and send corrections.','查阅历史文章、核对资料与提交更正。']],
  '404':[['Page not found','页面未找到'],['Try the article archive or return to the homepage.','链接可能已经变更，请尝试搜索图文库或返回首页。']]
};
function sectionView(lang,key,posts,pictures,context={}){
  const zh=lang==='zh', root='/'+lang+'/', t=(en,cn)=>zh?cn:en, tr=pair=>esc(pair[zh?1:0]);
  const topic=topics[key], source=info[key], page=context.page;
  const name=context.category?.title||context.tag?.title;
  const heading=name?esc(name):tr(topic?.title||source[0]), desc=tr(topic?.lead||source[1]);
  const article=id=>posts.find(p=>p.id===(typeof id==='number'?'十条-'+id:id)+'.md');
  const photo=id=>article(id)?.cover||'/tsu/ridge.jpg';
  const shots={batteries:photo(34),industries:'/images/resource/switch-zone-background.jpg',labs:'/images/resource/switch-labs-background.png',trade:'/images/resource/switch-trade-background.jpg','ts-cloud':photo(17),'ts-pass':'/images/resource/switch-logistics-background.jpg','ai-tool':photo(30),sales:photo(34),pricing:photo(30),talk:pictures.talk,about:'/tsu/ridge.jpg'};
  const link=(href,text,button=false)=>`<a class="${button?'ts-btn':'sc-link'}" href="${esc(href)}">${text}${icon('arrow',18)}</a>`;
  const wx=link(root+'wechat/',t('All articles & photos','全部图文'));
  const route=slug=>root+(solutions.includes(slug)?'solutions/':'products/')+slug+'/';
  const label=topic?(solutions.includes(key)?['Solutions','解决方案']:['Products','产品']):key==='talk'?['TSu Roundtable','天苏纵论']:key==='404'?['404','404']:['TSu Energy','天苏能源'];
  const action=key==='talk'?link('#speakers',t('Explore the interviews','阅读访谈'),true):
    key==='about'?link('#team',t('Meet the team','团队成员'),true):
    key==='pricing'||key==='sales'?link('mailto:haotian-ma@outlook.com?subject='+encodeURIComponent(t('TSu Energy project enquiry','天苏能源项目询价')),t('Email an enquiry','邮件询价'),true):
    link(root+'contact/',t('Discuss a project','联系我们'),true);
  const related=key==='talk'?`<a class="sc-link" href="https://mp.weixin.qq.com/s/THn00jQ6c_Dxu2yWS29EGA" target="_blank" rel="noopener noreferrer">${t('WeChat post','微信原文')}${icon('up',17)}</a>`:
    key==='about'?link(root+'homes/talk/',t('Roundtable','天苏纵论')):topic?link('#work',t('How it works','了解流程')):link(root+'services/',t('View services','服务总览'));
  const hero=shots[key]?`<section class="sc-hero"><div class="ts-wrap sc-split"><div class="sc-copy"><div class="ts-kicker">${tr(label)}</div>
  <h1>${heading}</h1><p>${desc}</p><div class="ts-row">${action}${related}</div></div>
  <figure><img fetchpriority="high" src="${esc(shots[key])}" alt=""></figure></div></section>`:
  `<div class="ts-wrap sc-head"><div class="ts-kicker">${tr(label)}</div><h1>${heading}</h1><p>${desc}</p></div>`;
  const listing=(items,caption)=>`<section class="ts-wrap sc-section"><div class="ts-heading"><h2>${caption}</h2></div>
    <div class="sc-list ${items.length===3?'sc-three':''}">${items.map(slug=>`<a href="${route(slug)}" class="ts-card">
    <div class="ts-photo"><img loading="lazy" src="${esc(shots[slug])}" alt=""></div>
    <div class="ts-card-title"><h3>${tr(topics[slug].title)}</h3>${icon('up',22)}</div><p>${tr(topics[slug].lead)}</p></a>`).join('')}</div></section>`;
  const further=(list)=>`<section class="ts-wrap sc-section"><div class="ts-heading"><h2>${t('Related reading','延伸阅读')}</h2>${wx}</div><div class="ts-cards">${list.map(article).filter(Boolean).map(p=>card(p,lang)).join('')}</div></section>`;
  const steps=(list,title)=>`<section class="ts-wrap sc-section" id="work"><h2>${title}</h2><div class="sc-steps">${list.map(([name,body],i)=>`<div><span>0${i+1}</span><h3>${tr(name)}</h3><p>${tr(body)}</p></div>`).join('')}</div></section>`;
  let body='';
  if(topic){
    const paired=pairs[key];
    body=steps(topic.steps,t('How it works','工作流程'))+
    `<section class="ts-wrap sc-more"><div class="sc-detail"><div class="ts-kicker">${t('Getting started','项目准备')}</div><h2>${tr(topic.question)}</h2><p>${tr(topic.answer)}</p></div>
    <a class="sc-next" href="${route(paired)}"><span>${solutions.includes(paired)?t('Related solution','相关解决方案'):t('Related product','相关产品')}</span>
    <h3>${tr(topics[paired].title)}${icon('up',27)}</h3><p>${tr(topics[paired].lead)}</p></a></section>`+further(reading[key]);
  }else if(key==='about'){
    body=`<section class="ts-wrap sc-section" id="team"><h2>${t('Team archive','团队风采')}</h2><p class="sc-sub">${t('Roles are shown as recorded in the original team profiles.','以下为天苏历年团队成员，职务按原始资料列示。')}</p>
      <div class="sc-people">${team.map(p=>`<figure><img width="288" height="288" loading="lazy" src="${esc(pictures[p.image])}" alt="${esc(p.name)}">
      <figcaption><h3>${esc(zh&&p.nameZh?p.nameZh:p.name)}</h3><p>${esc(zh?p.roleZh:p.role)}</p></figcaption></figure>`).join('')}</div></section>`+further([3,'辑录-4',34]);
  }else if(key==='talk'){
    body=`<div class="ts-wrap sc-talk" id="speakers"><aside><div class="ts-kicker">${t('Speakers','对话嘉宾')}</div><nav>${talks.map((s,i)=>`<a href="#guest-${i+1}">${String(i+1).padStart(2,'0')}　${esc(s.name)}</a>`).join('')}</nav></aside>
    <div>${talks.map((s,i)=>`<article id="guest-${i+1}"><div class="ts-kicker">${String(i+1).padStart(2,'0')} · ${esc(s.name)}</div>
    <h2>${esc(zh?s.topicZh:s.topic)}</h2><p lang="zh">${esc(s.job)}</p><blockquote lang="zh">${esc(s.quote.trim())}</blockquote></article>`).join('')}</div></div>`+further([29,30,'辑录-4']);
  }else if(key==='services'||key==='solutions'||key==='products'){
    if(key!=='products')body+=listing(solutions,t('Applications','应用场景'));
    if(key!=='solutions')body+=listing(products,t('Tools','产品工具'));
  }else if(key==='sales'||key==='pricing'){
    body=steps([
      [['Define the question','说明需求'],['Describe the system, the problem and the decision this analysis should support.','说明研究对象和使用场景，例如比较两种电芯在同一工况下的温升。']],
      [['Describe the data','梳理数据'],['List the measurements available, their units and sampling interval. A description is enough for the first enquiry.','列出可用的测量数据、单位和采样间隔。初次询价只需说明数据概况。']],
      [['Specify the output','明确交付'],['Tell us whether you need a model, a comparison of scenarios or a report. Include any target date.','说明希望取得的成果，例如模型、方案对比或分析报告，并注明期望日期。']]
    ],t('What to include','询价前准备'))+
    `<div class="ts-wrap sc-links">${link(root+'solutions/batteries/',t('Battery modelling','电池建模'))}${link(root+'contact/',t('Contact information','联系方式'))}${key==='sales'?`<a class="sc-link" target="_blank" rel="noopener noreferrer" href="https://m.tb.cn/h.g8y6LuftxZ1FVDN">${t('Taobao store','淘宝店铺')}${icon('up',16)}</a>`:''}</div>`;
  }else if(key==='blog'){
    const local=path=>path.startsWith(root)?path:root+path.replace(/^\/(?:(?:zh|en)\/)?/,'');
    body=`<section class="ts-wrap sc-section">${wx}<div class="ts-cards">${posts.map(p=>card(p,lang)).join('')}</div>
    <nav class="sc-pagination">${page.url.prev?link(local(page.url.prev),t('Previous','上一页')):''}<span>${page.currentPage} / ${page.lastPage}</span>${page.url.next?link(local(page.url.next),t('Next','下一页')):''}</nav></section>`;
  }else if(key==='404'){
    body=`<div class="ts-wrap sc-links">${link(root,t('Home','返回首页'),true)}${wx}${link(zh?'/en/':'/zh/',t('中文首页','English'))}</div>`;
  }else{
    const rows=key==='privacy'?[
      [['Search','站内检索'],['Search runs in your browser. The URL can include the search text and selected category, so check the address before sharing it.','图文库在浏览器内筛选文章。网址可能包含搜索词与栏目名，分享前请核对地址。']],
      [['Contact','邮件联系'],['Email links open your email app. Review the recipient and any attachments before sending.','邮件链接会打开你的邮件应用。发送前请核对收件人和附件。']],
      [['External sites','外部网站'],['WeChat, GitHub and Taobao handle visits to their sites under their own privacy policies.','访问微信、GitHub 或淘宝时，请查阅相应平台的隐私说明。']]
    ]:[
      [['Publication dates','资料时效'],['Research assumptions, prices and technical data reflect the publication date. Check the original source for updates.','文中的价格、技术数据与研究假设以发表时为准。查阅最新信息时，请核对原始出处。']],
      [['Sources','资料来源'],['Articles and figures are presented with the sources available in the archive. For a citation, include the title, publication date and link.','文章和图片保留存档中可查的出处。引用时请注明标题、发布日期和文章链接。']],
      [['Corrections','反馈更正'],['Email the page link and the passage or image you want us to check.','如需更正资料，请通过邮件提供网页地址，并指出需要核对的段落或图片。']]
    ];
    body=steps(rows,t('Details','详细说明'))+`<div class="ts-wrap sc-links">${wx}${link(root+'contact/',t('Contact us','联系我们'))}</div>`;
  }
  return {heading,desc,hero:shots[key]||'/tsu/ridge.jpg',html:hero+body+(!['404','privacy','terms','blog'].includes(key)?callout(lang):'')};
}
export {sectionView};

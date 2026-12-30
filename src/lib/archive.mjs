import {esc,icon,issueNo,title,meta,postLink,weekly107} from './tsu.mjs';
async function collectIllustrations(raw, imagePath) {
  const pattern=/!\[([^\]]*)\]\(\.\/([^\s)]+)(?:\s+"[^"]*")?\)|<img\s+src="(\/tsu\/[^"]+)"\s+alt="([^"]*)"/g;
  const figures=[];
  for(const [,caption,file,url,alt] of raw.matchAll(pattern)) {
    if(file==='gongzhonghao.png'||url==='/tsu/wechat.png')continue;
    figures.push([url || '/src/content/post/'+file, caption || alt || '']);
  }
  const gallery=await Promise.all(figures.map(async ([src,alt])=>[await imagePath(src),alt]));
  const headings=[...raw.matchAll(/^#{2,5}\s+(.+)$/gm)].map(m=>m[1].replace(/\*/g,'')).join(' ');
  return {gallery,headings};
}
function archive(lang,posts,extras){
  const zh=lang==='zh',t=(en,cn)=>zh?cn:en;
  const originals=['https://mp.weixin.qq.com/s/RpxanxLqHMcYLVCOL8lZaA','https://mp.weixin.qq.com/s/THn00jQ6c_Dxu2yWS29EGA'];
  const filters=[['all',t('All','全部')],['天苏十条',t('Weekly','天苏十条')],['天苏辑录',t('Research','天苏辑录')],['天苏纵论',t('Roundtable','天苏纵论')]];
  const label=t('Browse images','浏览配图');
  const coverTitle=[t('TSu Weekly #31','天苏十条 · 第 31 期'),t('Xiaosu Precision #1','小苏精工 · 第 01 期')];
  const count=posts.reduce((sum,p)=>sum+p.gallery.length,0);
  const card=p=>{
    const n=issueNo(p), heading=title(p,lang), link=esc(postLink(p,lang));
    const search=[p.title,p.excerpt,title(p,'en'),p.category?.title,n?'十条-'+n:'',p.headings,...p.gallery.map(g=>g[1]),...(p.tags||[]).map(x=>x.title)].join(' ');
    const data=esc(JSON.stringify(p.gallery)), images=p.gallery.length;
    return `<li data-group="${esc(p.category?.title)}" data-words="${esc(search)}" data-issue="${n}">
      <a class="ts-card" href="${link}"><div class="ts-photo"><img loading="lazy" decoding="async" src="${esc(p.cover)}" alt=""></div>
      ${meta(p,lang)}<div class="ts-card-title"><h3>${esc(heading)}</h3>${icon('up',20)}</div></a>
      <div class="ed-bottom"><a href="${link}">${t('Read article','阅读全文')} ${icon('arrow',17)}</a>
      ${images?`<button data-gallery="${data}" data-link="${link}" aria-label="${esc(heading)} · ${label}" type="button"><span class="ed-img-icon"></span>${zh?'查看 '+images+' 张配图':images+' images'}</button>`:''}</div>
    </li>`;
  };
  return `<section class="ts-wrap ed" data-archive>
    <div class="ed-top"><div><div class="ts-kicker">${t('TSu Energy · Publications','TSu Energy · 天苏专栏')}</div>
    <h1>${t('WeChat archive','公众号图文库')}</h1>
    <p>${zh?`${posts.length} 篇站内全文 · ${count} 张正文配图 · 1 场圆桌访谈`:`${posts.length} articles in Chinese, ${count} illustrations and one roundtable with selected excerpts.`}</p>
    <div class="ed-links"><a href="${originals[0]}" target="_blank" rel="noopener noreferrer">${t('More on WeChat','更多微信原文')}${icon('up',16)}</a><a class="ed-mobile-qr" href="/tsu/wechat.png" target="_blank" rel="noopener">${t('WeChat QR','公众号二维码')}${icon('up',16)}</a><a href="#covers">${t('Cover collection','封面收藏')}${icon('down',16)}</a></div>
    </div><a class="ed-qr" href="/tsu/wechat.png" target="_blank" rel="noopener"><img src="/tsu/wechat.png" alt="${t('TSu WeChat code','天苏公众号二维码')}"><span>${t('WeChat history','扫码查看历史消息')}</span></a></div>
    <div class="ts-filter"><div class="ts-tabs">${filters.map(([id,text],i)=>`<button data-filter="${id}" aria-pressed="${!i}">${text}</button>`).join('')}</div>
      <label class="ts-find">${icon('search')}<input type="search" aria-label="${t('Search articles','搜索文章')}" placeholder="${t('Topic, image or issue','搜索主题、图注、期号')}"></label>
    </div><div class="ts-report" role="status" aria-live="polite"></div>
    <ul class="ts-cards ed-grid">
      <li class="ed-pinned" data-group="天苏十条" data-words="天苏十条-107 当阳光成为免费的燃料，利率开始定价电力 电价 太阳能 WeChat solar interest rates electricity" data-issue="107">${weekly107(lang)}</li>
      ${posts.map(card).join('')}
      <li data-group="天苏纵论" data-words="天苏纵论 十校十杰 能源未来 圆桌 访谈 2024 Roundtable universities energy research">
      <a class="ts-card" href="/${lang}/homes/talk/"><div class="ts-photo"><img loading="lazy" src="${esc(extras[2])}" alt=""></div><div class="ts-meta"><strong>${t('Roundtable','天苏纵论')}</strong><time datetime="2024-07-28">${t('28 July 2024','2024年7月28日')}</time></div>
      <div class="ts-card-title"><h3>${t('Ten researchers on the future of energy','十校十杰 · 能源未来圆桌访谈')}</h3>${icon('up',20)}</div></a>
      <div class="ed-bottom"><a href="/${lang}/homes/talk/">${t('Read excerpts','阅读访谈摘录')}${icon('arrow',17)}</a><a href="${originals[1]}" target="_blank" rel="noopener noreferrer">${t('WeChat','微信原文')}${icon('up',17)}</a></div></li>
    </ul>
    <div class="ts-empty" hidden><p>${t('No matching articles.','没有匹配的文章。')}</p><button class="ts-btn" data-reset>${t('Clear search and filters','清空搜索与筛选')}</button></div>
    <div class="ed-covers" id="covers"><div><div class="ts-kicker">${t('Collection','影像档案')}</div>
    <h2>${t('Archive covers','封面收藏')}</h2><p>${t('Only the covers are available for these two issues.','这两期目前仅收录封面。')}</p></div>
    ${coverTitle.map((name,i)=>`<button type="button" data-index="${i}" data-gallery="${esc(JSON.stringify(coverTitle.map((c,j)=>[extras[j],c])))}">
    <img alt="${name}" loading="lazy" src="${esc(extras[i])}"><strong>${name}${icon('plus',18)}</strong></button>`).join('')}</div>
    <p class="ed-note">${t('This collection draws on TSu’s website and WeChat archives. See the WeChat account for its full publication history.','图文整理自天苏官网及公众号公开存档。完整发表记录请查看公众号历史消息。')}</p>
  </section>`;
}
export {collectIllustrations,archive};

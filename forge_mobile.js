// Loaded only on compact touch devices. Keep the original controls and preview nodes live.
(() => {
  const $ = q => document.querySelector(q);
  const paths={
    magic_circle:'M12 1v4m0 14v4M1 12h4m14 0h4M12 3a9 9 0 1 0 .01 0M12 5l6 11H6zM6 8h12l-6 11z',
    sigil:'M12 2q4 3 9 3v5q0 7-9 12Q3 17 3 10V5q5 0 9-3Zm0 4q0 5-4 5 4 0 4 5 0-5 4-5-4 0-4-5Z',
    weapon:'M8 14 18 3l4-1-1 4L10 16m-5-5 8 8M8 16l-5 5m-1-2 3 3',
    tome:'M12 7Q7 4 2 5v14q5-1 10 2 5-3 10-2V5q-5-1-10 2v14M5 9l4 1m-4 3 4 1m8-6v6l1-1 1 1V8',
    relic:'M2 9l5-6h10l5 6-10 13zM2 9h20M7 9l5-6 5 6-5 13z',
    banner:'M4 22V2m0 2c5-4 10 4 17 0l-3 5 3 5c-7 4-12-4-17 0m7-7-2 2 2 2 2-2z',
    architecture:'M3 21h18M4 21V10l-1-2V5h2v2h2V5h2v3l-1 2v11m8 0V10l-1-2V5h2v2h2V5h2v3l-1 2v11M8 12h8m-6 9v-4q2-4 4 0v4M10 4l2-3 2 3',
    potion:'M9 3h6M10 3v6l-6 9q-1 3 2 3h12q3 0 2-3l-6-9V3M7 14q2-2 5 0t5 0M19 3v4m-2-2h4M10 17h.1',
    creature:'M3 3l6 4 3-1 3 1 6-4-1 8 1 3-9 8-9-8 1-3zM7 12l2 1m8-1-2 1m-5 3h4l-2 2zM12 18v3',
    tarot:'M5 2h14v20H5zM12 6q0 5-4 6 4 1 4 6 0-5 4-6-4-1-4-6ZM8 5h.1M16 19h.1',
    map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17M4 13l3-3m10 5 3-3',
    back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',reset:'M3 4v7h7M3 11a9 9 0 1 1 3 8',
    cloud:'M7 18H6a5 5 0 1 1 1-10 6 6 0 0 1 12 2 4 4 0 0 1-1 8h-1M12 21v-9m-3 3 3-3 3 3',
    copy:'M8 8h13v13H8zM16 5V3H3v13h2',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7'
  };
  const icon = key => '<svg class="fm-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[key]+'"/></svg>';
  function setup(){
    const body=document.body;
    const originalHeader=$('.header').cloneNode(true);
    function restoreHeader(){
      originalHeader.querySelector('#sync-dot').className=$('#sync-dot').className;
      $('.header').replaceWith(originalHeader);
      body.classList.remove('fm','fm-home','fm-editor','fm-expanded');
    }
    const tool=FORGE_TOOLS.find(t=>location.pathname.endsWith('/'+t.href));
    const sync=$('.btn-sync'), dot=$('#sync-dot');
    sync.innerHTML=icon('cloud');
    sync.append(dot);
    sync.setAttribute('aria-label','GitHub Gist 동기화');
    if (!tool) {
      body.classList.add('fm','fm-home');
      document.querySelectorAll('a.card').forEach(card=>{
        const item=FORGE_TOOLS.find(t=>t.href===card.getAttribute('href'));
        if(!item) return;
        card.querySelector('.card-icon').innerHTML=icon(item.id);
        card.querySelector('.card-corner').innerHTML=icon('next');
        card.querySelector('.card-cat').textContent=item.titleEn;
        card.setAttribute('aria-label',item.title+' · '+item.titleEn);
      });
      return ()=>{restoreHeader();renderCards();};
    }
    const events=new AbortController();
    const {signal}=events;
    body.classList.add('fm','fm-editor');
    const back=$('.back-link'), next=$('#sibling-link'), reset=$('.btn-reset');
    back.innerHTML=icon('back');
    back.setAttribute('aria-label','도구 목록');
    next.innerHTML=icon('next');
    next.setAttribute('aria-label','다음 도구 · '+getNextForgeTool(tool.id).title);
    reset.innerHTML=icon('reset');
    reset.setAttribute('aria-label','설정 초기화');
    $('.header-logo').textContent=tool.title;
    $('.header-sub').textContent='FORGE';
    const hero=$('.hero');
    const originalHero=hero.cloneNode(true);
    hero.innerHTML='<span class="fm-mark">'+icon(tool.id)+'</span><div><span class="fm-kicker">'+tool.titleEn+'</span><h1>프롬프트 설정</h1></div><button type="button" id="fm-all"></button>';
    const root=$('#sections-root'), all=$('#fm-all');
    const open=new Set([0,1]);
    function updateAll(){
      all.textContent=open.size?'모두 접기':'모두 열기';
    }
    function toggle(section,index,expanded){
      if(expanded) open.add(index); else open.delete(index);
      section.classList.toggle('fm-folded',!expanded);
      section.querySelector('.section-head').setAttribute('aria-expanded',String(expanded));
    }
    function count(section){
      const chipCount=section.querySelectorAll('.chip.active,.mode-radio.active,.color-row').length;
      const text=section.querySelector('.text-input')?.value || '';
      const n=chipCount+text.split(',').filter(v=>v.trim()).length;
      const badge=section.querySelector('.fm-count');
      badge.textContent=section.classList.contains('mode-disabled')?'C 전용':n||'';
    }
    window.forgeCount=count;
    window.forgeSections=()=>{
      Array.from(root.children).forEach((section,i)=>{
        const head=section.querySelector('.section-head');
        head.setAttribute('role','button');
        head.tabIndex=section.classList.contains('mode-disabled')?-1:0;
        head.insertAdjacentHTML('beforeend','<span class="fm-count"></span>'+icon('down'));
        count(section);
        toggle(section,i,open.has(i));
      });
      updateAll();
    };
    window.forgeSections();
    root.addEventListener('input',e=>{
      if(e.target.matches('.text-input')) count(e.target.closest('.section'));
    },{signal});
    root.addEventListener('click',e=>{
      const head=e.target.closest('.section-head');
      if(!head) return;
      const section=head.closest('.section');
      const index=Array.from(root.children).indexOf(section);
      toggle(section,index,!open.has(index));
      updateAll();
    },{signal});
    root.addEventListener('keydown',e=>{
      if(e.target.matches('.section-head') && ['Enter',' '].includes(e.key)){
        e.preventDefault();
        e.target.click();
      }
    },{signal});
    all.onclick=()=>{
      const expand=!open.size;
      Array.from(root.children).forEach((item,i)=>toggle(item,i,expand));
      updateAll();
    };
    const panel=$('.preview-col');
    panel.id='fm-preview';
    panel.setAttribute('aria-label','프롬프트 미리보기');
    panel.hidden=true;
    const bar=document.createElement('nav');
    bar.className='fm-dock';
    bar.setAttribute('aria-label','프롬프트 작업');
    bar.innerHTML='<button data-lang="en">'+icon('copy')+'영문 복사</button><button id="fm-toggle" aria-expanded="false" aria-controls="fm-preview">'+icon('up')+'미리보기</button><button data-lang="kr">'+icon('copy')+'한글 복사</button>';
    body.append(panel,bar);
    const preview=$('#fm-toggle');
    preview.onclick=()=>{
      panel.hidden=!panel.hidden;
      preview.setAttribute('aria-expanded',String(!panel.hidden));
      preview.innerHTML=icon(panel.hidden?'up':'down')+(panel.hidden?'미리보기':'접기');
      body.classList.toggle('fm-expanded',!panel.hidden);
    };
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape' && !panel.hidden && !$('.modal-overlay.show')) preview.click();
    },{capture:true,signal});
    bar.querySelectorAll('[data-lang]').forEach(btn=>{
      const label=btn.innerHTML;
      let timer;
      btn.onclick=async()=>{
        const ok=await copyText($('#prompt-'+btn.dataset.lang).textContent);
        if(!ok){
          if(panel.hidden) preview.click();
          const element=$('#prompt-'+btn.dataset.lang);
          element.scrollIntoView({block:'nearest'});
          const range=document.createRange();
          range.selectNodeContents(element);
          const selection=getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          showToast('복사 권한을 확인하거나 선택된 문장을 직접 복사하세요.');
          return;
        }
        clearTimeout(timer);
        btn.textContent='✓ 복사됨';
        timer=setTimeout(()=>btn.innerHTML=label,1200);
      };
    });
    return ()=>{
      events.abort();
      restoreHeader();
      hero.replaceWith(originalHero);
      bar.remove();
      panel.hidden=false;
      panel.removeAttribute('id');
      panel.removeAttribute('aria-label');
      $('.app-body').append(panel);
      delete window.forgeCount;
      delete window.forgeSections;
      renderSections();
    };
  }
  let cleanup;
  function refresh(){
    if(forgeTouch.matches) cleanup ??= setup();
    else if(cleanup){cleanup();cleanup=null;}
  }
  function start(){
    forgeTouch.addEventListener('change',refresh);
    refresh();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();

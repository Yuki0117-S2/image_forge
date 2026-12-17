// ═══════════════════════════════════════════════════════════════════
//  forge_tools.js
//  FORGE 도구 모음 공유 레지스트리.
//  - forge.html 카드 그리드의 데이터 소스
//  - 각 도구 HTML의 sibling-link 자동 결정
//
//  새 도구 추가 시: FORGE_TOOLS 배열에 객체 한 줄 push하면
//    1) forge.html 카드 자동 추가
//    2) 직전 도구의 sibling-link → 새 도구로 자동 변경
//    3) 새 도구의 sibling-link → 자동으로 첫 도구(magic_circle) 가리킴 (순환)
//
//  배열 순서 = sibling 순환 순서.
// ═══════════════════════════════════════════════════════════════════

window.FORGE_TOOLS = [
  {
    id:'magic_circle',
    cat:'Image · Sigil',
    title:'마법진',
    titleEn:'Magic Circle',
    icon:'◯',
    description:'룬·기하학·원소를 조합해 신성한 의식 다이어그램을 주조. 원 구조 · 룬 · 장식 · 색상 팔레트.',
    accent:'#8889CD',
    href:'magic_circle.html',
    tags:['EN/KR','이미지'],
    available:true,
  },
  {
    id:'sigil',
    cat:'Image · Crest',
    title:'가문 문양',
    titleEn:'Sigil',
    icon:'✦',
    description:'베이스 모티프 + 보조 모티프 + 격을 조합해 추상 가문 문장을 생성. 헤럴딕 · 트라이벌 · 가몬.',
    accent:'#BB6688',
    href:'sigil.html',
    tags:['EN/KR','이미지'],
    available:true,
  },
  {
    id:'weapon',
    cat:'Image · Armament',
    title:'무기',
    titleEn:'Weapon',
    icon:'⚔',
    description:'무기 종류 + 가문 모티프 + 손잡이 + 날 + 보석 + 원소 + 격을 조합해 가문 의식·전투용 무기를 주조. 검·창·완드·도끼.',
    accent:'#CCAA88',
    href:'weapon.html',
    tags:['EN/KR','이미지'],
    available:true,
  },
  {
    id:'tome',
    cat:'Image · Arcane',
    title:'마도서',
    titleEn:'Tome',
    icon:'📖',
    description:'마도서 종류 + 가문 모티프 + 표지 + 잠금 + 보석 + 원소 + 격을 조합해 가문의 그리모어를 제본. 주문서·금서·일기·두루마리.',
    accent:'#DDAACC',
    href:'tome.html',
    tags:['EN/KR','이미지'],
    available:true,
  },
  {
    id:'relic',
    cat:'Image · Artifact',
    title:'유물',
    titleEn:'Relic',
    icon:'💎',
    description:'유물 종류 + 가문 모티프 + 금속 세공 + 부속 장식 + 보석 + 원소 + 격을 조합해 가문의 신성한 장신구를 공예. 반지·왕관·아뮬렛·브로치.',
    accent:'#884499',
    href:'relic.html',
    tags:['EN/KR','이미지'],
    available:true,
  },
  {
    id:'banner',
    cat:'Image · Heraldry',
    title:'깃발',
    titleEn:'Banner',
    icon:'🏳️',
    description:'깃발 형태 + 가문 모티프 + 천 재질 + 가장자리 장식 + 보석 브로치 + 천 모션 + 격을 조합해 가문의 의례·전쟁 깃발을 주조. 곤팔론·페넌트·전쟁기.',
    accent:'#0077DD',
    href:'banner.html',
    tags:['EN/KR','이미지'],
    available:true,
  },
  {
    id:'architecture',
    cat:'Image · Landmark',
    title:'건축물',
    titleEn:'Architecture',
    icon:'🏛️',
    description:'건축 종류 + 양식 + 재료 + 첨탑 + 규모 + 모티프 + 격을 조합해 가문 랜드마크를 주조. 모드 분기로 시길 톤(가문 랜드마크) 또는 컨셉아트(환경 일러스트) 결 선택. 마법탑·대성당·검은 첨탑성.',
    accent:'#00BBDD',
    href:'architecture.html',
    tags:['EN/KR','이미지','모드'],
    available:true,
  },
  {
    id:'potion',
    cat:'Image · Alchemy',
    title:'물약',
    titleEn:'Potion',
    icon:'⚗️',
    description:'물약 종류 + 양식 + 병 형태 + 액체 상태 + 마개 + 모티프 + 효과·연출을 조합해 가문 영약을 주조. 모드 분기로 시길 톤(가문 의례 약병) 또는 컨셉아트(떠다니는 마법약 일러스트) 결 선택. 회복 물약·금단의 팅크처·전설의 만병통치약.',
    accent:'#FF7722',
    href:'potion.html',
    tags:['EN/KR','이미지','모드'],
    available:true,
  },
  {
    id:'creature',
    cat:'Image · Familiar',
    title:'사역마',
    titleEn:'Creature',
    icon:'🐺',
    description:'사역마 종류 + 양식 + 몸 형태 + 특수 부위 + 외피 + 모티프 + 자세를 조합해 가문 영물을 주조. 모드 분기로 시길 톤(가문 문장 사역마) 또는 컨셉아트(사역마 일러스트) 결 선택. 늑대·그리핀·키메라·천상 유니콘·저주받은 짐승.',
    accent:'#EE1166',
    href:'creature.html',
    tags:['EN/KR','이미지','모드'],
    available:true,
  },
  {
    id:'tarot',
    cat:'Image · Card',
    title:'타로 카드',
    titleEn:'Tarot',
    icon:'🔮',
    description:'메이저 아르카나 22장 + 양식 + 카드 프레임 + 중심 도상 + 신성 기하 + 모티프 + 정·역방향 + 카드 배치를 조합해 가문 타로 카드를 주조. 모드 분기로 시길 톤(가문 문장 타로) 또는 컨셉아트(타로 일러스트) 결 선택. 19번 카드 배치는 모드 C 전용 (UI 비활성화 신규 패턴).',
    accent:'#FF6699',
    href:'tarot.html',
    tags:['EN/KR','이미지','모드','신규'],
    available:true,
  },
  {
    id:'map',
    cat:'Image · Cartography',
    title:'지도',
    titleEn:'Map',
    icon:'🗺️',
    description:'지도 타입 + 양식 + 지형 + 핵심 랜드마크 + 생활요소 + 모티프 + 시점 + 레이아웃을 조합해 가문 영지 지도를 주조. 모드 분기 3결: 시길 톤(가문 문장 지도) / 컨셉아트(판타지 일러스트맵) / 탑다운 미니맵(페인터리 MMO). 5호기 신규 패턴.',
    accent:'#8889CD',
    href:'map.html',
    tags:['EN/KR','이미지','모드','신규','5호기'],
    available:true,
  },
  // ── 새 도구는 여기에 push ──
  // {
  //   id:'something_new', cat:'Category', title:'제목', titleEn:'Title',
  //   icon:'★', description:'설명', accent:'#DDAACC',
  //   href:'something.html', tags:['태그'], available:true,
  // },
];

// "준비 중" 카드 (선택적 — 비워둬도 됨)
window.FORGE_PLACEHOLDER_TOOLS = [
  // 예시:
  // { id:'_x', cat:'Coming Soon', title:'다음 도구', titleEn:'Next', icon:'◇',
  //   description:'준비 중인 새 도구.', accent:'#CCAA88', available:false, tags:['준비중'] },
];

// ═══════════════════════════════════════════════════════════════════
//  헬퍼: 현재 도구의 다음 도구를 순환 반환
//  - currentId: 'sigil', 'weapon' 등
//  - 마지막 도구는 자동으로 첫 도구 가리킴 (순환 마감)
//  - available !== false 인 도구만 후보 (준비 중인 도구 스킵)
// ═══════════════════════════════════════════════════════════════════
window.getNextForgeTool = function(currentId){
  const tools = (window.FORGE_TOOLS || []).filter(t => t.available !== false);
  if(!tools.length) return null;
  const idx = tools.findIndex(t => t.id === currentId);
  if(idx === -1) return tools[0];
  return tools[(idx + 1) % tools.length];
};

// ═══════════════════════════════════════════════════════════════════
//  자동 sibling-link 채우기
//  - 각 도구 HTML이 forge_tools.js 로드하면 자동 실행됨
//  - location.pathname에서 파일명 추출 → currentId로 사용
//  - 페이지에 id="sibling-link"인 <a> 요소가 있으면 자동 채움
//  - 없으면 (forge.html 등) 조용히 무시
// ═══════════════════════════════════════════════════════════════════
window.autoFillSiblingLink = function(){
  const path = (location.pathname || '').split('/').pop() || '';
  const currentId = path.replace(/\.html$/i, '');
  if(!currentId) return;
  const next = window.getNextForgeTool(currentId);
  if(!next) return;
  const el = document.getElementById('sibling-link');
  if(!el) return;
  el.href = next.href;
  el.innerHTML =
    (next.icon || '◇') +
    ' <span class="btn-label">' +
    (next.title || '') +
    '</span>';
};

// DOM 준비되면 자동 실행
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', window.autoFillSiblingLink);
} else {
  window.autoFillSiblingLink();
}

// A choice only changes the active chips, counts, and input hints of its group.
// Adding/removing choices or switching modes still uses the full renderer.
function refreshForgeChoice(group, selection) {
  const section=group.closest('.section');
  const selected=Array.isArray(selection)?selection:[selection];
  for (const chip of section.querySelectorAll('.chip[data-value]')) {
    chip.classList.toggle('active',selected.includes(chip.dataset.value));
  }
  const max=group.dataset.max;
  const counter=max && section.querySelector('.section-sub span');
  if (counter) counter.textContent='('+selected.length+'/'+max+')';
  window.forgeCount?.(section);
}

// Shared storage and Gist logic. Only tool settings belong to a snapshot.
const forgeKeys = new Set(window.FORGE_TOOLS.flatMap(({id})=>['forge_'+id,'forge_'+id+'_custom']));
const forgeFields = {"magic_circle":["structure","multiLayout","centerShape","runeType","decorations","customDecoration","element","purpose","visualStyle","primaryColor","secondaryColors","background","moods"],
  "sigil":["baseMotifs","customMotif","subMotifs","customSubMotif","style","moods","primaryColor","secondaryColors","background","extras","element","rank","themes","faction"],
  "weapon":["mode","weaponType","customWeaponType","motifs","customMotif","subMotifs","customSubMotif","style","handle","blade","gemstone","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction"],
  "tome":["mode","tomeType","customTomeType","motifs","customMotif","subMotifs","customSubMotif","style","cover","clasp","gemstone","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction"],
  "relic":["mode","relicType","customRelicType","motifs","customMotif","subMotifs","customSubMotif","style","metalwork","ornament","gemstone","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction"],
  "banner":["mode","bannerShape","customBannerShape","motifs","customMotif","subMotifs","customSubMotif","style","fabric","edge","gemstone","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction","drape"],
  "architecture":["mode","buildingType","customBuildingType","motifs","customMotif","subMotifs","customSubMotif","style","material","spireType","gemstone","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction","scale"],
  "potion":["mode","potionType","customPotionType","motifs","customMotif","subMotifs","customSubMotif","style","vesselShape","liquidState","stopper","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction","bubbleEffect"],
  "creature":["mode","creatureType","customCreatureType","motifs","customMotif","subMotifs","customSubMotif","style","bodyForm","specialFeature","coating","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction","pose"],
  "tarot":["mode","arcanaType","customArcanaType","motifs","customMotif","subMotifs","customSubMotif","style","cardFrame","centralFigure","sacredGeometry","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction","cardOrientation","cardSpread"],
  "map":["mode","mapType","customMapType","motifs","customMotif","subMotifs","customSubMotif","style","terrain","mainLandmark","livingElements","moods","primaryColor","secondaryColors","background","extras","element","rank","purpose","aura","themes","faction","viewpoint","mapLayout"]};
let forgeSyncBusy = false;
let forgeSaveFailed = false;

function forgeConnection() {
  try {
    return {token:localStorage.getItem(K.token)||'',id:localStorage.getItem(K.gistId)||''};
  } catch {
    return {token:'',id:'',unavailable:true};
  }
}

// Roll back just the keys that were changed, including a partially saved pair.
function writeForgeValues(values) {
  const changed=[];
  try {
    for (const [key,value] of Object.entries(values)) {
      const previous=localStorage.getItem(key);
      if (previous===value) continue;
      localStorage.setItem(key,value);
      changed.push([key,previous]);
    }
  } catch (error) {
    let incomplete=false;
    for (const [key,previous] of changed.reverse()) {
      try {
        if (previous===null) localStorage.removeItem(key);
        else localStorage.setItem(key,previous);
      } catch { incomplete=true; }
    }
    if (incomplete) throw new Error('이전 설정을 일부 복구하지 못했습니다. 기기 저장소를 확인하세요.');
    throw error;
  }
}

function saveForgeSettings(values) {
  try {
    writeForgeValues(values);
    if (forgeSaveFailed) showToast('다시 저장할 수 있어요. 현재 설정을 저장했습니다.');
    forgeSaveFailed=false;
    return true;
  } catch {
    if (!forgeSaveFailed) showToast('저장 실패 · 브라우저 저장 권한과 남은 용량을 확인하세요.');
    forgeSaveFailed=true;
    return false;
  }
}

function collectAllForgeData() {
  const data={};
  for (const key of forgeKeys) {
    const value=localStorage.getItem(key);
    if (value!==null) data[key]=value;
  }
  return data;
}

function isForgeRecord(obj) {
  return obj!==null && typeof obj==='object' && !Array.isArray(obj);
}

function checkForgeRecord(key,raw) {
  if (typeof raw!=='string') throw Error('설정 형식이 올바르지 않습니다.');
  const obj=JSON.parse(raw);
  const custom=key.endsWith('_custom');
  const id=key.slice(6,custom?-7:undefined);
  const fields=forgeFields[id];
  const fail=()=>{throw Error(id+' 설정이 비어 있거나 손상되었습니다.');};
  if (!fields || !isForgeRecord(obj) || !Object.keys(obj).length) fail();
  for (const [name,val] of Object.entries(obj)) {
    if (!fields.includes(name)) fail();
    if (!custom && (name.startsWith('custom') || name==='primaryColor')) {
      if (typeof val!=='string' || (name==='primaryColor' && !/^#[0-9a-f]{6}$/i.test(val))) fail();
    } else if (Array.isArray(val)) {
      if (val.some(item=>typeof item!=='string')) fail();
      if (name==='secondaryColors' && (val.length>2 || val.some(c=>!/^#[0-9a-f]{6}$/i.test(c)))) fail();
    } else {
      // Version 11 migrated these single selections to arrays.
      const legacy=id==='sigil'?['style','background','element','rank','faction']:
        id==='magic_circle'?['structure','multiLayout','centerShape','runeType','element','purpose','visualStyle','background']:[];
      if (custom || !legacy.includes(name) || (val!==null && typeof val!=='string')) fail();
    }
  }
  return obj;
}

function checkedForgeData(data) {
  if (!isForgeRecord(data)) throw Error('백업 데이터가 없습니다.');
  const result={};
  for (const [key,value] of Object.entries(data)) {
    // Older snapshots may contain the Gist ID of a different device.
    if (key===K.gistId || key===K.token) continue;
    if (!forgeKeys.has(key)) throw Error('지원하지 않는 도구가 포함된 백업입니다.');
    checkForgeRecord(key,value);
    result[key]=value;
  }
  if (!Object.keys(result).some(k=>!k.endsWith('_custom'))) throw Error('저장할 도구 설정이 없습니다.');
  return result;
}

function restoreAllForgeData(data,connection={}) {
  const next=checkedForgeData(data);
  // Restore only keys present in the selected version. Retain newer tools on this device.
  writeForgeValues({...next,...connection});
  forgeSaveFailed=false;
  return Object.keys(next).length;
}

function detectDevice() {
  const ua=navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua)?'iOS':/Android/.test(ua)?'Android':
    /Win/.test(ua)?'Windows':/Mac/.test(ua)?'Mac':/Linux/.test(ua)?'Linux':'Web';
}

async function forgeRequest(id,token,method='GET',body) {
  const response=await fetch('https://api.github.com/gists'+(id?'/'+encodeURIComponent(id):''),{
    method,headers:{Authorization:'token '+token,Accept:'application/vnd.github.v3+json','Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined,cache:'no-store'
  });
  if (!response.ok) throw Error('GitHub 요청 실패 ('+response.status+')');
  return response.json();
}

async function readForgeSlots(id,token) {
  const gist=await forgeRequest(id,token);
  const file=gist.files?.[GIST_FILE_NAME];
  if (!file?.content || file.truncated || gist.truncated) throw Error('기존 백업을 온전히 읽을 수 없습니다.');
  const parsed=JSON.parse(file.content);
  if (parsed.version!==1 || !Array.isArray(parsed.slots) || !parsed.slots.length ||
      parsed.slots.some(s=>!isForgeRecord(s) || !isForgeRecord(s.data))) {
    throw Error('기존 백업 형식을 확인할 수 없습니다.');
  }
  return parsed.slots;
}

async function syncForge(upload) {
  if (forgeSyncBusy) return;
  const token=document.getElementById('gist-token').value.trim();
  const id=document.getElementById('gist-id').value.trim();
  if (!token || (!upload && !id)) return setGistStatus('토큰과 Gist ID를 확인하세요.','err');
  if (id && !/^[a-z0-9_-]+$/i.test(id)) return setGistStatus('Gist ID만 입력하세요.','err');
  const controls=document.querySelectorAll('#gist-modal input,#gist-modal button:not(.modal-btn-cancel)');
  forgeSyncBusy=true;
  controls.forEach(c=>c.disabled=true);
  setGistStatus(upload?'백업 확인 중…':'버전 목록 확인 중…','loading');
  try {
    const slots=id?await readForgeSlots(id,token):[];
    if (!document.getElementById('gist-modal').classList.contains('show')) return;
    if (!upload) {
      setGistStatus('','');
      showSlotPicker(slots,{[K.token]:token,[K.gistId]:id});
      return;
    }
    if (forgeSaveFailed) throw Error('기기에 저장하지 못한 설정이 있습니다.');
    const data=checkedForgeData(collectAllForgeData());
    const keyCount=Object.keys(data).length;
    // Do not turn a read or decode failure into an overwrite.
    for (const slot of slots) {
      if (Object.keys(slot.data).some(k=>k!==K.gistId && k!==K.token)) checkedForgeData(slot.data);
    }
    const latest={savedAt:new Date().toISOString(),device:detectDevice(),keyCount,data};
    const history=slots.slice(0,4).map(slot=>{
      const clean={...slot.data};
      delete clean[K.token];
      delete clean[K.gistId];
      return {...slot,data:clean,keyCount:Object.keys(clean).length};
    });
    const result=await forgeRequest(id,token,id?'PATCH':'POST',{
      description:GIST_DESCRIPTION,public:false,
      files:{[GIST_FILE_NAME]:{content:JSON.stringify({version:1,slots:[latest,...history]})}}
    });
    const savedId=result.id || id;
    if (!savedId) throw Error('Gist ID를 확인할 수 없습니다.');
    document.getElementById('gist-id').value=savedId;
    try {writeForgeValues({[K.token]:token,[K.gistId]:savedId});}
    catch {setSyncDot('err');return setGistStatus('업로드 완료 · 기기에 연결 정보를 저장하지 못했습니다. ID를 복사하세요.','err');}
    setGistStatus('업로드 완료 · '+keyCount+'개 항목','ok');
    setSyncDot('ok');
    showToast('☁️ Gist 업로드 완료!');
  } catch (error) {
    setSyncDot('err');
    setGistStatus((upload?'업로드':'불러오기')+' 중단 · '+(error instanceof SyntaxError?'백업 파일 형식 오류':error.message),'err');
  } finally {
    forgeSyncBusy=false;
    controls.forEach(c=>c.disabled=false);
  }
}
function gistUpload(){return syncForge(true);}
function gistDownload(){return syncForge(false);}

function showSlotPicker(slots,connection={}){
  const existing = document.getElementById('slot-picker-overlay');
  if(existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'slot-picker-overlay';
  overlay.className = 'modal-overlay show';
  overlay.style.zIndex = '2000';

  const box = document.createElement('div');
  box.className = 'modal';
  box.style.maxWidth = '380px';
  box.innerHTML = `
    <div class="modal-title" style="font-size:18px;letter-spacing:3px;">버전 선택</div>
    <div class="modal-hint" style="margin-bottom:4px;">백업에 포함된 항목만 교체합니다. 없는 항목은 기기에 유지됩니다.</div>
    <div id="slot-list" style="display:flex;flex-direction:column;gap:7px;max-height:50vh;overflow-y:auto;"></div>
    <button class="modal-btn modal-btn-cancel" id="slot-cancel">취소</button>
  `;

  const list = box.querySelector('#slot-list');
  slots.forEach((slot, i) => {
    const t = slot.savedAt
      ? new Date(slot.savedAt).toLocaleString('ko-KR', {
          timeZone:'Asia/Seoul',
          month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit',
        })
      : '알 수 없음';
    let keyCount=0;
    try { keyCount=Object.keys(checkedForgeData(slot.data)).length; } catch {}

    const btn = document.createElement('button');
    btn.style.cssText = `
      padding:11px 14px;background:var(--surface3);
      border:1px solid var(--border);border-radius:9px;
      color:var(--text);cursor:pointer;text-align:left;
      font-family:'Noto Sans KR',sans-serif;font-size:12px;
      transition:all 0.15s;
      display:flex;justify-content:space-between;align-items:center;gap:8px;
    `;
    btn.innerHTML = `
      <div>
        <div style="font-weight:700;color:var(--accent);margin-bottom:3px;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:1px;">
          ${i === 0 ? '◉ LATEST' : '◯ SLOT ' + (i + 1)}
        </div>
        <div style="color:var(--muted);font-size:10px;font-family:'JetBrains Mono',monospace;">
          ${t} · ${esc(String(slot.device || '?'))} · ${keyCount}개 항목
        </div>
      </div>
      <span style="color:var(--muted);font-size:16px;">›</span>
    `;
    if (!keyCount) {
      btn.disabled=true;
      btn.style.opacity='.6';
      btn.textContent='슬롯 '+(i+1)+' · 비어 있거나 손상되어 복원할 수 없습니다.';
      list.appendChild(btn);
      return;
    }
    btn.onmouseover = () => {btn.style.borderColor = 'var(--accent)';};
    btn.onmouseout = () => {btn.style.borderColor = 'var(--border)';};
    btn.onclick = () => {
      if(!confirm('이 버전에 포함된 항목을 복원할까요? 그 외 설정은 유지됩니다.')) return;
      let count;
      try {
        count=restoreAllForgeData(slot.data,connection);
      } catch {
        overlay.remove();
        setSyncDot('err');
        setGistStatus('복원 중단 · 저장 용량과 백업 내용을 확인하세요.','err');
        return;
      }
      if (typeof loadAll==='function') {
        loadAll();
        renderSections();
        updatePreview();
      }
      overlay.remove();
      closeGistModal();
      setSyncDot('ok');
      showToast(`☁️ 복원 완료 (${count}개 항목)`);
    };
    list.appendChild(btn);
  });

  box.querySelector('#slot-cancel').onclick = () => overlay.remove();
  overlay.onclick = (e) => {if(e.target === overlay) overlay.remove();};
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}
// Load the touch layout only on compact devices. Desktop has no extra requests.
const forgeTouch=matchMedia('(pointer: coarse) and (max-width: 1024px)');
function loadForgeMobile() {
  if (!forgeTouch.matches) return;
  forgeTouch.removeEventListener('change',loadForgeMobile);
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href='forge_mobile.css';
  const script=document.createElement('script');
  script.src='forge_mobile.js';
  document.head.append(style,script);
}
if (forgeTouch.matches) loadForgeMobile();
else forgeTouch.addEventListener('change',loadForgeMobile);

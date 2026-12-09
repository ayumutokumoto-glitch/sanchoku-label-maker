const DB=window.LABEL_SHEETS.sheets.sort((a,b)=>a.count-b.count);
/* ---------- 保存（このブラウザのlocalStorage） ---------- */
const LS={get(k,d){try{const v=localStorage.getItem("slm:"+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem("slm:"+k,JSON.stringify(v))}catch(e){}}};
const pad=n=>String(n).padStart(2,"0");
const isoDate=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const TODAY=isoDate(new Date()),TOMORROW=isoDate(new Date(Date.now()+864e5));
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),3400)}
const ICON={
 store:'<path d="M3 9l1.5-5h15L21 9M3 9h18M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M5 12v8h14v-8M10 20v-5h4v5"/>',
 ship:'<path d="M4.5 15.5L3 11h18l-2 4.5M6 11V7h8.5l3 4M9 7V4h3v3M2 19.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1"/>',
 box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8M7.5 5.5l9 5"/>',
 basket:'<path d="M3.5 9h17L19 20H5zM8 9l3-5M16 9l-3-5M9 12.5v4.5M12 12.5v4.5M15 12.5v4.5"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8zM7.5 7.5h.01"/>',
 pop:'<path d="M3 10v4h3l7 4V6L6 10zM16.5 9a4 4 0 010 6M19 6.5a7.5 7.5 0 010 11"/>',
 pen:'<path d="M4 20h4L19.5 8.5l-4-4L4 16zM14 6l4 4"/>',
 leaf:'<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15zM5 19l7-7"/>',
 qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>'
};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const COL={
 green:{ac:"#1f5a33",soft:"#e4f1e6",line:"#9cc4a6"}, blue:{ac:"#1d4f86",soft:"#e3edf8",line:"#9fbde0"},
 brown:{ac:"#9a4a12",soft:"#fbe9d6",line:"#e3b98f"}, teal:{ac:"#0f6b6b",soft:"#dff1ef",line:"#93c9c4"},
 orange:{ac:"#c2410c",soft:"#ffedd5",line:"#fdba74"}, purple:{ac:"#5b3f8f",soft:"#ece6f6",line:"#bcaedb"},
 olive:{ac:"#4d7c0f",soft:"#ecfccb",line:"#bef264"}, red:{ac:"#c22a1d",soft:"#fde8e4",line:"#f0b2a9"},
 sun:{ac:"#d97706",soft:"#fef3c7",line:"#fcd34d"}
};
const CATS=[
 {id:"ship",name:"出荷・船便",icon:"ship",c:"blue",note:"店舗への荷札、離島向けの船便"},
 {id:"sales",name:"販売・袋詰め",icon:"tag",c:"orange",note:"直売所や店頭で商品に貼る"},
 {id:"basket",name:"カゴ・資材の管理",icon:"basket",c:"purple",note:"カゴの貸出・回収を追う"},
 {id:"storage",name:"保管・作業",icon:"box",c:"brown",note:"畑から予冷庫・出荷まで"},
 {id:"pop",name:"店頭PR用POP",icon:"pop",c:"red",note:"売場で目を引く掲示物"}
];
const PLAIN={A6x4:{name:"A6横×4",pw:297,ph:210,w:148.5,h:105,at:[[0,0],[148.5,0],[0,105],[148.5,105]]},
 A5x2:{name:"A5縦×2",pw:297,ph:210,w:148.5,h:210,at:[[0,0],[148.5,0]]},
 A4x1:{name:"A4縦×1",pw:210,ph:297,w:210,h:297,at:[[0,0]]}};
const D8=TODAY,D9=TOMORROW;
const TPL={
 sanei:{name:"店舗出荷荷札",sub:"サンエー用",cat:"ship",fav:1,icon:"store",c:"green",title:"サンエー産直農家",
  desc:"出荷日・生産者名・品名・入数・店舗名",paper:{mode:"plain",plain:"A6x4"},
  common:[{k:"出荷日",t:"date",v:D8},{k:"生産者名",t:"text",v:"徳元農園"}],
  cols:[{k:"品名",w:150},{k:"入数",w:80},{k:"店舗名",w:130}],
  show:[{k:"出荷日"},{k:"生産者名"},{k:"品名",big:1},{k:"入数"},{k:"店舗名",mid:1}],
  compact:[["品名"],["入数","店舗名"],["出荷日","生産者名"]],mini:[["品名"],["入数","店舗名"]],
  rows:[["ゴーヤー","5kg","００店",1],["ゴーヤー","5kg","０５店",1],["オクラ","3kg","００店",1],["島らっきょう","2kg","００店",1]]},
 kanehide:{name:"船便ラベル",sub:"かねひで用",cat:"ship",fav:1,icon:"ship",c:"blue",title:"かねひで　船便",
  desc:"行き先・出港日・個口（1/3 など自動）・温度帯",paper:{mode:"plain",plain:"A6x4"},req:"品名",autoSeq:"個口",
  common:[{k:"出港日",t:"date",v:D9},{k:"生産者名",t:"text",v:"徳元農園"}],
  cols:[{k:"行き先",w:130},{k:"品名",w:120},{k:"入数",w:70},{k:"個口",w:70,ph:"自動"},{k:"温度帯",t:"sel",opts:["冷蔵","常温","冷凍"],w:84}],
  show:[{k:"行き先",mid:1},{k:"品名",big:1},{k:"入数"},{k:"個口",mid:1},{k:"出港日"},{k:"生産者名"},{k:"温度帯",tag:1}],
  tags:{温度帯:["冷蔵","冷凍"]},
  compact:[["品名","個口"],["行き先","温度帯"],["入数","出港日"]],mini:[["品名","個口"],["行き先"]],
  rows:[["宮古 ００店","ゴーヤー","5kg","","冷蔵",3],["石垣 ００店","オクラ","3kg","","冷蔵",2]]},
 hokan:{name:"農家保管表示ラベル",sub:"保管・仕分け用",cat:"storage",fav:1,icon:"box",c:"brown",title:"保管仕分けラベル",
  desc:"収穫日・納品予定日・品名・入数・行き先・ラベル有無",paper:{mode:"plain",plain:"A6x4"},req:"品名",
  common:[],
  cols:[{k:"収穫日",t:"date",w:128},{k:"納品予定日",t:"date",w:128},{k:"品名",w:120},{k:"入数",w:70},{k:"行き先",w:120},{k:"ラベル",t:"sel",opts:["あり","なし"],w:80}],
  show:[{k:"品名",big:1},{k:"入数",mid:1},{k:"行き先",mid:1},{k:"収穫日"},{k:"納品予定日"},{k:"ラベル",tag:1}],
  tags:{ラベル:["あり"]},
  compact:[["品名"],["入数","行き先"],["収穫日","納品予定日","ラベル"]],mini:[["品名"],["入数","行き先"]],
  rows:[[D8,D9,"ゴーヤー","5kg","サンエー ００店","あり",1],[D8,D9,"オクラ","3kg","かねひで 宮古","なし",1],[D8,"2026-11-22","島らっきょう","2kg","直売所","あり",1]]},
 koguchi:{name:"個口・ケアマーク",cat:"ship",icon:"ship",c:"red",title:"取扱注意",
  desc:"天地無用・冷蔵・こわれもの。段ボールの側面に",paper:{mode:"sheet",sheetId:"L12-86.4x42.3"},req:"表示",
  common:[],cols:[{k:"表示",t:"sel",opts:["天地無用","要冷蔵","こわれもの","上積厳禁"],w:120},{k:"補足",w:160}],
  compact:[["表示"],["補足"]],mini:[["表示"],["補足"]],
  rows:[["天地無用","↑この面を上に",4],["要冷蔵","5℃以下で保管",4],["こわれもの","",4]]},
 price:{name:"価格シール",cat:"sales",icon:"tag",c:"orange",title:"徳元農園",
  desc:"直売所・袋詰めに。品名・価格・生産者",paper:{mode:"sheet",sheetId:"L24-66x33.9"},
  common:[{k:"生産者",t:"text",v:"徳元農園"}],cols:[{k:"品名",w:140},{k:"価格",w:80,fmt:"yen"}],
  compact:[["品名","価格"],["生産者"]],mini:[["品名","価格"],["生産者"]],
  rows:[["ゴーヤー","198",8],["オクラ","158",8],["島らっきょう","298",8]]},
 hyoji:{name:"品質表示ラベル",cat:"sales",icon:"leaf",c:"teal",title:"品質表示",
  desc:"袋詰め野菜の名称・原産地・内容量・生産者",paper:{mode:"sheet",sheetId:"L12-86.4x42.3"},req:"名称",
  common:[{k:"原産地",t:"text",v:"沖縄県糸満市"},{k:"生産者",t:"text",v:"徳元農園"}],cols:[{k:"名称",w:140},{k:"内容量",w:90}],
  compact:[["名称","内容量"],["原産地"],["生産者"]],mini:[["名称","内容量"],["原産地"]],
  rows:[["ゴーヤー","1本",6],["オクラ","100g",6]]},
 kago:{name:"カゴ番号ラベル（QR）",cat:"basket",icon:"qr",c:"purple",kind:"kago",
  desc:"番号とQRで、どの店にカゴを何個貸しているか追える",paper:{mode:"sheet",sheetId:"L12-86.4x42.3"},req:"カゴ番号",
  common:[{k:"所有者",t:"text",v:"徳元農園"}],cols:[{k:"カゴ番号",w:110},{k:"種類",t:"sel",opts:["出荷カゴ","収穫カゴ","コンテナ"],w:110}],
  rows:[["T-001","出荷カゴ",1],["T-002","出荷カゴ",1],["T-003","出荷カゴ",1],["T-004","出荷カゴ",1],["T-005","収穫カゴ",1],["T-006","収穫カゴ",1]]},
 harvest:{name:"収穫コンテナ札",cat:"storage",icon:"leaf",c:"olive",title:"収穫コンテナ",
  desc:"圃場・品目・収穫日・収穫者。畑でコンテナに差す",paper:{mode:"plain",plain:"A6x4"},req:"品目",
  common:[],cols:[{k:"圃場",w:110},{k:"品目",w:120},{k:"収穫日",t:"date",w:128},{k:"収穫者",w:100}],
  show:[{k:"品目",big:1},{k:"圃場",mid:1},{k:"収穫日"},{k:"収穫者"}],
  compact:[["品目"],["圃場","収穫日"]],mini:[["品目"],["圃場"]],
  rows:[["米須 第1ハウス","ゴーヤー",D8,"幸地",1],["米須 第2圃場","オクラ",D8,"徳元",1]]},
 pop_price:{name:"価格POP（A6）",cat:"pop",icon:"pop",c:"red",kind:"pop",
  desc:"品名・価格・ひとこと。棚の前に立てる",paper:{mode:"plain",plain:"A6x4"},
  common:[{k:"産地",t:"text",v:"糸満市産"}],cols:[{k:"ひとこと",w:130},{k:"品名",w:120},{k:"価格",w:70},{k:"単位",w:70}],
  pop:{catch:"ひとこと",title:"品名",price:"価格",unit:"単位",meta:["産地"]},
  rows:[["朝どれ！","ゴーヤー","198","1本",1],["シャキシャキ","オクラ","158","1袋",1],["香りが違う","島らっきょう","298","1束",1]]},
 pop_season:{name:"旬のおすすめPOP（A5）",cat:"pop",icon:"pop",c:"sun",kind:"pop",
  desc:"キャッチ・品名・価格・食べ方のひとこと",paper:{mode:"plain",plain:"A5x2"},
  common:[{k:"産地",t:"text",v:"沖縄県糸満市産"},{k:"生産者",t:"text",v:"徳元農園"}],
  cols:[{k:"キャッチ",w:120},{k:"品名",w:110},{k:"価格",w:70},{k:"単位",w:70},{k:"コメント",w:220}],
  pop:{catch:"キャッチ",title:"品名",price:"価格",unit:"単位",meta:["産地","生産者"],comment:"コメント"},
  rows:[["今が旬！","ゴーヤー","198","1本","苦みがやさしく、チャンプルーにぴったり。薄切りにして塩もみすると、さらに食べやすくなります。",1],["とれたて","オクラ","158","1袋","さっとゆでて、かつお節としょうゆで。ネバネバが元気のもと。",1]]},
 pop_farmer:{name:"生産者紹介POP（A4）",cat:"pop",icon:"pop",c:"green",kind:"pop",
  desc:"顔写真・名前・作っている野菜・ひとこと",paper:{mode:"plain",plain:"A4x1"},req:"生産者名",
  common:[{k:"農園名",t:"text",v:"徳元農園"},{k:"地域",t:"text",v:"沖縄県糸満市"}],
  cols:[{k:"生産者名",w:110},{k:"品目",w:160},{k:"コメント",w:240}],
  pop:{catch:"=生産者の顔が見える野菜",photo:1,title:"生産者名",sub:"品目",meta:["農園名","地域"],comment:"コメント"},
  rows:[["徳元","ゴーヤー・オクラ・島らっきょう","糸満の太陽と潮風で育てました。朝に収穫して、その日のうちにお店へ届けています。",1]]}
};
const IDEAS=[
 {cat:"ship",name:"出荷明細の控え",desc:"荷札と同時に、店舗ごとの品名・数量の一覧を1枚印刷",icon:"store"},
 {cat:"ship",name:"離島便 送り状控え",desc:"船会社・便名・ケース数を記録して保管",icon:"ship"},
 {cat:"sales",name:"生産者シール（丸）",desc:"40mm丸台紙。名前と顔イラストで袋に貼る",icon:"tag"},
 {cat:"sales",name:"お買い得・規格外シール",desc:"「わけあり」「B品」「2袋で○円」",icon:"tag"},
 {cat:"basket",name:"カゴ貸出・回収票",desc:"店舗ごとの貸出数・回収予定日。QRで記録",icon:"basket"},
 {cat:"basket",name:"カゴ置き場・棚の表示",desc:"店舗別・空カゴ・洗浄済みの置き場を示す",icon:"basket"},
 {cat:"storage",name:"予冷庫 在庫札",desc:"入庫日・数量・出荷予定。古い順に出せる",icon:"box"},
 {cat:"storage",name:"農薬・資材の保管表示",desc:"品名・使用期限・保管場所",icon:"box"},
 {cat:"pop",name:"食べ方・レシピPOP",desc:"写真と3行レシピ。QRで動画へ",icon:"pop"},
 {cat:"pop",name:"棚帯（プライスレール）",desc:"細長い帯に品名と価格を横並び",icon:"pop"}
];
for(const id in TPL){const T=TPL[id];T.id=id;Object.assign(T,COL[T.c]);T.kind=T.kind||"label";T.req=T.req||(T.cols[0]&&T.cols[0].k);T.cols.forEach(c=>c.t=c.t||"text")}

const st={view:"home",tpl:"sanei",page:0,mode:"plain",plain:"A6x4",sheetId:"L4-105x148.5",rotate:true,printer:"p1",safe:true,test:false,
  adj:{},filt:{maker:"",count:"",code:""},data:{}};
function initData(T){st.data[T.id]={common:Object.fromEntries(T.common.map(c=>[c.k,c.v])),rows:T.rows.map(r=>[...r])}}
const OVR=LS.get("sheetOverrides",{});
const HIST=LS.get("history",{});
st.adj=LS.get("adj",{});
st.printers=LS.get("printers",[{id:"p1",name:"事務所のプリンター"}]);
st.printer=LS.get("printer",st.printers[0].id);if(!st.printers.some(p=>p.id===st.printer))st.printer=st.printers[0].id;
/* 自作テンプレートを復元 */
for(const m of LS.get("mine",[])){TPL[m.id]=m}
const SAVED=LS.get("data",{});
for(const id in TPL){const T=TPL[id],sv=SAVED[id];
  if(sv&&Array.isArray(sv.rows)&&sv.rows.every(r=>Array.isArray(r)&&r.length===T.cols.length+1)){
    st.data[id]={common:{...Object.fromEntries(T.common.map(c=>[c.k,c.v])),...sv.common},rows:sv.rows};
    T.common.forEach(c=>{if(c.t==="date")st.data[id].common[c.k]=c.v});/* 日付の共通欄は毎回今日に戻す */
  }else initData(T)}
let saveT;function saveSoon(){clearTimeout(saveT);saveT=setTimeout(()=>{LS.set("data",st.data);LS.set("adj",st.adj)},300)}
function saveMine(){LS.set("mine",Object.values(TPL).filter(T=>T.cat==="mine"))}
function getSheet(id){const g=DB.find(x=>x.id===id);const o=OVR[id];if(!o)return g;
  const m={...g,...o,margin_status:"measured"};m.right=+(210-m.left-m.cols*m.cell_w-(m.cols-1)*m.gap_x).toFixed(2);return m}
const fmtDate=v=>{if(!v)return"";const[y,m,d]=v.split("-");return `${y}年${+m}月${+d}日`};
const fmtShort=v=>{if(!v)return"";const[,m,d]=v.split("-");return `${+m}/${+d}`};
const STATUS={official:"公式資料で確認",derived:"寸法から確定",estimated:"推定・要実測",measured:"実測で登録済み"};

/* ---------- data → labels ---------- */
function labels(T,D){
  const ri=T.cols.findIndex(c=>c.k===T.req),out=[],n=T.cols.length;
  D.rows.forEach(r=>{if(!String(r[ri]??"").trim())return;const cp=Math.max(1,+r[n]||1);
    for(let i=0;i<cp;i++){const o={};T.cols.forEach((c,j)=>o[c.k]=r[j]);if(T.autoSeq&&!String(o[T.autoSeq]||"").trim())o[T.autoSeq]=`${i+1}/${cp}`;out.push(o)}});
  return out;
}
function val(T,D,o,k,short){
  const cm=T.common.find(x=>x.k===k),c=T.cols.find(x=>x.k===k);
  let v=cm?D.common[k]:(o?o[k]:"");const t=cm?cm.t:c&&c.t;
  if(t==="date")return short?fmtShort(v):fmtDate(v);
  if(c&&c.fmt==="yen"&&v)return v+"円";
  return v??"";
}
const tagCls=(T,k,v)=>T.tags&&T.tags[k]?(T.tags[k].includes(v)?"on":"off"):"";

/* ---------- renderers ---------- */
qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];
const QRC=new Map();
function fakeQR(t){t=String(t||"-");if(QRC.has(t))return QRC.get(t);
  let q;try{q=qrcode(0,"M");q.addData(t);q.make()}catch(e){return ""}
  const n=q.getModuleCount();let d="";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;
  const svg=`<svg viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="QRコード ${esc(t)}"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  QRC.set(t,svg);return svg}
function labelInner(T,D,o,cell){
  const sty=`--ac:${T.ac};--ac-soft:${T.soft};--ac-line:${T.line}`;
  if(T.kind==="free")return freeInner(T.design,o?(k=>val(T,D,o,k)):null,sty);
  if(!o)return `<div style="${sty}"></div>`;
  if(T.kind==="pop"){const p=T.pop,g=k=>k&&k[0]==="="?k.slice(1):val(T,D,o,k);
    return `<div class="P" style="${sty}">${p.catch?`<div class="catch">${esc(g(p.catch))}</div>`:""}${p.photo?`<div class="photo">写真をここに</div>`:""}
      <div class="title">${esc(g(p.title))}</div>${p.sub?`<div class="sub">${esc(g(p.sub))}</div>`:""}
      ${p.price&&g(p.price)?`<div class="price"><b>${esc(g(p.price))}</b><small>円${p.unit?"／"+esc(g(p.unit)):""}</small></div>`:""}
      ${p.meta?`<div class="meta">${p.meta.map(m=>esc(g(m))).join("　")}</div>`:""}
      ${p.comment&&cell.h>120?`<div class="comment">${esc(g(p.comment))}</div>`:""}</div>`}
  if(T.kind==="kago"){return `<div class="K" style="${sty}"><div><div class="no">${esc(o["カゴ番号"])}</div><div class="meta"><span>${esc(o["種類"])}</span><em>${esc(val(T,D,o,"所有者"))}</em></div></div><div class="qr">${fakeQR(o["カゴ番号"])}</div></div>`}
  if(T.show&&cell.h>=75&&cell.w>=100){
    const rows=T.show.map(s=>{const v=val(T,D,o,s.k);let cls="v"+(s.big?" big":"")+(s.mid?" mid":"");if(s.tag&&v)cls+=" "+tagCls(T,s.k,v);
      return `<div class="r"><div class="k">${s.k}</div><div class="${cls}">${esc(v)}</div></div>`}).join("");
    return `<div class="L" style="${sty};--n:${T.show.length}"><div class="hd">${esc(T.title)}</div>${rows}</div>`;
  }
  const mini=cell.h<36,lines=mini?T.mini:T.compact,hd=!mini&&T.title;
  const fr=mini?["58fr","42fr"]:["40fr",...lines.slice(1).map(()=>"30fr")];
  const html=lines.map((ln,i)=>{const big=i===0;
    const fs=big?(mini?"min(40cqh,13cqw)":"min(26cqh,12cqw)"):(mini?"min(24cqh,7.5cqw)":"min(15cqh,5.6cqw)");
    return `<div class="ln${big?" big":""}" style="--fs:${fs}">`+ln.map(k=>{const v=val(T,D,o,k,!big&&ln.length>2),tc=tagCls(T,k,v);
      if(tc)return `<span><small>${k}</small><b class="${tc}">${esc(v)}</b></span>`;
      return big?`<span>${esc(v)}</span>`:`<span><small>${k}</small>${esc(v)}</span>`}).join("")+`</div>`}).join("");
  return `<div class="C" style="${sty};--rows:${hd?"16cqh ":""}${fr.join(" ")}">${hd?`<div class="hd">${esc(T.title)}</div>`:""}${html}</div>`;
}
function elHTML(e,W,H,txt,extra=""){
  const pos=`left:${e.x/W*100}%;top:${e.y/H*100}%;width:${e.w/W*100}%;height:${e.h/H*100}%;`;
  if(e.type==="rect"||e.type==="line")return `<div class="fe" ${extra} style="${pos}background:${e.bg};border-radius:${(e.r||0)/H*100}cqh"></div>`;
  if(e.type==="circle")return `<div class="fe" ${extra} style="${pos}background:${e.bg};border-radius:50%;justify-content:center;color:${e.color};font-size:${e.fs/H*100}cqh;font-weight:900">${esc(txt)}</div>`;
  if(e.type==="qr")return `<div class="fe" ${extra} style="${pos}">${fakeQR(txt)}</div>`;
  const jc={left:"flex-start",center:"center",right:"flex-end"}[e.align||"left"];
  return `<div class="fe" ${extra} style="${pos}justify-content:${jc};font-size:${e.fs/H*100}cqh;font-weight:${e.bold?900:500};color:${e.color};${e.bg?`background:${e.bg};`:""}">${esc(txt)}</div>`;
}
function elText(e,get,keys){if(e.type==="field"||(e.type==="qr"&&e.field))return keys?`{${e.field}}`:(get?get(e.field):"");return e.text||""}
function freeInner(d,get,sty,keys){return `<div class="F" style="${sty}">${d.els.map(e=>elHTML(e,d.W,d.H,elText(e,get,keys))).join("")}</div>`}

/* ---------- geometry ---------- */
function geometry(){
  if(st.mode==="plain"){const P=PLAIN[st.plain];return {pw:P.pw,ph:P.ph,cut:true,cells:P.at.map(([x,y])=>({x,y,w:P.w,h:P.h}))}}
  const g=getSheet(st.sheetId);let cells=[];
  for(let r=0;r<g.rows;r++)for(let c=0;c<g.cols;c++)cells.push({x:g.left+c*(g.cell_w+g.gap_x),y:g.top+r*(g.cell_h+g.gap_y),w:g.cell_w,h:g.cell_h});
  if(!st.rotate)return {pw:210,ph:297,cells,round:g.corner_r};
  cells=cells.map(c=>({x:c.y,y:210-(c.x+c.w),w:c.h,h:c.w})).sort((a,b)=>a.y-b.y||a.x-b.x);
  return {pw:297,ph:210,cells,round:g.corner_r};
}
const autoRotate=g=>g.cell_w>g.cell_h?false:g.cell_h>=100;
function cellOf(T){if(T.kind==="free")return {w:T.design.W,h:T.design.H};
  if(T.paper.mode==="plain"){const P=PLAIN[T.paper.plain];return {w:P.w,h:P.h}}
  const g=getSheet(T.paper.sheetId),r=T.paper.rotate??autoRotate(g);return r?{w:g.cell_h,h:g.cell_w}:{w:g.cell_w,h:g.cell_h}}
function thumbHTML(T,mw,mh){const c=cellOf(T),k=Math.min(mw/c.w,mh/c.h),D=st.data[T.id];
  return `<div class="cell tc" style="width:${c.w*k}px;height:${c.h*k}px">${labelInner(T,D,labels(T,D)[0]||null,c)}</div>`}
const paperName=T=>T.kind==="free"?T.paperLabel:T.paper.mode==="plain"?"普通紙 "+PLAIN[T.paper.plain].name:(()=>{const g=DB.find(x=>x.id===T.paper.sheetId);return `シール台紙 ${g.count}面`})();

/* ---------- home ---------- */
function renderHome(){
  $("dIcon").innerHTML=ic("pen");
  $("favs").innerHTML=Object.values(TPL).filter(T=>T.fav).map(T=>`<button class="fav" data-open="${T.id}" style="--ac:${T.ac};--soft:${T.soft}">
    <div class="top"><div class="bigicon">${ic(T.icon)}</div><div><b>${T.name}</b><small>${T.sub}</small></div></div>
    <p class="desc">${T.desc}　／　${paperName(T)}</p>
    <div class="tbox">${thumbHTML(T,300,170)}</div><span class="go">入力して印刷する ›</span></button>`).join("");
  const card=T=>`<button class="tcard" data-open="${T.id}" style="--ac:${T.ac};--soft:${T.soft}"><div class="tbox">${thumbHTML(T,186,118)}</div>
    <b>${T.name}${T.sub?`（${T.sub}）`:""}</b><p>${T.desc}</p><div class="chips">${T.fav?`<span class="chip fav">よく使う</span>`:""}<span class="chip">${paperName(T)}</span></div></button>`;
  $("cats").innerHTML=CATS.map(C=>{const cc=COL[C.c];
    const items=Object.values(TPL).filter(T=>T.cat===C.id).map(card).join("")+
      IDEAS.filter(i=>i.cat===C.id).map(i=>`<button class="tcard idea" data-idea="${esc(i.name)}" style="--ac:${cc.ac}"><div class="tbox">${ic(i.icon)}</div><b>${i.name}</b><p>${i.desc}</p><div class="chips"><span class="chip idea">追加予定</span></div></button>`).join("");
    return `<section class="cat"><h3><span class="ci" style="background:${cc.ac}">${ic(C.icon)}</span>${C.name}<small>${C.note}</small></h3><div class="tgrid">${items}</div></section>`}).join("");
  const mine=Object.values(TPL).filter(T=>T.cat==="mine");
  $("mineWrap").hidden=!mine.length;$("mine").innerHTML=mine.map(card).join("");
  document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openTpl(b.dataset.open));
  document.querySelectorAll("[data-idea]").forEach(b=>b.onclick=()=>toast(`「${b.dataset.idea}」は追加予定です。今すぐ必要なら「自由設計」で作れます`));
}
function showView(v){st.view=v;$("vHome").hidden=v!=="home";$("vEdit").hidden=v!=="edit";$("vDesign").hidden=v!=="design";
  $("navHome").setAttribute("aria-pressed",v!=="design");$("navDesign").setAttribute("aria-pressed",v==="design");
  if(v==="home")renderHome();if(v!=="edit"){document.documentElement.style.setProperty("--accent","#2b6f6a");document.documentElement.style.setProperty("--accent-soft","#dff1ef")}if(v==="design")renderDesign();window.scrollTo(0,0)}
function openTpl(id){const T=TPL[id];st.tpl=id;st.page=0;
  st.mode=T.paper.mode;st.plain=T.paper.plain||"A6x4";if(T.paper.sheetId){st.sheetId=T.paper.sheetId;st.rotate=T.paper.rotate??autoRotate(DB.find(x=>x.id===st.sheetId))}
  $("eIcon").innerHTML=ic(T.icon);$("eIcon").style.background=T.ac;$("eName").textContent=T.name+(T.sub?`（${T.sub}）`:"");$("eDesc").textContent=T.desc;
  showView("edit");setMode(st.mode);renderEntry()}

/* ---------- edit ---------- */
const adjKey=()=>st.printer+"|"+(st.mode==="plain"?"plain-"+st.plain:st.sheetId+(st.rotate?"-r":""));
/* この用紙だけの微調整（台紙の切れ目とのずれ）。旧版の拡大率(sc)は位置合わせへ移行したので捨てる */
const getAdj=()=>{const a=st.adj[adjKey()]||(st.adj[adjKey()]={dx:0,dy:0});if("sc" in a){delete a.sc;a.legacy=1}return a};
/* ---------- かんたん位置合わせ（プリンター×用紙の向きごと） ----------
   実際の印字位置 X = a*x + b（x は画面上の設計位置）を測って求め、
   印刷時に x' = k*x + t（k=1/a, t=-b/a）へ変換して打ち消す。
   m は用紙の端から印字できない幅（実寸mm）。 */
const CAL=LS.get("cal",{});
const DEFM={t:5,r:5,b:5,l:5};
const calKey=G=>st.printer+"|"+(G.pw>G.ph?"L":"P");
function getCal(G){const c=CAL[calKey(G)];return c||{kx:1,ky:1,tx:0,ty:0,m:{...DEFM},none:true}}
function printXf(G){const c=getCal(G),a=getAdj();return {kx:c.kx,ky:c.ky,tx:c.tx+c.kx*a.dx,ty:c.ty+c.ky*a.dy}}
/* 設計座標での「印字できる範囲」 */
function printable(G){const c=getCal(G),a=getAdj(),m=c.m;
  return {x0:m.l-a.dx,y0:m.t-a.dy,x1:G.pw-m.r-a.dx,y1:G.ph-m.b-a.dy}}
/* 1枚分のラベル。外枠（切り取り線・台紙の位置）はそのまま、中身だけ印字できる範囲に収める */
function cellHTML(T,D,o,c,G,cls,rr){
  let x0=c.x,y0=c.y,x1=c.x+c.w,y1=c.y+c.h;
  if(st.fitSafe){const P=printable(G),pad=.4;
    x0=Math.max(x0,P.x0+pad);y0=Math.max(y0,P.y0+pad);x1=Math.min(x1,P.x1-pad);y1=Math.min(y1,P.y1-pad);
    if(x1-x0<c.w*.4||y1-y0<c.h*.4){x0=c.x;y0=c.y;x1=c.x+c.w;y1=c.y+c.h}}
  const iw=+(x1-x0).toFixed(2),ih=+(y1-y0).toFixed(2);
  return `<div class="cell${cls}" style="left:${c.x}mm;top:${c.y}mm;width:${c.w}mm;height:${c.h}mm;${rr}"><div class="ci" style="left:${(x0-c.x).toFixed(2)}mm;top:${(y0-c.y).toFixed(2)}mm;width:${iw}mm;height:${ih}mm">${o?labelInner(T,D,o,{w:iw,h:ih}):""}</div></div>`}
function renderCalSummary(G){const c=getCal(G),n=v=>(+v).toFixed(1),pr=st.printers.find(p=>p.id===st.printer);
  const ori=G.pw>G.ph?"横向き":"縦向き";
  $("calSummary").className="calbox"+(c.none?" none":"");
  $("calSummary").innerHTML=c.none?`<b>${esc(pr?pr.name:"")}・${ori}</b>はまだ位置合わせしていません。いまは紙の端から5mmを避けて印刷します。`:
    `<b>${esc(pr?pr.name:"")}・${ori}</b>：位置合わせ済み（${c.date}）<br>プリンターの縮み 横<b>${(100/c.kx).toFixed(1)}%</b> 縦<b>${(100/c.ky).toFixed(1)}%</b> を自動で補正<br>印字できない幅 上<b>${n(c.m.t)}</b> 下<b>${n(c.m.b)}</b> 左<b>${n(c.m.l)}</b> 右<b>${n(c.m.r)}</b> mm`}
function renderEntry(){
  const T=TPL[st.tpl],D=st.data[st.tpl];
  document.documentElement.style.setProperty("--accent",T.ac);document.documentElement.style.setProperty("--accent-soft",T.soft);
  $("common").style.display=T.common.length?"flex":"none";
  $("common").innerHTML=T.common.map((c,i)=>`<label for="cm${i}">${c.k}（全部に共通）<input id="cm${i}" type="${c.t}" value="${esc(D.common[c.k])}"></label>`).join("");
  T.common.forEach((c,i)=>$("cm"+i).addEventListener("input",e=>{D.common[c.k]=e.target.value;renderPreview()}));
  $("thead").innerHTML="<tr><th></th>"+T.cols.map(c=>`<th>${c.k}</th>`).join("")+`<th>${T.autoSeq?"個口数":"枚数"}</th><th></th></tr>`;
  $("tbody").innerHTML=D.rows.map((r,i)=>`<tr><td class="n">${i+1}</td>`+T.cols.map((c,j)=>{
    if(c.t==="sel")return `<td style="min-width:${c.w}px"><select data-i="${i}" data-j="${j}" aria-label="${c.k} ${i+1}行目">${c.opts.map(o=>`<option${r[j]===o?" selected":""}>${o}</option>`).join("")}</select></td>`;
    return `<td style="min-width:${c.w}px"><input type="${c.t}" data-i="${i}" data-j="${j}" value="${esc(r[j])}" placeholder="${c.ph||""}"${c.t==="text"?` list="dl${j}"`:""} aria-label="${c.k} ${i+1}行目"></td>`}).join("")+
    `<td class="copies"><input type="number" min="1" max="99" data-i="${i}" data-j="${T.cols.length}" value="${r[T.cols.length]}" aria-label="枚数 ${i+1}行目"></td><td><button class="x" data-del="${i}" aria-label="${i+1}行目を削除">×</button></td></tr>`).join("");
  $("tbody").querySelectorAll("input,select").forEach(el=>el.addEventListener("input",e=>{
    const{i,j}=e.target.dataset;D.rows[+i][+j]=(+j===T.cols.length)?Math.max(1,+e.target.value||1):e.target.value;renderPreview()}));
  const H=HIST[T.id]||{};
  $("lists").innerHTML=T.cols.map((c,j)=>`<datalist id="dl${j}">${(H[c.k]||[]).map(v=>`<option value="${esc(v)}">`).join("")}</datalist>`).join("");
  $("tbody").querySelectorAll("input[type=text]").forEach(el=>el.addEventListener("change",e=>remember(T,T.cols[+e.target.dataset.j].k,e.target.value)));
  $("tbody").querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click",()=>{D.rows.splice(+b.dataset.del,1);renderEntry();renderPreview()}));
  $("autonote").textContent=T.autoSeq?"個口を空欄にすると「1/3・2/3・3/3」と自動で番号を振ります。":"";
  $("toDesign").hidden=T.kind!=="free";$("delTpl").hidden=T.cat!=="mine";
  renderPreview();
}
function fit(){const G=geometry(),w=$("stage").clientWidth-28,px=3.7795,k=Math.min(1.6,w/(G.pw*px),G.ph>G.pw?560/(G.ph*px):9);
  $("sheet").style.width=G.pw+"mm";$("sheet").style.height=G.ph+"mm";
  $("sheet").style.transform=`scale(${k})`;$("scaler").style.width=G.pw*px*k+"px";$("scaler").style.height=G.ph*px*k+"px"}
function renderPreview(){
  const T=TPL[st.tpl],D=st.data[st.tpl],L=labels(T,D),G=geometry(),per=G.cells.length,pages=Math.max(1,Math.ceil(L.length/per));
  st.page=Math.min(st.page,pages-1);
  const a=getAdj();$("grid").style.transform=`translate(${a.dx}mm,${a.dy}mm)`;
  const rr=G.round?"border-radius:3mm;":"";
  const die=st.mode==="sheet"?G.cells.map(c=>`<div class="die" style="left:${c.x}mm;top:${c.y}mm;width:${c.w}mm;height:${c.h}mm;${rr}"></div>`).join(""):"";
  $("grid").innerHTML=G.cells.map((c,i)=>cellHTML(T,D,L[st.page*per+i]||null,c,G,G.cut?" cut":"",rr)).join("")+die;
  const cal=getCal(G),m=cal.m,sf=$("safe");
  sf.style.display=st.safe?"block":"none";
  Object.assign(sf.style,{left:m.l+"mm",top:m.t+"mm",width:(G.pw-m.l-m.r)+"mm",height:(G.ph-m.t-m.b)+"mm"});
  sf.innerHTML=`<em>印字できる範囲（${cal.none?"目安：端から5mm":"位置合わせで測った値"}）</em>`;
  renderCalSummary(G);
  $("cnt").textContent=L.length;$("pgs").textContent=L.length?pages:0;
  $("pageInfo").textContent=`${st.page+1} / ${pages}`;
  $("perPage").textContent=`1ページ ${per}枚・${G.pw>G.ph?"横向き":"縦向き"}`;
  $("mPlain").textContent=`普通紙 A4（${PLAIN[st.plain].name}）`;
  $("dx").value=a.dx;$("dy").value=a.dy;
  renderDetail();fit();saveSoon();
}
function remember(T,k,v){v=String(v||"").trim();if(!v)return;const H=HIST[T.id]||(HIST[T.id]={}),a=H[k]||(H[k]=[]);
  const i=a.indexOf(v);if(i>=0)a.splice(i,1);a.unshift(v);a.length=Math.min(a.length,40);LS.set("history",HIST)}
const MAKERS=[...new Set(DB.flatMap(g=>Object.keys(g.codes)))];
const COUNTS=[...new Set(DB.map(g=>g.count))].sort((a,b)=>a-b);
$("fMaker").innerHTML=`<option value="">すべて</option>`+MAKERS.map(m=>`<option>${m}</option>`).join("");
$("fCount").innerHTML=`<option value="">すべて</option>`+COUNTS.map(c=>`<option value="${c}">${c}面</option>`).join("");
function thumb(g){const k=40/297;let h="";for(let r=0;r<g.rows;r++)for(let c=0;c<g.cols;c++)
  h+=`<i style="left:${(g.left+c*(g.cell_w+g.gap_x))*k}px;top:${(g.top+r*(g.cell_h+g.gap_y))*k}px;width:${g.cell_w*k}px;height:${g.cell_h*k}px"></i>`;
  return `<div class="thumb" style="width:${210*k}px">${h}</div>`}
function renderList(){
  const q=st.filt.code.trim().replace(/\s/g,"").toUpperCase();
  const hit=DB.filter(g=>(!st.filt.count||g.count==st.filt.count)&&(!st.filt.maker||g.codes[st.filt.maker])&&(!q||Object.values(g.codes).flat().some(c=>c.toUpperCase().includes(q))));
  if(!hit.length){$("sheetList").innerHTML=`<div class="empty-msg">該当する台紙がありません。品番が見つからない場合は、本番アプリで寸法を入力して登録できます。</div>`;return}
  $("sheetList").innerHTML=hit.map(g=>{const ms=st.filt.maker?{[st.filt.maker]:g.codes[st.filt.maker]}:g.codes;
    const names=Object.entries(ms).map(([m,cs])=>{let s=cs;if(q){const f=cs.filter(c=>c.toUpperCase().includes(q));if(f.length)s=f}return `${m} ${s.slice(0,3).join("・")}${cs.length>3?` ほか${cs.length-3}`:""}`}).join("／");
    return `<label><input type="radio" name="sheet" value="${g.id}"${g.id===st.sheetId?" checked":""}>${thumb(g)}<span class="si"><b>${g.count}面（${g.cols}列×${g.rows}段） ${g.cell_w}×${g.cell_h}mm</b><span title="${esc(names)}">${esc(names)}</span></span><span class="pill ${g.margin_status}">${STATUS[g.margin_status]}</span></label>`}).join("");
  $("sheetList").querySelectorAll("input").forEach(r=>r.addEventListener("change",()=>{st.sheetId=r.value;st.rotate=autoRotate(DB.find(x=>x.id===r.value));st.page=0;renderPreview()}));
}
function renderDetail(){
  if(st.mode==="plain"){const P=PLAIN[st.plain];$("detail").innerHTML=`<dl><div class="row"><dt>用紙</dt><dd>A4普通紙</dd></div><div class="row"><dt>配置</dt><dd>${P.name}（${P.w}×${P.h}mm）</dd></div><div class="row"><dt>切り取り</dt><dd>点線ではさみ・カッター</dd></div></dl>
    <span style="margin-left:auto">${Object.entries(PLAIN).map(([k,p])=>`<button class="btn" data-plain="${k}" style="padding:3px 10px;font-size:12px;${k===st.plain?"background:var(--accent-soft);font-weight:700":""}">${p.name}</button>`).join(" ")}</span>`;
    $("detail").querySelectorAll("[data-plain]").forEach(b=>b.onclick=()=>{st.plain=b.dataset.plain;st.page=0;renderPreview()});return}
  const g=getSheet(st.sheetId);
  $("detail").innerHTML=`<dl><div class="row"><dt>ラベル</dt><dd>${g.cell_w}×${g.cell_h}mm</dd></div><div class="row"><dt>上余白</dt><dd>${g.top}</dd></div><div class="row"><dt>左余白</dt><dd>${g.left}</dd></div><div class="row"><dt>列間</dt><dd>${g.gap_x}</dd></div><div class="row"><dt>段間</dt><dd>${g.gap_y}</dd></div></dl>
    <span class="pill ${g.margin_status}">${STATUS[g.margin_status]}</span>
    <label class="chk" style="margin:0"><input type="checkbox" id="rot"${st.rotate?" checked":""}> 用紙を横向きで使う</label>
    <button class="btn" id="measBtn" style="padding:3px 10px;font-size:12px">実測した余白を登録</button>
    <span style="flex-basis:100%;color:var(--sub)">${esc(g.note||"")} 出典：<a href="${g.source_url}" target="_blank" rel="noopener">${esc(g.source)}</a></span>
    <div id="meas" hidden style="flex-basis:100%"><div class="four" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
      ${["top","left","gap_x","gap_y"].map(p=>`<label style="display:flex;flex-direction:column;font-size:12px;color:var(--sub)">${{top:"上余白",left:"左余白",gap_x:"列間",gap_y:"段間"}[p]}<input type="number" step="0.1" id="m_${p}" value="${g[p]}"></label>`).join("")}</div>
      <div class="rowbtns"><button class="btn primary" id="measSave">この値で保存</button>${OVR[g.id]?`<button class="btn" id="measReset">元の値に戻す</button>`:""}</div></div>`;
  $("rot").onchange=e=>{st.rotate=e.target.checked;st.page=0;renderPreview()};
  $("measBtn").onclick=()=>{$("meas").hidden=!$("meas").hidden};
  $("measSave").onclick=()=>{OVR[g.id]=Object.fromEntries(["top","left","gap_x","gap_y"].map(p=>[p,+$("m_"+p).value||0]));LS.set("sheetOverrides",OVR);toast("実測値を保存しました");renderPreview();if(st.mode==="sheet")renderList()};
  if($("measReset"))$("measReset").onclick=()=>{delete OVR[g.id];LS.set("sheetOverrides",OVR);toast("元の値に戻しました");renderPreview();renderList()};
}
function setMode(m){st.mode=m;st.page=0;$("mPlain").setAttribute("aria-pressed",m==="plain");$("mSheet").setAttribute("aria-pressed",m==="sheet");
  $("sheetPick").hidden=m!=="sheet";if(m==="sheet")renderList();renderPreview()}

/* ---------- free design ---------- */
const SIZES=[
 {id:"A6",name:"A6横 148.5×105（普通紙4面）",W:148.5,H:105,paper:{mode:"plain",plain:"A6x4"},label:"普通紙 A6横×4"},
 {id:"A5",name:"A5縦 148.5×210（POP向け）",W:148.5,H:210,paper:{mode:"plain",plain:"A5x2"},label:"普通紙 A5縦×2"},
 {id:"S10",name:"台紙10面 86.4×50.8",W:86.4,H:50.8,paper:{mode:"sheet",sheetId:"L10-86.4x50.8-a"},label:"シール台紙 10面"},
 {id:"S12",name:"台紙12面 86.4×42.3",W:86.4,H:42.3,paper:{mode:"sheet",sheetId:"L12-86.4x42.3"},label:"シール台紙 12面"},
 {id:"S24",name:"台紙24面 66×33.9",W:66,H:33.9,paper:{mode:"sheet",sheetId:"L24-66x33.9"},label:"シール台紙 24面"}];
const ds={size:"A6",sel:2,keys:false,name:"徳元農園 とれたて便",
  sample:{品名:"ゴーヤー",入数:"5kg",行き先:"サンエー ００店"},
  d:{W:148.5,H:105,els:[
   {type:"rect",x:0,y:0,w:148.5,h:20,bg:"#2b6f6a"},
   {type:"text",x:7,y:3,w:110,h:14,text:"徳元農園　とれたて便",fs:8,bold:1,color:"#ffffff",align:"left"},
   {type:"field",field:"品名",x:7,y:25,w:94,h:30,fs:20,bold:1,color:"#1c2420",align:"left"},
   {type:"field",field:"入数",x:7,y:56,w:60,h:14,fs:9,bold:0,color:"#1c2420",align:"left"},
   {type:"line",x:7,y:73,w:94,h:.6,bg:"#2b6f6a"},
   {type:"text",x:7,y:76,w:94,h:11,text:"沖縄県糸満市産",fs:6,bold:0,color:"#555555",align:"left"},
   {type:"field",field:"行き先",x:7,y:88,w:94,h:12,fs:7,bold:1,color:"#2b6f6a",align:"left"},
   {type:"circle",x:118,y:24,w:24,h:24,bg:"#c22a1d",text:"朝どれ",fs:4.6,color:"#ffffff"},
   {type:"qr",field:"品名",x:110,y:62,w:32,h:32}]}};
const TYPENAME={text:"文字",field:"入力項目",rect:"帯・四角",qr:"QRコード",line:"線",circle:"丸・マーク"};
let dk=1;
function renderDesign(){
  $("dSize").innerHTML=SIZES.map(s=>`<option value="${s.id}"${s.id===ds.size?" selected":""}>${s.name}</option>`).join("");
  $("dName").value=ds.name;
  const d=ds.d,box=$("dstage"),aw=box.clientWidth-48,k=Math.min(aw/d.W,460/d.H,5);dk=k;
  const cv=$("dcanvas");cv.style.width=d.W*k+"px";cv.style.height=d.H*k+"px";
  const get=f=>ds.sample[f]??f;
  cv.innerHTML=d.els.map((e,i)=>elHTML(e,d.W,d.H,elText(e,get,ds.keys),`data-i="${i}"`)).join("");
  const sel=cv.querySelector(`[data-i="${ds.sel}"]`);if(sel){sel.classList.add("sel");sel.insertAdjacentHTML("beforeend",`<span class="grip" data-grip="1"></span>`)}
  $("ellist").innerHTML=d.els.map((e,i)=>`<button data-pick="${i}" aria-pressed="${i===ds.sel}">${esc(TYPENAME[e.type])}<em>${esc(e.type==="field"||e.type==="qr"?e.field||e.text:e.text||"")}</em></button>`).reverse().join("");
  $("ellist").querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{ds.sel=+b.dataset.pick;renderDesign()});
  renderProps();
}
function renderProps(){
  const e=ds.d.els[ds.sel],P=$("props");
  if(!e){P.innerHTML=`<h2>設定</h2><p class="none">キャンバスの部品を押すと、ここで文字・色・大きさを変えられます。</p>`;return}
  const n=v=>Math.round(v*10)/10;
  let h=`<h2>${TYPENAME[e.type]}の設定</h2><p class="hint">数値はmm。キャンバスでドラッグしても変えられます。</p>`;
  if(e.type==="text"||e.type==="circle")h+=`<label for="pText">文字<input id="pText" type="text" value="${esc(e.text)}"></label>`;
  if(e.type==="field"||e.type==="qr")h+=`<label for="pField">入力項目の名前（入力表の列になります）<input id="pField" type="text" value="${esc(e.field||"")}"></label>`+
    `<label for="pSample">見本の文字<input id="pSample" type="text" value="${esc(ds.sample[e.field]||"")}"></label>`;
  if(["text","field","circle"].includes(e.type))h+=`<label for="pFs">文字の大きさ ${n(e.fs)}mm<input id="pFs" type="range" min="2" max="40" step="0.5" value="${e.fs}"></label>`;
  if(e.type==="text"||e.type==="field")h+=`<div class="row"><div class="seg" role="group" aria-label="揃え">${["left","center","right"].map(a=>`<button data-al="${a}" aria-pressed="${(e.align||"left")===a}">${{left:"左",center:"中央",right:"右"}[a]}</button>`).join("")}</div>
    <label class="chk" style="margin:0;flex-direction:row;color:var(--ink)"><input type="checkbox" id="pBold"${e.bold?" checked":""}>太字</label></div>`;
  h+=`<div class="two">${e.color!==undefined?`<label for="pColor">文字の色<input id="pColor" type="color" value="${e.color}"></label>`:""}${e.bg!==undefined||e.type==="text"||e.type==="field"?`<label for="pBg">塗りの色<input id="pBg" type="color" value="${e.bg||"#ffffff"}"></label>`:""}</div>`;
  h+=`<div class="four">${["x","y","w","h"].map(p=>`<label for="p_${p}">${{x:"左",y:"上",w:"幅",h:"高さ"}[p]}<input id="p_${p}" type="number" step="0.5" value="${n(e[p])}"></label>`).join("")}</div>
    <div class="row"><button class="btn" id="pUp">前面へ</button><button class="btn" id="pDown">背面へ</button><button class="btn" id="pDup">複製</button><button class="btn" id="pDel" style="color:#a33">削除</button></div>`;
  P.innerHTML=h;
  const up=()=>renderDesign();
  const bind=(id,fn)=>{const el=$(id);if(el)el.addEventListener("input",ev=>{fn(ev.target);up()})};
  bind("pText",t=>e.text=t.value);bind("pField",t=>{const old=e.field;e.field=t.value;if(ds.sample[old]!==undefined&&ds.sample[t.value]===undefined)ds.sample[t.value]=ds.sample[old]});
  bind("pSample",t=>ds.sample[e.field]=t.value);bind("pFs",t=>e.fs=+t.value);bind("pBold",t=>e.bold=t.checked?1:0);
  bind("pColor",t=>e.color=t.value);bind("pBg",t=>e.bg=t.value);
  ["x","y","w","h"].forEach(p=>bind("p_"+p,t=>e[p]=+t.value||0));
  P.querySelectorAll("[data-al]").forEach(b=>b.onclick=()=>{e.align=b.dataset.al;up()});
  const els=ds.d.els,i=ds.sel;
  $("pUp").onclick=()=>{if(i<els.length-1){[els[i],els[i+1]]=[els[i+1],els[i]];ds.sel=i+1;up()}};
  $("pDown").onclick=()=>{if(i>0){[els[i],els[i-1]]=[els[i-1],els[i]];ds.sel=i-1;up()}};
  $("pDup").onclick=()=>{els.push({...e,x:e.x+4,y:e.y+4});ds.sel=els.length-1;up()};
  $("pDel").onclick=()=>{els.splice(i,1);ds.sel=-1;up()};
}
let drag=null;
$("dcanvas").addEventListener("pointerdown",ev=>{const t=ev.target.closest("[data-i]");if(!t){ds.sel=-1;renderDesign();return}
  const i=+t.dataset.i,e=ds.d.els[i];ds.sel=i;drag={e,grip:!!ev.target.dataset.grip,sx:ev.clientX,sy:ev.clientY,ox:e.x,oy:e.y,ow:e.w,oh:e.h};ev.preventDefault();renderDesign()});
window.addEventListener("pointermove",ev=>{if(!drag)return;const dx=(ev.clientX-drag.sx)/dk,dy=(ev.clientY-drag.sy)/dk,s=v=>Math.round(v*2)/2,e=drag.e;
  if(drag.grip){e.w=Math.max(2,s(drag.ow+dx));e.h=Math.max(.5,s(drag.oh+dy));if(e.type==="qr"||e.type==="circle")e.h=e.w}
  else{e.x=s(drag.ox+dx);e.y=s(drag.oy+dy)}renderDesign()});
window.addEventListener("pointerup",()=>drag=null);
document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const d=ds.d,t=b.dataset.add,cx=d.W/2,cy=d.H/2,u=Math.min(d.W,d.H)/105;
  const e={text:{type:"text",text:"文字を入力",fs:7*u,bold:0,color:"#1c2420",align:"left",w:60*u,h:12*u},
    field:{type:"field",field:"項目"+(d.els.filter(x=>x.type==="field").length+1),fs:9*u,bold:1,color:"#1c2420",align:"left",w:60*u,h:14*u},
    rect:{type:"rect",bg:"#2b6f6a",w:50*u,h:14*u,r:2*u},qr:{type:"qr",field:"品名",w:28*u,h:28*u},
    line:{type:"line",bg:"#1c2420",w:60*u,h:.6},circle:{type:"circle",bg:"#c22a1d",text:"新鮮",fs:5*u,color:"#ffffff",w:22*u,h:22*u}}[t];
  e.x=Math.round((cx-e.w/2)*2)/2;e.y=Math.round((cy-e.h/2)*2)/2;if(t==="field")ds.sample[e.field]="見本";d.els.push(e);ds.sel=d.els.length-1;renderDesign()});
$("dSize").onchange=ev=>{const S=SIZES.find(s=>s.id===ev.target.value),d=ds.d,kx=S.W/d.W,ky=S.H/d.H,kf=Math.min(kx,ky);
  d.els.forEach(e=>{e.x*=kx;e.y*=ky;e.w*=kx;e.h=e.type==="line"?e.h:e.h*ky;if(e.fs)e.fs*=kf;if(e.type==="qr"||e.type==="circle"){e.w=e.h=Math.min(e.w,e.h)}});
  d.W=S.W;d.H=S.H;ds.size=S.id;renderDesign()};
$("showSample").onclick=()=>{ds.keys=false;$("showSample").setAttribute("aria-pressed",true);$("showKeys").setAttribute("aria-pressed",false);renderDesign()};
$("showKeys").onclick=()=>{ds.keys=true;$("showSample").setAttribute("aria-pressed",false);$("showKeys").setAttribute("aria-pressed",true);renderDesign()};
$("dName").oninput=e=>ds.name=e.target.value;
$("saveTpl").onclick=()=>{const S=SIZES.find(s=>s.id===ds.size),fields=[...new Set(ds.d.els.filter(e=>(e.type==="field"||e.type==="qr")&&e.field).map(e=>e.field))];
  if(!fields.length){toast("入力項目を1つ以上置いてください（入力表の列になります）");return}
  const id=ds.editing||("my"+Date.now().toString(36)),design=JSON.parse(JSON.stringify(ds.d));
  const prev=TPL[id];
  TPL[id]={id,name:ds.name||"自作ラベル",cat:"mine",icon:"pen",kind:"free",...COL.teal,ac:"#2b6f6a",design,paper:S.paper,paperLabel:S.label,
    desc:"自由設計：項目 "+fields.join("・"),common:[],cols:fields.map(k=>({k,t:"text",w:120})),req:fields[0],
    rows:[[...fields.map(k=>ds.sample[k]||""),1]]};
  const old=st.data[id];initData(TPL[id]);
  if(prev&&old){/* 既存の入力は列名で引き継ぐ */
    st.data[id].rows=old.rows.map(r=>[...TPL[id].cols.map(c=>{const j=prev.cols.findIndex(x=>x.k===c.k);return j>=0?r[j]:""}),r[prev.cols.length]||1])}
  saveMine();ds.editing=null;toast("テンプレートを保存しました。入力して印刷できます");openTpl(id)};

/* ---------- wiring ---------- */
$("navHome").onclick=()=>showView("home");$("navDesign").onclick=()=>showView("design");$("openDesign").onclick=()=>showView("design");
$("back").onclick=()=>showView("home");
$("toDesign").onclick=()=>{const T=TPL[st.tpl];if(T.kind!=="free")return;ds.d=JSON.parse(JSON.stringify(T.design));ds.name=T.name;ds.editing=T.id;
  ds.size=(SIZES.find(z=>z.W===T.design.W&&z.H===T.design.H)||SIZES[0]).id;T.cols.forEach((c,j)=>ds.sample[c.k]=st.data[T.id].rows[0]?.[j]||ds.sample[c.k]||"");showView("design")};
$("delTpl").onclick=()=>{const T=TPL[st.tpl];if(T.cat!=="mine"||!confirm(`「${T.name}」を削除します。よろしいですか？`))return;delete TPL[T.id];delete st.data[T.id];saveMine();saveSoon();showView("home")};
$("navDesign").addEventListener("click",()=>{ds.editing=null});
$("openDesign").addEventListener("click",()=>{ds.editing=null});
$("mPlain").onclick=()=>setMode("plain");$("mSheet").onclick=()=>setMode("sheet");
$("fMaker").onchange=e=>{st.filt.maker=e.target.value;renderList()};
$("fCount").onchange=e=>{st.filt.count=e.target.value;renderList()};
$("fCode").oninput=e=>{st.filt.code=e.target.value;renderList()};
$("addRow").onclick=()=>{const T=TPL[st.tpl];const r=T.cols.map(c=>c.t==="sel"?c.opts[0]:c.t==="date"?D8:"");r.push(1);st.data[st.tpl].rows.push(r);renderEntry()};
$("dupRow").onclick=()=>{const R=st.data[st.tpl].rows;if(R.length){R.push([...R[R.length-1]]);renderEntry()}};
$("clearRows").onclick=()=>{if(!confirm("入力表をすべて消します。よろしいですか？"))return;const T=TPL[st.tpl];
  st.data[st.tpl].rows=[[...T.cols.map(c=>c.t==="sel"?c.opts[0]:c.t==="date"?TODAY:""),1]];renderEntry()};
$("printBtn").onclick=()=>doPrint();
$("prev").onclick=()=>{st.page=Math.max(0,st.page-1);renderPreview()};
$("next").onclick=()=>{st.page++;renderPreview()};
function renderPrinters(){$("printer").innerHTML=st.printers.map(p=>`<option value="${p.id}"${p.id===st.printer?" selected":""}>${esc(p.name)}</option>`).join("")}
$("printer").onchange=e=>{st.printer=e.target.value;LS.set("printer",st.printer);renderPreview();toast(e.target.selectedOptions[0].text+"の補正値に切り替えました")};
$("addPrinter").onclick=()=>{const n=$("newPrinter").value.trim();if(!n)return;const p={id:"p"+Date.now().toString(36),name:n};st.printers.push(p);st.printer=p.id;
  LS.set("printers",st.printers);LS.set("printer",st.printer);$("newPrinter").value="";renderPrinters();renderPreview();toast(`「${n}」を追加しました。このプリンター用に位置を合わせてください`)};
renderPrinters();
["dx","dy"].forEach(id=>$(id).addEventListener("input",e=>{getAdj()[id]=+e.target.value||0;renderPreview()}));
document.querySelectorAll(".nudge button").forEach(b=>b.addEventListener("click",()=>{const a=b.dataset.a,v=getAdj();v[a]=Math.round((v[a]+ +b.dataset.d)*10)/10;renderPreview()}));
$("showSafe").onchange=e=>{st.safe=e.target.checked;renderPreview()};
$("resetAdj").onclick=()=>{st.adj[adjKey()]={dx:0,dy:0};renderPreview()};
st.fitSafe=LS.get("fitSafe",true);$("fitSafe").checked=st.fitSafe;
$("fitSafe").onchange=e=>{st.fitSafe=e.target.checked;LS.set("fitSafe",st.fitSafe);renderPreview()};
window.addEventListener("resize",()=>{if(st.view==="edit")fit();if(st.view==="design")renderDesign()});
if(window.ResizeObserver)new ResizeObserver(()=>{if(st.view==="edit")fit()}).observe($("stage"));
showView("home");

/* ---------- 印刷 ---------- */
function sendToPrinter(html,G){
  $("printRoot").innerHTML=html;
  $("pageStyle").textContent=`@page{size:${G.pw}mm ${G.ph}mm;margin:0}`;
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>window.print(),80));
}
function doPrint(){
  const T=TPL[st.tpl],D=st.data[st.tpl],L=labels(T,D),G=geometry(),per=G.cells.length,X=printXf(G);
  if(!L.length){toast("印刷するデータがありません");return}
  const pages=Math.ceil(L.length/per),rr=G.round?"border-radius:3mm;":"";
  let html="";
  for(let p=0;p<pages;p++){
    const inner=G.cells.map((c,i)=>{const o=L[p*per+i];return o?cellHTML(T,D,o,c,G,G.cut?" cut":"",rr):""}).join("");
    html+=`<div class="pp" style="width:${G.pw}mm;height:${G.ph}mm"><div class="pg" style="transform:translate(${X.tx}mm,${X.ty}mm) scale(${X.kx},${X.ky})">${inner}</div></div>`;
  }
  sendToPrinter(html,G);
}
/* 位置合わせシート：補正なし（素のプリンター）で印刷する */
const CALA=20;
function calSheet(G){
  const W=G.pw,H=G.ph,LB=W-3*CALA,LC=H-3*CALA,t=.25;
  const ln=(x,y,w,h)=>`<div class="cl" style="left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm"></div>`;
  const tx=(x,y,s,txt,fs=2.4,bold)=>`<div class="ct" style="left:${x}mm;top:${y}mm;font-size:${fs}mm;${bold?"font-weight:700;":""}${s||""}">${txt}</div>`;
  let h="";
  // A 十字
  h+=ln(CALA-8,CALA-t/2,16,t)+ln(CALA-t/2,CALA-8,t,16)+tx(CALA-6,CALA-7,"","A",3.4,1);
  // B 横線・C 縦線（A とも互いにも触れない位置。長さの比でプリンターの縮みを求める）
  const bx0=CALA+20,by0=CALA+10,cx0=CALA+10,cy0=CALA+20;
  h+=ln(bx0,by0-t/2,LB,t)+ln(bx0-.2,by0-5,.4,10)+ln(bx0+LB-.2,by0-5,.4,10)+tx(bx0+LB/2-14,by0+3,"","B　横線（端の棒から棒まで）",3,1);
  for(let x=10;x<LB;x+=10)h+=ln(bx0+x-t/2,by0-1.5,t,3);
  h+=ln(cx0-t/2,cy0,t,LC)+ln(cx0-5,cy0-.2,10,.4)+ln(cx0-5,cy0+LC-.2,10,.4)+tx(cx0+3,cy0+LC/2-2,"","C　縦線（棒から棒まで）",3,1);
  for(let y=10;y<LC;y+=10)h+=ln(cx0-1.5,cy0+y-t/2,3,t);
  // 四辺の目盛り：端から d mm の位置に短い線と数字
  for(let d=1;d<=12;d++){const L1=d%2?-9:4.5,fs=2;
    h+=ln(W/2-3,d-t/2,6,t)+tx(W/2+L1,d-1,"",d,fs);
    h+=ln(W/2-3,H-d-t/2,6,t)+tx(W/2+L1,H-d-1,"",d,fs);
    h+=ln(d-t/2,H/2-3,t,6)+tx(d-1,H/2+(d%2?-6.5:4),"",d,fs);
    h+=ln(W-d-t/2,H/2-3,t,6)+tx(W-d-1,H/2+(d%2?-6.5:4),"",d,fs);}
  h+=tx(W/2-6,13.5,"","↑上",2.6,1)+tx(W/2-6,H-16,"","↓下",2.6,1)+tx(14,H/2-1,"","←左",2.6,1)+tx(W-24,H/2-1,"","右→",2.6,1);
  const pr=st.printers.find(p=>p.id===st.printer);
  h+=`<div class="ct" style="left:${W/2-55}mm;top:${H/2-18}mm;width:110mm;white-space:normal;font-size:3.2mm;line-height:1.5">
    <b style="font-size:4.2mm">位置合わせシート</b>（${esc(pr?pr.name:"")}・${W>H?"横向き":"縦向き"}・${TODAY}）<br>
    1. A の十字の中心から、紙の左端までと上端までを測る（設計 ${CALA}mm）<br>
    2. B の横線、C の縦線の長さを測る（設計 ${LB}mm / ${LC}mm）<br>
    3. 上下左右の端の目盛りで、印刷されている一番小さい数字を読む<br>
    4. アプリの「かんたん位置合わせ」に入力して保存</div>`;
  return `<div class="pp" style="width:${W}mm;height:${H}mm">${h}</div>`;
}
function openCal(){const G=geometry(),c=getCal(G),pr=st.printers.find(p=>p.id===st.printer);
  $("calFor").textContent=`対象：${pr?pr.name:""}・用紙の${G.pw>G.ph?"横向き":"縦向き"}（A4 ${G.pw}×${G.ph}mm）。プリンターと向きごとに1回だけ行えば、どの用紙・台紙にも使われます。`;
  $("eA1").textContent=`ぴったりなら ${CALA}`;$("eA2").textContent=`ぴったりなら ${CALA}`;
  $("eB").textContent=`ぴったりなら ${G.pw-3*CALA}`;$("eC").textContent=`ぴったりなら ${G.ph-3*CALA}`;
  const r=c.raw||{};["A1","A2","B","C","Mt","Mb","Ml","Mr"].forEach(k=>$("c"+k).value=r[k]??"");
  $("calErr").textContent="";$("calModal").hidden=false;$("cA1").focus()}
function saveCal(){
  const G=geometry(),v=k=>{const x=$("c"+k).value.trim();return x===""?null:+x},E=m=>{$("calErr").textContent=m};
  const A1=v("A1"),A2=v("A2"),B=v("B"),C=v("C"),M={t:v("Mt"),b:v("Mb"),l:v("Ml"),r:v("Mr")};
  if(A1==null||A2==null)return E("A の2か所（左端まで・上端まで）を入れてください");
  if(Math.abs(A1-CALA)>12||Math.abs(A2-CALA)>12)return E(`A の値が ${CALA}mm から大きく離れています。十字の中心から紙の端までを測っているか確認してください`);
  const LB=G.pw-3*CALA,LC=G.ph-3*CALA,B1=B??LB,C1=C??LC;
  if(Math.abs(B1/LB-1)>.08||Math.abs(C1/LC-1)>.08)return E("B・C の長さが設計値から8%以上ずれています。印刷画面の倍率が100%（実際のサイズ）になっているか確認して、刷り直してください");
  for(const k in M){if(M[k]==null)return E("四辺の目盛りの数字を4つとも入れてください（全部見えていれば 1）");if(M[k]<0||M[k]>15)return E("目盛りの数字は 0〜12 で入れてください")}
  const ax=B1/LB,ay=C1/LC,bx=A1-ax*CALA,by=A2-ay*CALA;
  // 目盛り d は設計位置。実際の位置へ直して「端から印字できない幅」にする（+0.5mm の余裕）
  const m={l:Math.max(0,ax*M.l+bx)+.5,t:Math.max(0,ay*M.t+by)+.5,r:Math.max(0,G.pw-(ax*(G.pw-M.r)+bx))+.5,b:Math.max(0,G.ph-(ay*(G.ph-M.b)+by))+.5};
  CAL[calKey(G)]={kx:1/ax,ky:1/ay,tx:-bx/ax,ty:-by/ay,m,date:TODAY,raw:{A1,A2,B,C,Mt:M.t,Mb:M.b,Ml:M.l,Mr:M.r}};
  for(const k in st.adj)if(k.startsWith(st.printer+"|")&&st.adj[k].legacy)st.adj[k]={dx:0,dy:0};/* 旧版の手動補正は位置合わせに置き換え */
  LS.set("cal",CAL);$("calModal").hidden=true;renderPreview();
  toast(`保存しました。ずれ 左右${(bx+ (ax-1)*CALA).toFixed(1)}mm・上下${(by+(ay-1)*CALA).toFixed(1)}mm と縮尺を自動で補正します`);
}
$("openCal").onclick=openCal;$("calClose").onclick=()=>{$("calModal").hidden=true};$("calSave").onclick=saveCal;
$("printCal").onclick=()=>{const G=geometry();sendToPrinter(calSheet(G),G)};
$("calReset").onclick=()=>{const G=geometry();if(!CAL[calKey(G)]){$("calModal").hidden=true;return}if(!confirm("このプリンター・向きの位置合わせを消します。よろしいですか？"))return;delete CAL[calKey(G)];LS.set("cal",CAL);$("calModal").hidden=true;renderPreview()};
$("calModal").addEventListener("keydown",e=>{if(e.key==="Escape")$("calModal").hidden=true});
window.addEventListener("afterprint",()=>{$("printRoot").innerHTML=""});

/* ---------- Excel・CSV 取り込み ---------- */
function parseCSV(text){
  const delim=(text.split("\n")[0].match(/\t/g)||[]).length>(text.split("\n")[0].match(/,/g)||[]).length?"\t":",";
  const rows=[];let row=[],f="",q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"')q=true;else if(ch===delim){row.push(f);f=""}
    else if(ch==="\n"||ch==="\r"){if(ch==="\r"&&text[i+1]==="\n")i++;row.push(f);rows.push(row);row=[];f=""}
    else f+=ch}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(c=>String(c).trim()));
}
function normDate(v){v=String(v??"").trim();if(!v)return"";
  if(/^\d{5}(\.\d+)?$/.test(v)){const d=new Date(Date.UTC(1899,11,30)+Math.floor(+v)*864e5);return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`}
  let m=v.match(/^(\d{4})[\/\-.年](\d{1,2})[\/\-.月](\d{1,2})/);if(m)return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
  m=v.match(/^(\d{1,2})[\/月](\d{1,2})/);if(m)return `${new Date().getFullYear()}-${pad(m[1])}-${pad(m[2])}`;
  return v}
function loadXLSX(){return new Promise((ok,ng)=>{if(window.XLSX)return ok();const sc=document.createElement("script");sc.src="assets/vendor/xlsx.full.min.js";sc.onload=ok;sc.onerror=()=>ng(new Error("Excel読み込み部品を開けませんでした"));document.head.appendChild(sc)})}
async function readTable(file){
  const name=file.name.toLowerCase(),buf=await file.arrayBuffer();
  if(/\.xlsx?$/.test(name)){await loadXLSX();const wb=XLSX.read(buf,{type:"array",cellDates:false});const ws=wb.Sheets[wb.SheetNames[0]];
    return XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:""}).map(r=>r.map(c=>c==null?"":String(c)))}
  let t=new TextDecoder("utf-8").decode(buf);if(t.includes("�"))t=new TextDecoder("shift_jis").decode(buf);
  return parseCSV(t.replace(/^﻿/,""));
}
$("importFile").addEventListener("change",async e=>{
  const file=e.target.files[0];e.target.value="";if(!file)return;
  const T=TPL[st.tpl],D=st.data[st.tpl];
  try{
    const rows=await readTable(file);if(!rows.length){toast("ファイルにデータがありません");return}
    const head=rows[0].map(h=>String(h).trim().replace(/\s/g,""));
    const idx=T.cols.map(c=>head.findIndex(h=>h===c.k||h.includes(c.k)));
    const cpIdx=head.findIndex(h=>/^(枚数|個口数|数量|部数)$/.test(h));
    const hasHead=idx.some(i=>i>=0);
    const body=hasHead?rows.slice(1):rows;
    const add=body.map(r=>{const out=T.cols.map((c,j)=>{let v=hasHead?(idx[j]>=0?r[idx[j]]:""):r[j];v=String(v??"").trim();
        if(c.t==="date")v=normDate(v)||(T.common.length?"":TODAY);if(c.t==="sel"&&!c.opts.includes(v))v=v?v:c.opts[0];return v});
      const cp=cpIdx>=0?parseInt(r[cpIdx])||1:(!hasHead&&r.length>T.cols.length?parseInt(r[T.cols.length])||1:1);out.push(cp);return out})
      .filter(r=>String(r[T.cols.findIndex(c=>c.k===T.req)]||"").trim());
    if(!add.length){toast(`「${T.req}」の列が見つかりませんでした。1行目に見出しを入れてください`);return}
    const ri=T.cols.findIndex(c=>c.k===T.req);
    const emptyNow=D.rows.every(r=>!String(r[ri]||"").trim());
    D.rows=emptyNow?add:D.rows.concat(add);
    add.forEach(r=>T.cols.forEach((c,j)=>{if(c.t==="text")remember(T,c.k,r[j])}));
    renderEntry();toast(`${add.length}行を取り込みました${hasHead?"":"（見出しがないので列の順番で合わせました）"}`);
  }catch(err){toast("取り込めませんでした："+err.message)}
});

/* ---------- 設定の書き出し・読み込み ---------- */
$("exportCfg").onclick=()=>{const all={};for(const k of ["data","adj","printers","printer","mine","sheetOverrides","history","cal","fitSafe"])all[k]=LS.get(k,null);
  saveSoon();all.data=st.data;all.adj=st.adj;
  const b=new Blob([JSON.stringify({app:"sanchoku-label-maker",version:1,saved:new Date().toISOString(),...all},null,1)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`ラベルメーカー設定_${TODAY}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$("importCfg").addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  try{const j=JSON.parse(await f.text());if(j.app!=="sanchoku-label-maker")throw new Error("このアプリの設定ファイルではありません");
    if(!confirm("今のパソコンの入力内容・補正値・自作テンプレートを、ファイルの内容で置き換えます。よろしいですか？"))return;
    for(const k of ["data","adj","printers","printer","mine","sheetOverrides","history","cal","fitSafe"])if(j[k]!=null)LS.set(k,j[k]);
    location.reload()}catch(err){toast("読み込めませんでした："+err.message)}});

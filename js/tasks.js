/* ===== مهامي: وحدة المهام (التذكر) داخل رفيق معاذ =====
   تحل مكان «خطتي الدراسية»، وتظهر مواعيد المهام في «تقويم الدراسة» وفي الرئيسية.
   البيانات في rl_tasks (ضمن النسخة الاحتياطية). كل مهمة:
   {id، t: النص، p: h|m|l، s: رمز المادة، l: رقم الدرس، d: الموعد بالملّي ثانية، h: هل حُدّد وقت، c: الإنشاء، x: وقت الإنجاز، r: أخذت لآلئ، n: أُرسل تنبيه} */
const TS={};
(()=>{
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const G=(k,d)=>{try{const v=store(k);return v==null?d:v}catch(e){return d}};
const toast=(m,e)=>{try{UX.toast(m,e)}catch(x){}};
// رقم اليوم = تاريخ اليوم المحلي (نفس طريقة تقويم الدراسة)
const dayOf=ms=>{const n=new Date(ms);return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)};
const today=()=>dayOf(Date.now());
const dIso=x=>new Date(x*864e5).toISOString().slice(0,10);
const fromIso=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");return m?{y:+m[1],mo:+m[2]-1,d:+m[3]}:null};
const dLabel=x=>new Date(x*864e5).toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});
const dShort=x=>new Date(x*864e5).toLocaleDateString("ar-EG",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"});
const tLabel=ms=>new Date(ms).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

let T=G("rl_tasks",[]);if(!Array.isArray(T))T=[];
let f="all",sf="all",pr="m",pre=null,dsel=null;
const save=()=>store("rl_tasks",T);
const PR={h:["عالية","var(--bad)"],m:["متوسطة","var(--gold)"],l:["منخفضة","var(--ok)"]};
const SC=["#4f8cff","#e0a030","#e25c8a","#8a6cf0","#2fb59a","#5cb85c","#3fa7d6","#c28b4a","#d9694a"];
const sk=c=>c?SUBJ.findIndex(s=>s[0]===c):-1;
const rank={h:0,m:1,l:2};
const cmp=(a,b)=>{if(!!a.x!==!!b.x)return a.x?1:-1;if(a.x)return b.x-a.x;const ad=a.d||Infinity,bd=b.d||Infinity;if(ad!==bd)return ad-bd;return rank[a.p]-rank[b.p]||b.c-a.c};
// حالة الموعد: od متأخرة، td اليوم، up قادمة، none بدون موعد، done منجزة
const st=t=>{if(t.x)return"done";if(!t.d)return"none";const dd=dayOf(t.d),td=today();if(t.h?t.d<Date.now():dd<td)return"od";return dd===td?"td":"up"};
const dueTxt=t=>{const dd=dayOf(t.d),td=today();return(dd===td?"اليوم":dd===td+1?"غدًا":dd===td-1?"أمس":dShort(dd))+(t.h?" · "+tLabel(t.d):"")};

const subjChip=t=>{const k=sk(t.s);return k<0?"":`<span class="ts-sub" style="--sc:${SC[k%SC.length]}">${EM[SUBJ[k][0]]||""} ${esc(SUBJ[k][1])}</span>`};
// w = المكان الذي ظهرت فيه المهمة: l القائمة، h الرئيسية، d يوم في التقويم
const item=(t,w)=>{const s=st(t),k=sk(t.s),les=k>=0&&t.l!=null&&LES[SUBJ[k][0]]&&LES[SUBJ[k][0]][t.l];
 return`<div class="ts-it${t.x?" dn":""}" data-p="${t.p}"><button class="ts-ck${t.x?" on":""}" role="checkbox" aria-checked="${t.x?"true":"false"}" aria-label="${t.x?"إلغاء إنجاز":"إنجاز"}: ${esc(t.t)}" onclick="TS.tg('${t.id}','${w}')">${t.x?"✓":""}</button>`+
 `<div class="ts-bd"><div class="ts-tx">${esc(t.t)}</div><div class="ts-mt"><span class="ts-pb" style="--pc:${PR[t.p][1]}">${PR[t.p][0]}</span>${subjChip(t)}${t.d?`<span class="ts-du ${s}">${esc(dueTxt(t))}${s==="od"?" · متأخرة":""}</span>`:""}</div>`+
 (les?`<div class="ts-ac"><button class="a" onclick="openPage(${k},${t.l})">▶ ${esc(les[0])}</button></div>`:"")+`</div><button class="ts-x" aria-label="حذف المهمة" onclick="TS.rm('${t.id}','${w}')">✕</button></div>`};

// لآلئ إنجاز المهمة: 3 لكل مهمة، بحد أقصى 5 مهام في اليوم، ولا تُحسب لمهمة أُنشئت وأُنجزت خلال دقيقة (منعًا للتلاعب)
const reward=t=>{try{if(t.r||typeof TK.addPts!=="function"||Date.now()-t.c<6e4)return 0;const d=today(),r=G("rl_tkd",[0,0]),n=r[0]===d?r[1]:0;if(n>=5)return 0;TK.addPts(3);t.r=1;store("rl_tkd",[d,n+1]);return 3}catch(e){return 0}};

const refresh=()=>{if($("tsList"))list();if($("tsDay")){const s=dsel;TK.cal(TK.calOff||0);if(s!=null&&$("tsDay"))TS.day(s)}homeCard()};
TS.tg=id=>{const t=T.find(x=>x.id===id);if(!t)return;
 if(t.x){t.x=0;save();toast("رجعت المهمة مفتوحة")}
 else{t.x=Date.now();const g=reward(t);save();toast(g?"أحسنت! أنجزت مهمة وكسبت +"+g+" 🦪":"أحسنت! تم إنجاز المهمة ✅")}
 refresh()};
TS.rm=id=>{T=T.filter(x=>x.id!==id);save();toast("حُذفت المهمة");refresh()};
TS.cd=()=>{const n=T.filter(t=>t.x).length;if(!n){toast("لا توجد مهام منجزة",1);return}if(!confirm("حذف "+n+" مهمة منجزة؟"))return;T=T.filter(t=>!t.x);save();refresh()};
TS.fl=x=>{f=x;list()};
TS.sf=x=>{sf=x;list()};

// ---- شاشة المهام
const vis=()=>T.filter(t=>(f==="all"||(f==="open"&&!t.x)||(f==="done"&&!!t.x)||t.p===f)&&(sf==="all"||t.s===sf)).sort(cmp);
const list=()=>{const n=T.length,o=T.filter(t=>!t.x).length;
 $("tsStats").innerHTML=`<div><b>${n}</b>الكل</div><div><b>${o}</b>مفتوحة</div><div><b>${n-o}</b>منجزة</div>`;
 $("tsFl").innerHTML=[["all","الكل"],["open","المفتوحة"],["done","المنجزة"],["h","عالية"],["m","متوسطة"],["l","منخفضة"]].map(x=>`<button class="ts-chip${f===x[0]?" on":""}" onclick="TS.fl('${x[0]}')">${x[1]}</button>`).join("");
 const cn={};T.forEach(t=>{if(sk(t.s)>=0)cn[t.s]=(cn[t.s]||0)+1});if(sf!=="all"&&!cn[sf])sf="all";
 const us=SUBJ.filter(s=>cn[s[0]]);
 $("tsSf").innerHTML=us.length?`<button class="ts-chip${sf==="all"?" on":""}" onclick="TS.sf('all')">كل المواد</button>`+us.map(s=>`<button class="ts-chip${sf===s[0]?" on":""}" style="--sc:${SC[sk(s[0])%SC.length]}" onclick="TS.sf('${s[0]}')"><i class="ts-dotc"></i>${EM[s[0]]||""} ${esc(s[1])} <small>${cn[s[0]]}</small></button>`).join(""):"";
 const v=vis();
 $("tsList").innerHTML=v.length?v.map(t=>item(t,"l")).join(""):`<div class="card ts-empty"><b>📝</b>${T.length?"لا توجد مهام بهذا التصفية.":"لا مهام بعد. أضف أول مهمة من النموذج بالأعلى."}</div>`};
const ntLabel=()=>G("rl_tkn",0)&&"Notification" in window&&Notification.permission==="granted"?"🔔 تنبيهات المواعيد: مفعّلة":"🔕 تفعيل تنبيهات المواعيد";
TS.open=x=>{if(typeof x==="number")pre=x;
 $("tbox").innerHTML=`<button class="a" onclick="TK.menu()">‹ أدواتي</button><h2>✅ مهامي</h2><p class="note" style="text-align:start;margin-top:4px">اكتب مهامك الدراسية وحدّد موعدها، وتظهر في <b>تقويم الدراسة</b> وفي الرئيسية.</p><div class="ts-stats" id="tsStats"></div>`+
 `<div class="card ts-form"><label>المهمة<input id="tsI" maxlength="140" autocomplete="off" placeholder="ما الذي تريد إنجازه؟" onkeydown="if(event.key==='Enter')TS.add()"></label>`+
 `<div class="ts-row" id="tsP" role="group" aria-label="الأولوية">`+["h","m","l"].map(p=>`<button class="ts-chip${pr===p?" on":""}" onclick="TS.pp('${p}')">${PR[p][0]}</button>`).join("")+`</div>`+
 `<div class="ts-grid"><label>المادة (اختياري)<select id="tsS" onchange="TS.ss()"><option value="">بدون مادة</option>${SUBJ.map(s=>`<option value="${s[0]}">${EM[s[0]]||""} ${esc(s[1])}</option>`).join("")}</select></label><label id="tsLw" hidden>الدرس (اختياري)<select id="tsL"></select></label></div>`+
 `<div class="ts-grid"><label>التاريخ<input type="date" id="tsD"></label><label>الوقت (اختياري)<input type="time" id="tsT"></label></div>`+
 `<div class="ts-row"><button class="ts-chip" onclick="TS.qd(0)">اليوم</button><button class="ts-chip" onclick="TS.qd(1)">غدًا</button><button class="ts-chip" onclick="TS.qd(7)">بعد أسبوع</button><button class="ts-chip" onclick="TS.qd(null)">بدون موعد</button></div><button class="btn" onclick="TS.add()">+ أضف المهمة</button></div>`+
 `<div class="ts-fl" id="tsFl"></div><div class="ts-fl" id="tsSf"></div><div id="tsList"></div>`+
 `<div class="ts-ft"><button class="a" onclick="TS.cd()">🧹 حذف المنجزة</button><button class="a" onclick="UX.go('cal')">📆 التقويم</button><button class="a" onclick="UX.go('foc')">⏱️ وضع التركيز</button>${"Notification" in window?`<button class="a" id="tsNt" onclick="TS.nt()">${ntLabel()}</button>`:""}</div><p class="note">التنبيهات تعمل والتطبيق مفتوح في المتصفح. إنجاز المهمة يعطيك 3 لآلئ (حتى 5 مهام في اليوم).</p>`;
 if(pre!=null){$("tsD").value=dIso(pre);pre=null}
 list()};
TS.pp=p=>{pr=p;document.querySelectorAll("#tsP .ts-chip").forEach((b,i)=>b.classList.toggle("on",["h","m","l"][i]===p))};
TS.ss=()=>{const c=$("tsS").value,k=sk(c),w=$("tsLw");if(k<0){w.hidden=true;$("tsL").innerHTML="";return}
 $("tsL").innerHTML=`<option value="">بدون درس</option>`+LES[c].map((l,i)=>`<option value="${i}">${done[k+"-"+i]?"✅ ":""}${esc(l[0])}</option>`).join("");w.hidden=false};
TS.qd=n=>{if(n==null){$("tsD").value="";$("tsT").value="";return}$("tsD").value=dIso(today()+n)};
TS.add=()=>{const i=$("tsI"),txt=i.value.trim();if(!txt){i.focus();toast("اكتب المهمة أولًا",1);return}
 const ds=fromIso($("tsD").value),tm=$("tsT").value;let d=null,h=false;
 if(ds||tm){const n=new Date(),b=ds||{y:n.getFullYear(),mo:n.getMonth(),d:n.getDate()};let hh=0,mm=0;if(/^\d{2}:\d{2}$/.test(tm)){hh=+tm.slice(0,2);mm=+tm.slice(3);h=true}d=new Date(b.y,b.mo,b.d,hh,mm).getTime()}
 const c=$("tsS").value||null,l=c&&$("tsL").value!==""?+$("tsL").value:null;
 T.push({id:uid(),t:txt.slice(0,140),p:pr,s:c,l,d,h,c:Date.now(),x:0,r:0,n:0});save();
 i.value="";list();homeCard();toast("أُضيفت المهمة ✅");i.focus()};
TS.nt=async()=>{if(G("rl_tkn",0)){store("rl_tkn",0)}else{try{const p=await Notification.requestPermission();if(p!=="granted"){alert("لازم تسمح بالإشعارات من إعدادات المتصفح.");return}}catch(e){return}store("rl_tkn",1)}
 if($("tsNt"))$("tsNt").textContent=ntLabel()};

// ---- ربط التقويم (تقويم الدراسة في أدواتي)
TS.mark=x=>{const a=T.filter(t=>t.d&&dayOf(t.d)===x);if(!a.length)return null;return{a:a.length,dn:a.filter(t=>t.x).length,o:a.some(t=>st(t)==="od")}};
const panel=x=>{if(x==null)return`<p class="note" style="margin:0">اختر يومًا من التقويم لعرض مهامه.</p>`;
 const a=T.filter(t=>t.d&&dayOf(t.d)===x).sort(cmp);
 return`<b>${esc(dLabel(x))}</b>`+(a.length?a.map(t=>item(t,"d")).join(""):`<p class="note" style="text-align:start">لا مهام في هذا اليوم.</p>`)+`<button class="a" onclick="TS.open(${x})">+ أضف مهمة لهذا اليوم</button>`};
TS.panel=x=>{dsel=x;return panel(x)};
TS.day=x=>{dsel=x;const p=$("tsDay");if(!p)return;p.innerHTML=panel(x);document.querySelectorAll(".cal-d").forEach(b=>b.classList.toggle("sel",+b.dataset.d===x))};
TS.up=()=>{const td=today(),od=T.filter(t=>st(t)==="od").sort(cmp).slice(0,3),up=T.filter(t=>!t.x&&t.d&&dayOf(t.d)>=td&&st(t)!=="od").sort(cmp).slice(0,5),a=od.concat(up);
 return a.length?`<div class="card"><b>⏳ المتأخرة والقادمة</b>${a.map(t=>item(t,"d")).join("")}</div>`:""};

// ---- بطاقة الرئيسية
const homeCard=()=>{const u=$("uxTasks");if(!u)return;let c=$("tsHome");if(!c){c=document.createElement("div");c.id="tsHome";u.before(c)}
 const op=T.filter(t=>!t.x),od=op.filter(t=>st(t)==="od").length,td=op.filter(t=>st(t)==="td").length,top=op.slice().sort(cmp).slice(0,3);
 c.innerHTML=`<div class="ux-sec">✅ مهامي</div>`+(T.length?`<div class="card ts-home">`+(top.length?`<p class="ts-sum">${od?`<span class="od">${od} متأخرة</span>`:""}${td?`<span class="td">${td} اليوم</span>`:""}${!od&&!td?`<span>${op.length} مفتوحة</span>`:""}</p>`+top.map(t=>item(t,"h")).join(""):`<div class="ux-empty"><b>🎉</b>أنجزت كل مهامك!</div>`)+`<div class="ts-ft"><button class="a" onclick="UX.go('tasks')">كل المهام ‹</button><button class="a" onclick="UX.go('cal')">📆 التقويم</button></div></div>`:
 `<button class="ux-go" onclick="UX.go('tasks')"><i>✅</i><span class="grow">أضف مهامك ومواعيدها<small>تظهر في تقويم الدراسة</small></span>‹</button>`)};
try{const _h=home;home=function(){_h();homeCard()}}catch(e){}

// ---- تحويل جلسات «خطتي الدراسية» القديمة إلى مهام (مرة واحدة)
const migrate=()=>{try{if(G("rl_tkm",0))return;store("rl_tkm",1);const p=store("rl_pl");if(!Array.isArray(p))return;
 let n=0;const now=Date.now(),dow=new Date().getDay(),td=today();
 p.forEach(x=>(x.s||[]).forEach(s=>{if(s.ok)return;const sj=SUBJ[s.k],l=sj&&LES[sj[0]]&&LES[sj[0]][s.i];if(!l)return;
  const dt=new Date((td+(((+x.d||0)-dow+7)%7))*864e5);
  T.push({id:uid(),t:"درس: "+l[0],p:"m",s:sj[0],l:s.i,d:new Date(dt.getUTCFullYear(),dt.getUTCMonth(),dt.getUTCDate()).getTime(),h:false,c:now-864e5,x:0,r:0,n:0});n++}));
 if(n){save();toast("حوّلنا "+n+" جلسة من خطتك القديمة إلى مهام ✅")}
 store("rl_pl",null)}catch(e){}};

// ---- تنبيه عند موعد المهمة (والتطبيق مفتوح)
setInterval(()=>{try{if(!G("rl_tkn",0)||!("Notification" in window)||Notification.permission!=="granted")return;
 const now=Date.now(),td=today(),hr=new Date().getHours();let ch=0;
 T.forEach(t=>{if(t.x||!t.d||t.n)return;let go=false;
  if(t.h){if(now>=t.d){go=true;if(now-t.d>18e5){t.n=1;ch=1;return}}}else if(dayOf(t.d)===td&&hr>=8)go=true;
  if(go){t.n=1;ch=1;new Notification("مهمة: "+t.t,{body:t.h?"حان موعدها الآن":"موعدها اليوم"})}});
 if(ch)save()}catch(e){}},30000);

TK.tasks=x=>TS.open(x);TK.plan=TK.tasks;
window.TS=TS;
migrate();homeCard();
})();

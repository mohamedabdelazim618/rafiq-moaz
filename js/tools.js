// ===== أدواتي: امتحان، مراجعة ذكية، خطة، تركيز، بطاقات، ملاحظات، إنجازات، متجر، عداد، قراءة =====
const TK={};
(()=>{
const $$=id=>document.getElementById(id),box=()=>$$("tbox");
const E=s=>String(s).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
const sh=a=>{a=a.slice();for(let i=a.length;i>1;i--){const j=Math.random()*i|0;[a[i-1],a[j]]=[a[j],a[i-1]]}return a};
const G=(k,d)=>{const v=store(k);return v==null?d:v};
const day=()=>Math.floor(Date.now()/864e5),SD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const pts=()=>G("rl_pts",0),tot=()=>G("rl_tot",0),lv=()=>1+Math.floor(tot()/50),AV=()=>G("rl_av","🦪");
const add=n=>{store("rl_pts",pts()+n);store("rl_tot",tot()+n)};
const doneN=()=>Object.keys(done).filter(k=>done[k]).length;
let st=G("rl_st",{n:0,l:0});if(st.l!==day()){st.n=st.l===day()-1?st.n+1:1;st.l=day();store("rl_st",st)}
const BK='<button class="a" onclick="TK.menu()">‹ أدواتي</button>';
const pool=()=>{const p=[];SUBJ.forEach((s,k)=>s[2].forEach((q,i)=>p.push({k,i,q})));return p};
const mq=x=>({t:x.q[0],c:x.q[1],o:sh(x.q.slice(1,5)),k:x.k,i:x.i});
const subOpts=a=>(a?'<option value="-1">كل المواد</option>':'')+SUBJ.map((s,k)=>`<option value="${k}">${s[1]}</option>`).join("");
let ex=null,exIv=null,cur=null,fIv=null,fs={m:"w",end:0,left:1500,run:0};

TK.menu=()=>{clearInterval(exIv);ex=null;box().innerHTML=`<h2>🧰 أدواتي</h2><div class="card"><span style="font-size:1.8rem">${AV()}</span> <b>🦪 ${pts()} لؤلؤة</b> · 🔥 ${st.n} يوم · مستوى ${lv()}</div><div class="grid">`+[["📝","وضع الامتحان","exam"],["🔁","المراجعة الذكية","rev"],["📅","خطتي الدراسية","plan"],["⏱️","وضع التركيز","foc"],["🃏","البطاقات","fc"],["🗒️","دفتر الملاحظات","nt"],["📊","مستواي وإنجازاتي","st"],["🏪","متجر اللآلئ","shop"],["⏳","عداد الاختبارات","cd"],["🔊","اقرأ لي الدرس","tts"]].map(x=>`<button class="sc" onclick="TK.${x[2]}()"><span>${x[0]}</span>${x[1]}</button>`).join("")+`</div>`};

// --- وضع الامتحان
TK.exam=()=>{box().innerHTML=BK+`<h2>📝 وضع الامتحان</h2><p class="note">10 أسئلة في 10 دقائق، والإجابات ما تظهرش إلا بعد التسليم.</p><select id="xs">${subOpts(1)}</select><button class="btn" onclick="TK.exs()">ابدأ الامتحان</button>`};
TK.exs=()=>{const k=+$$("xs").value,p=pool().filter(x=>k<0||x.k===k);ex={q:sh(p).slice(0,10).map(mq),a:[],end:Date.now()+6e5};
 box().innerHTML=`<div class="tm" id="xt"></div>`+ex.q.map((q,n)=>`<div class="card"><p class="q"><b>${n+1}.</b> ${q.t}</p>`+q.o.map((o,j)=>`<label class="o"><input type="radio" name="q${n}" onchange="TK.pk(${n},${j})"> ${o}</label>`).join("")+`</div>`).join("")+`<button class="btn" onclick="TK.exe()">تسليم الامتحان</button>`;
 const tick=()=>{const r=Math.max(0,Math.round((ex?ex.end-Date.now():0)/1000)),e=$$("xt");if(e)e.textContent=`⏱️ ${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`;if(!r){clearInterval(exIv);TK.exe()}};tick();exIv=setInterval(tick,1000)};
TK.pk=(n,j)=>{if(ex)ex.a[n]=j};
TK.exe=()=>{if(!ex)return;clearInterval(exIv);const e=ex;ex=null;let ok=0;const rev=G("rl_rev",[]),ss=G("rl_ss",{});
 e.q.forEach((q,n)=>{const r=q.o[e.a[n]]===q.c,key=q.k+"|"+q.i;ss[q.k]=ss[q.k]||[0,0];ss[q.k][1]++;if(r){ok++;ss[q.k][0]++;const x=rev.indexOf(key);if(x>-1)rev.splice(x,1)}else if(!rev.includes(key))rev.push(key)});
 const n=e.q.length,pc=n?Math.round(ok/n*100):0,h=G("rl_ex",[]),g=ok*2+(n?5:0);h.push({d:Date.now(),p:pc});store("rl_ex",h.slice(-30));store("rl_rev",rev);store("rl_ss",ss);add(g);
 box().innerHTML=BK+`<div class="card"><h2>نتيجتك: ${ok} من ${n} (${pc}%)</h2><p>🦪 كسبت ${g} لؤلؤة. الأسئلة اللي غلطت فيها اتحفظت في المراجعة الذكية.</p></div>`+e.q.map((q,i)=>{const r=q.o[e.a[i]]===q.c;return `<div class="card" style="border:2px solid var(--${r?"ok":"bad"})"><p class="q"><b>${i+1}.</b> ${q.t}</p><p>${r?"✅":"❌"} ${e.a[i]==null?"ما جاوبتش":"إجابتك: "+q.o[e.a[i]]}</p>${r?"":`<p>الصح: <b>${q.c}</b></p>`}</div>`}).join("")};

// --- المراجعة الذكية
TK.rev=()=>{const r=G("rl_rev",[]);if(!r.length){box().innerHTML=BK+`<div class="card"><h2>🔁 المراجعة الذكية</h2><p>مفيش أسئلة غلط محفوظة. اعمل امتحان، وأي سؤال تغلط فيه هيظهر هنا.</p></div>`;return}
 const key=sh(r)[0],kk=key.split("|"),q=mq({k:+kk[0],i:+kk[1],q:SUBJ[kk[0]][2][kk[1]]});
 box().innerHTML=BK+`<p class="note">متبقي ${r.length} سؤال للمراجعة</p><div class="card"><p class="q">${q.t}</p><div id="ro"></div></div>`;
 q.o.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{const ok=o===q.c;[...$$("ro").children].forEach(x=>{x.disabled=true;if(x.textContent===q.c)x.style.borderColor="var(--ok)"});
  if(ok){const l=G("rl_rev",[]);l.splice(l.indexOf(key),1);store("rl_rev",l);add(2)}else b.style.borderColor="var(--bad)";
  const n=document.createElement("button");n.className="btn";n.textContent=ok?"✅ صح! التالي":"❌ غلط. التالي";n.onclick=TK.rev;$$("ro").after(n)};$$("ro").appendChild(b)})};

// --- خطتي الدراسية
TK.plan=()=>{const p=G("rl_pl",null);p&&p.length?TK.plv():TK.pln()};
TK.pln=()=>{box().innerHTML=BK+`<h2>📅 خطتي الدراسية</h2><p class="note">اختار المواد والأيام وأنا أوزّع عليك الدروس (جلسات 25 دقيقة).</p><b>المواد</b>`+SUBJ.map((s,k)=>`<label class="o"><input type="checkbox" name="ps" value="${k}" checked> ${s[1]}</label>`).join("")+`<b>الأيام</b>`+SD.map((d,i)=>`<label class="o"><input type="checkbox" name="pd" value="${i}" ${i<5?"checked":""}> ${d}</label>`).join("")+`<b>عدد الجلسات في اليوم</b><select id="pn"><option>2</option><option selected>3</option><option>4</option></select><button class="btn" onclick="TK.plg()">اعمل الخطة</button>`};
TK.plg=()=>{const ks=[...document.querySelectorAll("[name=ps]:checked")].map(x=>+x.value),ds=[...document.querySelectorAll("[name=pd]:checked")].map(x=>+x.value),n=+$$("pn").value;if(!ks.length||!ds.length)return;
 const by=ks.map(k=>{const a=[];LES[SUBJ[k][0]].forEach((l,i)=>{if(!done[k+"-"+i])a.push([k,i])});return a}),mix=[];while(by.some(a=>a.length))by.forEach(a=>{if(a.length)mix.push(a.shift())});
 let c=0;store("rl_pl",ds.map(d=>({d,s:Array.from({length:n},()=>mix.length?mix[c++%mix.length]:null).filter(Boolean).map(x=>({k:x[0],i:x[1],ok:0}))})));TK.plv()};
TK.plv=()=>{const p=G("rl_pl",[]);box().innerHTML=BK+`<h2>📅 خطتي الأسبوعية</h2>`+p.map((x,a)=>`<div class="card"><b>${SD[x.d]}</b>`+(x.s.length?x.s.map((s,b)=>`<label class="pl"><input type="checkbox" ${s.ok?"checked":""} onchange="TK.plk(${a},${b})"> ${SUBJ[s.k][1]}: ${LES[SUBJ[s.k][0]][s.i][0]} (25 د)</label>`).join(""):'<p class="note">كل الدروس خلصت 🎉</p>')+`</div>`).join("")+`<button class="a" onclick="store('rl_pl',null);TK.pln()">خطة جديدة</button>`};
TK.plk=(a,b)=>{const p=G("rl_pl",[]),s=p[a].s[b];s.ok=s.ok?0:1;if(s.ok)add(3);store("rl_pl",p)};

// --- وضع التركيز 25/5
const fT=()=>fs.run?Math.max(0,Math.round((fs.end-Date.now())/1000)):fs.left;
const fShow=()=>{const e=$$("ft");if(!e)return;const r=fT();e.textContent=`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`;$$("fm").textContent=fs.m==="w"?"🎯 وقت مذاكرة":"☕ استراحة"};
const fTick=()=>{if(fs.run&&fT()<=0){fs.run=0;clearInterval(fIv);if(fs.m==="w"){add(10);store("rl_fm",G("rl_fm",0)+25);fs.m="b";fs.left=300}else{fs.m="w";fs.left=1500}navigator.vibrate&&navigator.vibrate(300)}fShow()};
TK.foc=()=>{box().innerHTML=BK+`<h2>⏱️ وضع التركيز</h2><div class="card"><p class="note" id="fm" style="text-align:center"></p><div class="tm" id="ft"></div><button class="btn" onclick="TK.fgo()">▶ ابدأ / ⏸ إيقاف</button><button class="a" onclick="TK.frs()">إعادة</button><p class="note">كل جلسة 25 دقيقة تكمّلها = 10 لآلئ، وبعدها 5 دقائق راحة.</p></div>`;fShow();if(fs.run){clearInterval(fIv);fIv=setInterval(fTick,500)}};
TK.fgo=()=>{clearInterval(fIv);if(fs.run){fs.left=fT();fs.run=0}else{fs.run=1;fs.end=Date.now()+fs.left*1000;fIv=setInterval(fTick,500)}fShow()};
TK.frs=()=>{clearInterval(fIv);fs={m:"w",end:0,left:1500,run:0};fShow()};

// --- البطاقات التعليمية
const cards=k=>{const c=[];SUBJ.forEach((s,i)=>{if(k<0||i===k)LES[s[0]].forEach(l=>l[2].forEach(t=>c.push({id:i+"|"+t[0],t:t[0],m:t[1],s:s[1]})))});return c};
TK.fc=()=>{box().innerHTML=BK+`<h2>🃏 البطاقات التعليمية</h2><p class="note">اللي ما تعرفهوش بيرجعلك أكتر (تكرار ذكي).</p><select id="fk">${subOpts(1)}</select><button class="btn" onclick="TK.fcn(+document.getElementById('fk').value)">ابدأ</button>`};
TK.fcn=k=>{const L=G("rl_fc",{}),c=sh(cards(k)).sort((a,b)=>(L[a.id]||0)-(L[b.id]||0)).slice(0,8);if(!c.length)return;cur=c[Math.random()*c.length|0];
 box().innerHTML=BK+`<p class="note">${cur.s} · مستوى الحفظ ${L[cur.id]||0}/3</p><div class="card" style="text-align:center"><p class="q" style="font-size:1.4rem">${cur.t}</p><p id="fa" hidden>${cur.m}</p><button class="btn" onclick="this.hidden=true;document.getElementById('fa').hidden=false;document.getElementById('fr').hidden=false">اقلب البطاقة</button><div id="fr" hidden><button class="a p" onclick="TK.fcr(1,${k})">عرفتها ✅</button><button class="a" onclick="TK.fcr(0,${k})">ما عرفتهاش ❌</button></div></div>`};
TK.fcr=(ok,k)=>{const L=G("rl_fc",{});L[cur.id]=Math.max(0,Math.min(3,(L[cur.id]||0)+(ok?1:-1)));store("rl_fc",L);if(ok)add(1);TK.fcn(k)};

// --- دفتر الملاحظات
TK.nt=()=>{box().innerHTML=BK+`<h2>🗒️ دفتر الملاحظات</h2><select id="nk" onchange="TK.nl()">${subOpts()}</select><textarea id="na" rows="10" placeholder="اكتب ملاحظاتك هنا… بتتحفظ لوحدها" oninput="TK.ns()"></textarea><p class="note" id="nm"></p>`;TK.nl()};
TK.nl=()=>{$$("na").value=G("rl_nt",{})[$$("nk").value]||""};
TK.ns=()=>{const o=G("rl_nt",{});o[$$("nk").value]=$$("na").value;store("rl_nt",o);$$("nm").textContent="✅ اتحفظت"};

// --- مستواي وإنجازاتي
const BADGES=[["🥉","أول امتحان",()=>G("rl_ex",[]).length>=1],["🎯","امتحان 90% فأكثر",()=>G("rl_ex",[]).some(e=>e.p>=90)],["🔥","3 أيام متتالية",()=>st.n>=3],["📚","10 دروس مذاكرة",()=>doneN()>=10],["⏱️","ساعتان تركيز",()=>G("rl_fm",0)>=120],["🦪","100 لؤلؤة",()=>tot()>=100],["🏆","إنهاء كل دروس مادة",()=>SUBJ.some((s,k)=>LES[s[0]].every((_,i)=>done[k+"-"+i]))]];
TK.st=()=>{const ss=G("rl_ss",{}),ex=G("rl_ex",[]),rows=SUBJ.map((s,k)=>{const a=ss[k]||[0,0];return {n:s[1],p:a[1]?Math.round(a[0]/a[1]*100):null}}),kn=rows.filter(r=>r.p!=null).sort((a,b)=>b.p-a.p);
 box().innerHTML=BK+`<div class="card" style="text-align:center"><div style="font-size:3rem">${AV()}</div><b>المستوى ${lv()}</b><div class="bar" style="margin-top:8px"><i style="width:${tot()%50*2}%"></i></div><p class="note">${tot()%50}/50 للمستوى التالي</p></div><div class="card"><p>🦪 الرصيد: <b>${pts()}</b></p><p>🔥 أيام متتالية: <b>${st.n}</b></p><p>⏱️ دقائق التركيز: <b>${G("rl_fm",0)}</b></p><p>📝 امتحانات: <b>${ex.length}</b>${ex.length?" · المتوسط "+Math.round(ex.reduce((a,e)=>a+e.p,0)/ex.length)+"%":""}</p><p>📚 دروس خلصانة: <b>${doneN()}</b></p></div><div class="card"><b>دقتك في كل مادة (من الامتحانات)</b>`+rows.map(r=>`<div class="pl"><span style="min-width:90px">${r.n}</span><div class="bar" style="flex:1"><i style="width:${r.p||0}%"></i></div><span>${r.p==null?"—":r.p+"%"}</span></div>`).join("")+(kn.length>1?`<p class="note">💪 أقوى مادة: ${kn[0].n} · 📌 محتاجة مراجعة: ${kn[kn.length-1].n}</p>`:"")+`</div><div class="card"><b>إنجازاتي</b>`+BADGES.map(b=>{const o=b[2]();return `<p style="opacity:${o?1:.4}">${b[0]} ${b[1]} ${o?"✅":"🔒"}</p>`}).join("")+`</div>`};

// --- متجر اللآلئ
const SHOP=[["🦪",0,"اللؤلؤة"],["🐚",30,"صدفة"],["🌟",60,"نجمة الغواص"],["👑",120,"تاج المعرفة"],["🧜",200,"حورية البحر"],["🐙",300,"أخطبوط الذكاء"]];
TK.shop=()=>{const o=G("rl_own",["🦪"]);box().innerHTML=BK+`<h2>🏪 متجر اللآلئ</h2><p class="note">رصيدك: 🦪 ${pts()} · اشتري رمزًا واضغط عليه لتختاره.</p>`+SHOP.map(x=>`<div class="card"><b>${x[0]} ${x[2]}</b> ${o.includes(x[0])?`<button class="a" onclick="TK.eq('${x[0]}')">${AV()===x[0]?"✅ مختار":"اختيار"}</button>`:`<button class="a p" onclick="TK.by('${x[0]}',${x[1]})">شراء بـ ${x[1]} 🦪</button>`}</div>`).join("")};
TK.by=(e,c)=>{if(pts()<c){alert("رصيدك مش كفاية. ذاكر واكسب لآلئ أكتر.");return}const o=G("rl_own",["🦪"]);store("rl_pts",pts()-c);o.push(e);store("rl_own",o);store("rl_av",e);TK.shop()};
TK.eq=e=>{store("rl_av",e);TK.shop()};

// --- عداد الاختبارات
TK.cd=()=>{const l=G("rl_cd",[]),left=SUBJ.reduce((a,s,k)=>a+LES[s[0]].filter((_,i)=>!done[k+"-"+i]).length,0);box().innerHTML=BK+`<h2>⏳ عداد الاختبارات</h2><input type="text" id="cn" placeholder="اسم الاختبار (مثال: رياضيات)"><input type="date" id="cdt"><button class="btn" onclick="TK.cda()">إضافة</button>`+l.map((x,i)=>{const d=Math.ceil((new Date(x.d+"T00:00:00")-Date.now())/864e5);return `<div class="card"><b>${E(x.n)}</b>: ${d>0?`باقي <b>${d}</b> يوم`:d===0?"النهاردة! 💪":"عدّى"}${d>0?`<p class="note">ذاكر ${Math.ceil(left/d)} درس يوميًا عشان تخلّص الـ${left} درس المتبقيين قبله.</p>`:""}<button class="a" onclick="TK.cdx(${i})">حذف</button></div>`}).join("")};
TK.cda=()=>{const n=$$("cn").value.trim(),d=$$("cdt").value;if(!n||!d)return;const l=G("rl_cd",[]);l.push({n,d});store("rl_cd",l);TK.cd()};
TK.cdx=i=>{const l=G("rl_cd",[]);l.splice(i,1);store("rl_cd",l);TK.cd()};

// --- اقرأ لي الدرس (صوت عربي)
TK.tts=()=>{box().innerHTML=BK+`<h2>🔊 اقرأ لي الدرس</h2><select id="tk" onchange="TK.tl()">${subOpts()}</select><select id="ti"></select><button class="btn" onclick="TK.ts()">▶ اقرأ</button><button class="a" onclick="window.speechSynthesis&&speechSynthesis.cancel()">⏹ إيقاف</button>${"speechSynthesis" in window?"":'<p class="note">المتصفح ده مش بيدعم القراءة الصوتية.</p>'}`;TK.tl()};
TK.tl=()=>{$$("ti").innerHTML=LES[SUBJ[+$$("tk").value][0]].map((l,i)=>`<option value="${i}">${l[0]}</option>`).join("")};
TK.ts=()=>{if(!("speechSynthesis" in window))return;const l=LES[SUBJ[+$$("tk").value][0]][+$$("ti").value],u=new SpeechSynthesisUtterance(l[0]+". "+l[1]+". "+l[2].map(x=>x[0]+": "+x[1]).join(". "));u.lang="ar-SA";speechSynthesis.cancel();speechSynthesis.speak(u)};

if(!TABS.includes("tools"))TABS.push("tools");const _tab=tab;tab=function(t){_tab(t);if(t==="tools")TK.menu()};
})();

// ===== إضافات جديدة: القاموس، تحدي اليوم، اختبار الدرس، الشهادات، معلومة اليوم، تذكير المذاكرة =====
(()=>{
const $$=id=>document.getElementById(id),box=()=>$$("tbox");
const E=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const G=(k,d)=>{const v=store(k);return v==null?d:v};
const day=()=>Math.floor(Date.now()/864e5);
const add=n=>{store("rl_pts",G("rl_pts",0)+n);store("rl_tot",G("rl_tot",0)+n)};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shR=(a,r)=>{a=a.slice();for(let i=a.length;i>1;i--){const j=r()*i|0;[a[i-1],a[j]]=[a[j],a[i-1]]}return a};
const sh=a=>shR(a,Math.random);
const BK='<button class="a" onclick="TK.menu()">‹ أدواتي</button>';
const terms=()=>{const o=[];SUBJ.forEach((s,k)=>LES[s[0]].forEach((l,i)=>l[2].forEach(t=>o.push({t:t[0],m:t[1],k,i}))));return o};
const norm=s=>String(s).replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase();

// --- القائمة: معلومة اليوم + الأدوات الجديدة
const _menu=TK.menu;
TK.menu=()=>{_menu();const T=terms(),r=rng(day()*7+1),f=T[r()*T.length|0];
 box().insertAdjacentHTML("beforeend",`<h3 style="margin:18px 0 0">أدوات جديدة</h3><div class="grid">`+[["🏅","تحدي اليوم","dc"],["📖","القاموس","gl"],["🧪","اختبار من الدرس","lq"],["🎓","شهاداتي","ct"],["🔔","تذكير المذاكرة","rm"]].map(x=>`<button class="sc" onclick="TK.${x[2]}()"><span>${x[0]}</span>${x[1]}</button>`).join("")+`</div><div class="card"><b>💡 معلومة اليوم</b><p style="margin:6px 0 0"><b>${E(f.t)}:</b> ${E(f.m)}</p><p class="note" style="margin:4px 0 0;text-align:start">${E(SUBJ[f.k][1])} · ${E(LES[SUBJ[f.k][0]][f.i][0])}</p></div>`)};

// --- القاموس
TK.gl=()=>{box().innerHTML=BK+`<h2>📖 القاموس</h2><input type="text" id="gq" placeholder="ابحث عن أي مصطلح" oninput="TK.gs()"><div id="gr"></div>`;TK.gs()};
TK.gs=()=>{const q=norm($$("gq").value.trim()),T=terms();let r=q?T.filter(x=>norm(x.t).includes(q)||norm(x.m).includes(q)):T.slice(0,0);
 $$("gr").innerHTML=!q?'<p class="note">اكتب كلمة وهتظهر معناها والدرس اللي فيه.</p>':!r.length?'<p class="note">مفيش نتائج.</p>':r.slice(0,30).map(x=>`<div class="card"><b>${E(x.t)}</b><p style="margin:4px 0">${E(x.m)}</p><p class="note" style="margin:0;text-align:start">${E(SUBJ[x.k][1])} · ${E(LES[SUBJ[x.k][0]][x.i][0])}</p><button class="a" onclick="tab('subj');openPage(${x.k},${x.i})">افتح الدرس</button></div>`).join("")};

// --- تحدي اليوم
let dcq=null,dca=[];
TK.dc=()=>{const d=G("rl_dc",null),h=G("rl_dch",[]);
 const hist=h.length?`<div class="card"><b>آخر التحديات</b>`+h.slice(-7).reverse().map(x=>`<div class="pl">${new Date(x.d*864e5).toLocaleDateString("ar-EG")} — <b>${x.s}/5</b></div>`).join("")+`</div>`:"";
 if(d&&d.d===day()){box().innerHTML=BK+`<h2>🏅 تحدي اليوم</h2><div class="card" style="text-align:center"><div class="big">${d.s} / 5</div><p>خلصت تحدي النهارده ✅ ارجع بكرة لتحدي جديد.</p></div>`+hist;return}
 const r=rng(day()),p=[];SUBJ.forEach((s,k)=>s[2].forEach((q,i)=>p.push({k,i,q})));
 dcq=shR(p,r).slice(0,5).map(x=>({k:x.k,i:x.i,t:x.q[0],c:x.q[1],o:shR(x.q.slice(1,5),r)}));dca=[];
 box().innerHTML=BK+`<h2>🏅 تحدي اليوم</h2><p class="note">5 أسئلة من كل المواد. تحدي واحد في اليوم، وبيكسبك لآلئ.</p>`+dcq.map((q,n)=>`<div class="card"><p class="q"><b>${n+1}.</b> ${q.t}</p>`+q.o.map((o,j)=>`<label class="o"><input type="radio" name="d${n}" onchange="TK.dp(${n},${j})"> ${o}</label>`).join("")+`</div>`).join("")+`<button class="btn" onclick="TK.de()">تسليم التحدي</button>`};
TK.dp=(n,j)=>{dca[n]=j};
TK.de=()=>{if(!dcq)return;const q=dcq;dcq=null;let ok=0;const rev=G("rl_rev",[]),ss=G("rl_ss",{});
 q.forEach((x,n)=>{const r=x.o[dca[n]]===x.c,key=x.k+"|"+x.i;ss[x.k]=ss[x.k]||[0,0];ss[x.k][1]++;if(r){ok++;ss[x.k][0]++;const z=rev.indexOf(key);if(z>-1)rev.splice(z,1)}else if(!rev.includes(key))rev.push(key)});
 store("rl_rev",rev);store("rl_ss",ss);const g=ok*2+5;add(g);store("rl_dc",{d:day(),s:ok});const h=G("rl_dch",[]);h.push({d:day(),s:ok});store("rl_dch",h.slice(-30));
 box().innerHTML=BK+`<div class="card"><h2>نتيجتك: ${ok} من 5</h2><p>🦪 كسبت ${g} لؤلؤة. الأسئلة الغلط اتحفظت في المراجعة الذكية.</p></div>`+q.map((x,i)=>{const r=x.o[dca[i]]===x.c;return `<div class="card" style="border:2px solid var(--${r?"ok":"bad"})"><p class="q"><b>${i+1}.</b> ${x.t}</p><p>${r?"✅":"❌"} ${dca[i]==null?"ما جاوبتش":"إجابتك: "+x.o[dca[i]]}</p>${r?"":`<p>الصح: <b>${x.c}</b></p>`}</div>`}).join("")};

// --- اختبار من الدرس (يتولد من مصطلحات الدرس)
let lqq=null,lqa=[];
TK.lq=()=>{box().innerHTML=BK+`<h2>🧪 اختبار من الدرس</h2><p class="note">اختار درس وهنعملك اختبار من مصطلحاته ومعانيه.</p><select id="lk" onchange="TK.ll()">${SUBJ.map((s,k)=>`<option value="${k}">${s[1]}</option>`).join("")}</select><select id="li"></select><button class="btn" onclick="TK.ls()">ابدأ</button>`;TK.ll()};
TK.ll=()=>{$$("li").innerHTML=LES[SUBJ[+$$("lk").value][0]].map((l,i)=>`<option value="${i}">${E(l[0])}</option>`).join("")};
TK.ls=()=>{const k=+$$("lk").value,i=+$$("li").value,l=LES[SUBJ[k][0]][i],all=terms().filter(x=>x.m),own=l[2];
 if(own.length<2){alert("الدرس ده مصطلحاته قليلة. جرب درس تاني.");return}
 lqq=sh(own).map((t,n)=>{const rev=n%2===1;if(rev){const w=sh(all.filter(x=>x.t!==t[0])).slice(0,3).map(x=>x.t);return {t:`أي مصطلح معناه: «${t[1]}»؟`,c:t[0],o:sh([t[0],...w])}}
  const w=sh(all.filter(x=>x.m!==t[1])).slice(0,3).map(x=>x.m);return {t:`ما معنى «${t[0]}»؟`,c:t[1],o:sh([t[1],...w])}});lqa=[];
 box().innerHTML=BK+`<h2>🧪 ${E(l[0])}</h2>`+lqq.map((q,n)=>`<div class="card"><p class="q"><b>${n+1}.</b> ${E(q.t)}</p>`+q.o.map((o,j)=>`<label class="o"><input type="radio" name="l${n}" onchange="TK.lp(${n},${j})"> ${E(o)}</label>`).join("")+`</div>`).join("")+`<button class="btn" onclick="TK.le()">تسليم</button>`};
TK.lp=(n,j)=>{lqa[n]=j};
TK.le=()=>{if(!lqq)return;const q=lqq;lqq=null;let ok=0;q.forEach((x,n)=>{if(x.o[lqa[n]]===x.c)ok++});add(ok);
 box().innerHTML=BK+`<div class="card"><h2>نتيجتك: ${ok} من ${q.length}</h2><p>🦪 كسبت ${ok} لؤلؤة.</p></div>`+q.map((x,i)=>{const r=x.o[lqa[i]]===x.c;return `<div class="card" style="border:2px solid var(--${r?"ok":"bad"})"><p class="q"><b>${i+1}.</b> ${E(x.t)}</p><p>${r?"✅":"❌"} ${lqa[i]==null?"ما جاوبتش":"إجابتك: "+E(x.o[lqa[i]])}</p>${r?"":`<p>الصح: <b>${E(x.c)}</b></p>`}</div>`}).join("")};

// --- الشهادات
TK.ct=()=>{const nm=G("rl_name",""),el=SUBJ.map((s,k)=>({k,n:s[1],t:LES[s[0]].length,d:LES[s[0]].filter((_,i)=>done[k+"-"+i]).length}));
 box().innerHTML=BK+`<h2>🎓 شهاداتي</h2><p class="note">اكتب اسمك، وأي مادة تخلص كل دروسها (علامة «تمت مذاكرته») تقدر تطلع شهادتها.</p><input type="text" id="cnm" value="${E(nm)}" placeholder="اسمك" onchange="store('rl_name',this.value.trim())">`+el.map(x=>x.d>=x.t?`<div class="card"><b>🏆 ${E(x.n)}</b> <button class="a p" onclick="TK.cg(${x.k})">إصدار الشهادة</button></div>`:`<div class="card"><b>${E(x.n)}</b><div class="bar" style="margin-top:6px"><i style="width:${Math.round(x.d/x.t*100)}%"></i></div><p class="note" style="margin:4px 0 0">${x.d} من ${x.t} درس</p></div>`).join("")+`<div id="cout"></div>`};
TK.cg=k=>{const nm=($$("cnm").value.trim())||"الطالب المجتهد";store("rl_name",nm);const c=document.createElement("canvas");c.width=1000;c.height=700;const x=c.getContext("2d");
 x.fillStyle="#fffdf6";x.fillRect(0,0,1000,700);x.strokeStyle="#d9a441";x.lineWidth=14;x.strokeRect(24,24,952,652);x.strokeStyle="#0a2f4a";x.lineWidth=3;x.strokeRect(46,46,908,608);
 x.direction="rtl";x.textAlign="center";const F='"IBM Plex Sans Arabic",Tahoma,Arial,sans-serif';
 const T=(s,y,sz,col,w)=>{x.font=(w||"700")+" "+sz+"px "+F;x.fillStyle=col;x.fillText(s,500,y)};
 T("🦪",130,60,"#0a2f4a");T("شهادة إنجاز",210,58,"#0a2f4a");T("تشهد تطبيقة رفيق معاذ الدراسي بأن",285,28,"#4d6b7c","400");
 T(nm,370,54,"#1b7f8c");T("أنهى بنجاح جميع دروس مادة",440,28,"#4d6b7c","400");T(SUBJ[k][1],515,50,"#a8680a");
 T(new Date().toLocaleDateString("ar-EG"),600,24,"#4d6b7c","400");T("رفيق معاذ الدراسي — من صنع معاذ السيد محمد ثابت ومحمد عبدالعظيم",640,20,"#4d6b7c","400");
 const u=c.toDataURL("image/png");$$("cout").innerHTML=`<div class="card" style="text-align:center"><img src="${u}" alt="الشهادة" style="width:100%;border-radius:10px"><a class="a p" download="certificate-${k}.png" href="${u}">تحميل الشهادة</a><p class="note">لو التحميل ما اشتغلش، اضغط على الصورة مطولًا واحفظها.</p></div>`;add(10)};

// --- تذكير المذاكرة
TK.rm=()=>{const r=G("rl_rm",{t:"18:00",on:0}),ok="Notification" in window;
 box().innerHTML=BK+`<h2>🔔 تذكير المذاكرة</h2><p class="note">بيفكرك في وقت المذاكرة كل يوم. التذكير بيشتغل والتطبيق مفتوح في المتصفح (مفيش خادم يبعت إشعارات والتطبيق مقفول).</p>`+(ok?`<input type="time" id="rt" value="${r.t}" style="font:inherit;width:100%;padding:10px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink)"><button class="btn" onclick="TK.rs(1)">${r.on?"تحديث وتفعيل":"تفعيل التذكير"}</button>${r.on?`<button class="btn alt" onclick="TK.rs(0)">إيقاف التذكير</button><p class="note">مفعّل الساعة ${r.t}</p>`:""}`:'<p class="note">المتصفح ده مش بيدعم الإشعارات.</p>')};
TK.rs=async on=>{const t=$$("rt")?$$("rt").value:"18:00";if(on){try{const p=await Notification.requestPermission();if(p!=="granted"){alert("لازم تسمح بالإشعارات من إعدادات المتصفح.");return}}catch(e){return}}
 store("rl_rm",{t:t||"18:00",on:on?1:0,last:0});TK.rm()};
setInterval(()=>{try{const r=store("rl_rm");if(!r||!r.on||!("Notification" in window)||Notification.permission!=="granted")return;const n=new Date(),hm=String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0");
 if(hm===r.t&&r.last!==day()){r.last=day();store("rl_rm",r);new Notification("رفيق معاذ الدراسي",{body:"حان وقت المذاكرة. ابدأ بدرس صغير وكمّل تحدي اليوم 🦪"})}}catch(e){}},30000);
})();

// ===== الدفعة الثانية: رفيق، ممالك المواد، نقطة ضعفك، تحدي الذاكرة، زعيم الأخطاء، بطولة الأصدقاء، صندوق المفاجآت، تقويم، مقارنة، شرح تاني، وضع المعلم، إذاعة =====
(()=>{
const $$=id=>document.getElementById(id),box=()=>$$("tbox");
const E=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const G=(k,d)=>{const v=store(k);return v==null?d:v};
const day=()=>Math.floor(Date.now()/864e5);
const pts=()=>G("rl_pts",0),tot=()=>G("rl_tot",0);
const add=n=>{store("rl_pts",pts()+n);store("rl_tot",tot()+n)};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shR=(a,r)=>{a=a.slice();for(let i=a.length;i>1;i--){const j=r()*i|0;[a[i-1],a[j]]=[a[j],a[i-1]]}return a};
const sh=a=>shR(a,Math.random);
const BK='<button class="a" onclick="TK.menu()">‹ أدواتي</button>';
const doneN=()=>Object.keys(done).filter(k=>done[k]).length;
const terms=()=>{const o=[];SUBJ.forEach((s,k)=>LES[s[0]].forEach((l,i)=>l[2].forEach(t=>o.push({t:t[0],m:t[1],k,i}))));return o};
const subOpts=()=>SUBJ.map((s,k)=>`<option value="${k}">${s[1]}</option>`).join("");
const mq=(q,k)=>({t:q[0],c:q[1],o:sh(q.slice(1,5)),k});
const rv=(qs,a,pre)=>qs.map((x,i)=>{const r=x.o[a[i]]===x.c;return `<div class="card" style="border:2px solid var(--${r?"ok":"bad"})"><p class="q"><b>${i+1}.</b> ${E(x.t)}</p><p>${r?"✅":"❌"} ${a[i]==null?"ما جاوبتش":"إجابتك: "+E(x.o[a[i]])}</p>${r?"":`<p>الصح: <b>${E(x.c)}</b></p>`}</div>`}).join("");

// --- مشغّل اختبار عام
let Q=null;
const runQ=(title,qs,fin)=>{Q={qs,a:[],fin};box().innerHTML=BK+`<h2>${title}</h2>`+qs.map((q,n)=>`<div class="card"><p class="q"><b>${n+1}.</b> ${E(q.t)}</p>`+q.o.map((o,j)=>`<label class="o"><input type="radio" name="g${n}" onchange="TK.qp(${n},${j})"> ${E(o)}</label>`).join("")+`</div>`).join("")+`<button class="btn" onclick="TK.qe()">تسليم</button>`};
TK.qp=(n,j)=>{if(Q)Q.a[n]=j};
TK.qe=()=>{if(!Q)return;const q=Q;Q=null;let ok=0;q.qs.forEach((x,n)=>{if(x.o[q.a[n]]===x.c)ok++});const g=q.fin(ok,q.qs.length);
 box().innerHTML=BK+`<div class="card"><h2>نتيجتك: ${ok} من ${q.qs.length}</h2><p>🦪 كسبت ${g} لؤلؤة.</p></div>`+rv(q.qs,q.a)};

// --- رفيق (الشخصية)
const prev=G("rl_lv",day());store("rl_lv",day());
const ST=[[0,"🫧","فقاعة رفيق"],[25,"🦪","محارة صغيرة"],[75,"🐚","صدفة لامعة"],[150,"🐙","أخطبوط ذكي"],[300,"🐬","دلفين سريع"],[600,"🐳","حوت حكيم"]];
const stage=()=>{let s=0;ST.forEach((x,i)=>{if(tot()>=x[0])s=i});return s};
const say=()=>{const dd=day()-prev,ss=G("rl_ss",{}),w=SUBJ.map((s,k)=>({k,a:ss[k]})).filter(x=>x.a&&x.a[1]>=3&&x.a[0]/x.a[1]<.6).sort((a,b)=>a.a[0]/a.a[1]-b.a[0]/b.a[1])[0],sn=(store("rl_st")||{}).n||0;
 if(dd>=2)return `وحشتني! بقالك ${dd} أيام ما فتحتش. نبدأ بتحدي اليوم؟`;
 if(w)return `لاحظت إنك بتغلط في ${SUBJ[w.k][1]}. جرّب «زعيم الأخطاء» 👹`;
 if(sn>=3)return `🔥 ${sn} أيام متتالية! كمّل كده يا بطل.`;
 if(!doneN())return "يلا نبدأ أول درس النهارده!";
 return ["كل لؤلؤة بتبدأ بحبة رمل. ذاكر شوية النهارده 🦪","فخور بيك! درس صغير كل يوم بيعمل فرق كبير.","جاهز لتحدي اليوم؟"][day()%3]};
TK.rf=()=>{const s=stage(),n=ST[s+1];box().innerHTML=BK+`<h2>رفيق</h2><div class="card" style="text-align:center"><div style="font-size:4rem">${ST[s][1]}</div><b>${ST[s][2]}</b><p>${E(say())}</p>${n?`<div class="bar"><i style="width:${Math.min(100,Math.round((tot()-ST[s][0])/(n[0]-ST[s][0])*100))}%"></i></div><p class="note">${n[0]-tot()} لؤلؤة ويتطور لـ ${n[1]} ${n[2]}</p>`:'<p class="note">وصل لأعلى مرحلة 🎉</p>'}</div><div class="card"><b>مراحل رفيق</b>`+ST.map((x,i)=>`<div class="pl">${x[1]} ${x[2]} — من ${x[0]} لؤلؤة ${i<=s?"✅":"🔒"}</div>`).join("")+`</div>`+(G("rl_tt",[]).length?`<div class="card"><b>ألقابك</b><p>${G("rl_tt",[]).map(E).join(" · ")}</p></div>`:"")};

// --- ممالك المواد + خريطة المعرفة
const RK=p=>p>=100?"إمبراطورية 👑":p>=80?"مملكة":p>=50?"قلعة":p>=20?"مدينة":"قرية";
TK.kg=()=>{box().innerHTML=BK+`<h2>🏰 ممالك المواد</h2><p class="note">كل مادة مملكة، وكل درس مرحلة. كل ما تخلص دروس أكتر مملكتك تكبر.</p>`+SUBJ.map((s,k)=>{const L=LES[s[0]],d=L.filter((_,i)=>done[k+"-"+i]).length,p=Math.round(d/L.length*100);return `<div class="card"><b>${EM[s[0]]} ${E(s[1])}</b> — ${RK(p)}<div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div><p class="note" style="margin:4px 0;text-align:start">${d} من ${L.length} مرحلة</p><button class="a p" onclick="TK.km(${k})">خريطة المملكة</button></div>`}).join("")};
TK.km=k=>{const s=SUBJ[k],L=LES[s[0]];let nx=L.findIndex((_,i)=>!done[k+"-"+i]);box().innerHTML=`<button class="a" onclick="TK.kg()">‹ الممالك</button><h2>${EM[s[0]]} خريطة ${E(s[1])}</h2><p class="note">الترتيب المقترح حسب الكتاب: ✅ خلصت · 👉 التالي · 🔒 الأفضل تخلص اللي قبله الأول (تقدر تفتحه برضه).</p>`+L.map((l,i)=>{const d=done[k+"-"+i],ic=d?"✅":i===nx?"👉":"🔒";return `<button class="les" onclick="tab('subj');openPage(${k},${i})"><b>${i+1}</b><span>${ic} ${E(l[0])}</span></button>`}).join("")};

// --- نقطة ضعفك
TK.wk=()=>{const ss=G("rl_ss",{}),rev=G("rl_rev",[]),rows=SUBJ.map((s,k)=>{const a=ss[k]||[0,0];return {k,n:s[1],t:a[1],p:a[1]?Math.round(a[0]/a[1]*100):null,w:rev.filter(x=>x.split("|")[0]==k).length}}).filter(r=>r.t>0).sort((a,b)=>a.p-b.p);
 box().innerHTML=BK+`<h2>🔎 اكتشف نقطة ضعفك</h2>`+(rows.length?rows.map(r=>`<div class="card"><b>${E(r.n)}</b> — دقتك ${r.p}% (${r.t} سؤال)<div class="bar" style="margin-top:6px"><i style="width:${r.p}%"></i></div><p class="note" style="margin:4px 0;text-align:start">${r.w} سؤال غلط محفوظ للمراجعة</p>${r.p<70?`<button class="a p" onclick="TK.wx(${r.k})">امتحان في المادة دي</button>`:""}</div>`).join("")+`<button class="btn" onclick="TK.rev()">راجع أخطاءك</button><button class="btn alt" onclick="TK.bs()">واجه زعيم الأخطاء</button>`:`<div class="card"><p>لسه مفيش بيانات. اعمل وضع الامتحان أو تحدي اليوم، وأنا هحلل إجاباتك وأقولك فين بتغلط.</p></div>`)};
TK.wx=k=>{TK.exam();$$("xs").value=String(k);TK.exs()};

// --- تحدي الذاكرة (من الدروس اللي خلصتها)
TK.mc=()=>{const d=G("rl_mc",null);if(d&&d.d===day()){box().innerHTML=BK+`<h2>🧠 تحدي الذاكرة</h2><div class="card" style="text-align:center"><div class="big">${d.s} / 5</div><p>خلصت تحدي الذاكرة النهارده. ارجع بكرة.</p></div>`;return}
 let T=terms().filter(x=>done[x.k+"-"+x.i]);if(T.length<4){box().innerHTML=BK+`<h2>🧠 تحدي الذاكرة</h2><div class="card"><p>التحدي ده بيسألك عن دروس خلصتها. علّم على دروس «تمت مذاكرته» وارجع.</p></div>`;return}
 const r=rng(day()*13+5),all=terms();
 const qs=shR(T,r).slice(0,5).map(t=>{const w=shR(all.filter(x=>x.m!==t.m),r).slice(0,3).map(x=>x.m);return {t:`ما معنى «${t.t}»؟ (${SUBJ[t.k][1]})`,c:t.m,o:shR([t.m,...w],r)}});
 runQ("🧠 تحدي الذاكرة",qs,(ok)=>{store("rl_mc",{d:day(),s:ok});const g=ok*2+3;add(g);return g})};

// --- زعيم الأخطاء
let B=null;
TK.bs=()=>{const ss=G("rl_ss",{}),rev=G("rl_rev",[]);let pool=rev.map(k=>k.split("|")).filter(x=>SUBJ[x[0]]&&SUBJ[x[0]][2][x[1]]).map(x=>({k:+x[0],i:+x[1],q:SUBJ[x[0]][2][x[1]]})),src="أخطائك";
 if(pool.length<5){const w=SUBJ.map((s,k)=>({k,p:ss[k]&&ss[k][1]?ss[k][0]/ss[k][1]:.5})).sort((a,b)=>a.p-b.p)[0].k;pool=SUBJ[w][2].map((q,i)=>({k:w,i,q}));src="مادة "+SUBJ[w][1]}
 B={hp:5,me:3,pool:sh(pool),n:0,src};TK.bn()};
TK.bn=()=>{if(B.hp<=0){add(15);store("rl_boss",G("rl_boss",0)+1);box().innerHTML=BK+`<div class="card" style="text-align:center"><div style="font-size:3rem">🏆</div><h2>هزمت الزعيم!</h2><p>🦪 كسبت 15 لؤلؤة. انتصاراتك: ${G("rl_boss",0)}</p></div><button class="btn" onclick="TK.bs()">زعيم جديد</button>`;B=null;return}
 if(B.me<=0){add(2);box().innerHTML=BK+`<div class="card" style="text-align:center"><div style="font-size:3rem">💀</div><h2>الزعيم غلبك المرة دي</h2><p>🦪 كسبت 2 لؤلؤة. راجع أخطاءك وارجع.</p></div><button class="btn" onclick="TK.bs()">حاول تاني</button>`;B=null;return}
 const p=B.pool[B.n++%B.pool.length],q=mq(p.q,p.k);
 box().innerHTML=BK+`<h2>👹 زعيم الأخطاء</h2><p class="note">من ${E(B.src)}</p><div class="card"><p>الزعيم: ${"💚".repeat(B.hp)} · أنت: ${"❤️".repeat(B.me)}</p><p class="q">${E(q.t)}</p><div id="bo"></div></div>`;
 q.o.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{const ok=o===q.c;[...$$("bo").children].forEach(x=>{x.disabled=true;if(x.textContent===q.c)x.style.borderColor="var(--ok)"});
  const rev=G("rl_rev",[]),key=p.k+"|"+p.i,z=rev.indexOf(key);if(ok){B.hp--;if(z>-1){rev.splice(z,1);store("rl_rev",rev)}}else{B.me--;b.style.borderColor="var(--bad)";if(z<0){rev.push(key);store("rl_rev",rev)}}
  const n=document.createElement("button");n.className="btn";n.textContent=ok?"✅ ضربة! كمّل":"❌ غلط. كمّل";n.onclick=TK.bn;$$("bo").after(n)};$$("bo").appendChild(b)})};

// --- بطولة الأصدقاء
let D=null;
TK.du=()=>{box().innerHTML=BK+`<h2>🥊 بطولة الأصدقاء</h2><p class="note">جهاز واحد: كل لاعب بيجاوب نفس الـ5 أسئلة، والأكتر إجابات صح يكسب، ولو تعادلوا الأسرع.</p><input type="text" id="p1" placeholder="اسم اللاعب الأول"><input type="text" id="p2" placeholder="اسم اللاعب التاني"><select id="ds"><option value="-1">كل المواد</option>${subOpts()}</select><button class="btn" onclick="TK.dus()">ابدأ</button>`};
TK.dus=()=>{const k=+$$("ds").value,p=[];SUBJ.forEach((s,j)=>{if(k<0||j===k)s[2].forEach(q=>p.push(mq(q,j)))});D={n:[$$("p1").value.trim()||"اللاعب 1",$$("p2").value.trim()||"اللاعب 2"],q:sh(p).slice(0,5),r:[],pl:0,i:0,ok:0,t:0};TK.dn()};
TK.dn=()=>{box().innerHTML=BK+`<div class="card" style="text-align:center"><h2>جاهز يا ${E(D.n[D.pl])}؟</h2><button class="btn" onclick="TK.dq()">ابدأ</button></div>`;D.i=0;D.ok=0;D.t=0};
TK.dq=()=>{if(D.i>=D.q.length){D.r[D.pl]={ok:D.ok,t:D.t};if(D.pl===0){D.pl=1;TK.dn()}else TK.dr();return}
 const q=D.q[D.i],t0=Date.now();box().innerHTML=`<p class="note">${E(D.n[D.pl])} — سؤال ${D.i+1} من ${D.q.length}</p><div class="card"><p class="q">${E(q.t)}</p><div id="do"></div></div>`;
 q.o.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{D.t+=Date.now()-t0;if(o===q.c)D.ok++;D.i++;TK.dq()};$$("do").appendChild(b)})};
TK.dr=()=>{const a=D.r[0],b=D.r[1],w=a.ok!==b.ok?(a.ok>b.ok?0:1):(a.t!==b.t?(a.t<b.t?0:1):-1);
 box().innerHTML=BK+`<div class="card" style="text-align:center"><h2>${w<0?"تعادل 🤝":"🏆 الفائز: "+E(D.n[w])}</h2></div>`+[0,1].map(i=>`<div class="card"><b>${E(D.n[i])}</b><p>صح: ${D.r[i].ok} من ${D.q.length} · الوقت: ${(D.r[i].t/1000).toFixed(1)} ثانية</p></div>`).join("")+`<button class="btn" onclick="TK.du()">بطولة جديدة</button>`};

// --- صندوق المفاجآت
const TT=["🌟 نجم الفصل","🦉 حكيم المذاكرة","⚡ سريع البديهة","🧭 مستكشف المعرفة","🔥 مشتعل","🎯 قناص الإجابات"];
TK.bx=()=>{const e=Math.floor(tot()/40),o=G("rl_bx",0),a=e-o;box().innerHTML=BK+`<h2>🎁 صندوق المفاجآت</h2><div class="card" style="text-align:center"><div style="font-size:4rem">🎁</div><p>عندك <b>${a>0?a:0}</b> صندوق. بتكسب صندوق جديد كل 40 لؤلؤة.</p>${a>0?`<button class="btn" onclick="TK.bo()">افتح صندوق</button>`:`<p class="note">متبقي ${40-tot()%40} لؤلؤة للصندوق الجاي</p>`}</div><div id="bxr"></div>`};
TK.bo=()=>{const e=Math.floor(tot()/40),o=G("rl_bx",0);if(e-o<=0)return;store("rl_bx",o+1);const r=Math.random();let m;
 if(r<.5){const n=5+Math.floor(Math.random()*11);add(n);m=`🦪 ${n} لؤلؤة`}else if(r<.75){const n=20+Math.floor(Math.random()*11);add(n);m=`🦪✨ ${n} لؤلؤة`}else if(r<.9){const l=G("rl_tt",[]),f=TT.filter(x=>!l.includes(x));if(f.length){const t=f[Math.random()*f.length|0];l.push(t);store("rl_tt",l);m=`لقب جديد: ${t}`}else{add(15);m="🦪 15 لؤلؤة"}}else{add(50);m="💎 الجائزة الكبرى: 50 لؤلؤة!"}
 TK.bx();$$("bxr").innerHTML=`<div class="card" style="text-align:center;border:2px solid var(--gold)"><b>🎉 طلع لك:</b><p>${m}</p></div>`};

// --- تقويم الدراسة (بيسجل اليوم لما تحصل نشاط: لآلئ أو دروس)
const trk=()=>{try{const sg=tot()+"|"+doneN();if(G("rl_sig","")!==sg){store("rl_sig",sg);const d=G("rl_days",[]);if(!d.includes(day())){d.push(day());store("rl_days",d.slice(-120))}}}catch(e){}};
trk();setInterval(trk,8000);
TK.cal=()=>{trk();const d=G("rl_days",[]),t=day(),st=t-34-new Date(t*864e5).getUTCDay();let h="",c=0,miss=0;
 for(let i=0;i<42;i++){const x=st+i,f=x>t,on=d.includes(x);if(!f&&x>=t-29){on?c++:miss++}
  h+=`<div style="padding:8px 0;border-radius:8px;text-align:center;font-size:.85rem;background:${f?"transparent":on?"var(--ok)":"color-mix(in srgb,var(--bad) 22%,var(--card))"};color:${on?"#fff":"var(--ink)"};${x===t?"outline:2px solid var(--gold)":""}">${new Date(x*864e5).getUTCDate()}</div>`}
 box().innerHTML=BK+`<h2>📆 تقويم الدراسة</h2><p class="note">الأخضر: يوم ذاكرت فيه. الأحمر: يوم محتاج اهتمام.</p><div class="card"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:.75rem;color:var(--sub)">${["ح","ن","ث","ر","خ","ج","س"].map(x=>`<div>${x}</div>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:6px">${h}</div></div><div class="card"><p>آخر 30 يوم: ذاكرت <b>${c}</b> يوم، وفاتك <b>${miss}</b>.</p></div>`};

// --- مقارنة مستواك بنفسك
TK.cmp=()=>{const n=new Date(),ym=n.getFullYear()*12+n.getMonth(),mo=ms=>{const x=new Date(ms);return x.getFullYear()*12+x.getMonth()},
 ex=G("rl_ex",[]),dc=G("rl_dch",[]),dy=G("rl_days",[]);
 const f=m=>{const e=ex.filter(x=>mo(x.d)===m),c=dc.filter(x=>mo(x.d*864e5)===m),a=a=>a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length):null;return {ex:e.length,ep:a(e.map(x=>x.p)),cp:a(c.map(x=>x.s*20)),dd:dy.filter(x=>mo(x*864e5)===m).length}};
 const a=f(ym),b=f(ym-1),row=(l,x,y,u)=>{const ar=x==null||y==null?"":x>y?" ⬆️":x<y?" ⬇️":" ➖";return `<div class="card"><b>${l}</b><p style="margin:4px 0">الشهر ده: <b>${x==null?"—":x+u}</b>${ar} · الشهر اللي فات: ${y==null?"—":y+u}</p></div>`};
 box().innerHTML=BK+`<h2>📈 مقارنة مستواك بنفسك</h2>`+row("متوسط درجات الامتحانات",a.ep,b.ep,"%")+row("متوسط تحدي اليوم",a.cp,b.cp,"%")+row("عدد الامتحانات",a.ex,b.ex,"")+row("أيام المذاكرة",a.dd,b.dd,"")+`<p class="note">الأرقام بتتحسب من اللي سجلته في البرنامج من وقت التحديث ده.</p>`};

// --- اشرحلي بطريقة تانية (من غير ذكاء اصطناعي: 3 أشكال لنفس الدرس)
TK.ex2=()=>{box().innerHTML=BK+`<h2>🔄 اشرحلي بطريقة تانية</h2><select id="ek" onchange="TK.el()">${subOpts()}</select><select id="ei"></select><div class="mt"><button class="opt" onclick="TK.em(1)">مبسّط</button><button class="opt" onclick="TK.em(2)">سؤال وجواب</button><button class="opt" onclick="TK.em(3)">فكّر واكتشف</button></div><div id="eo"></div>`;TK.el()};
TK.el=()=>{$$("ei").innerHTML=LES[SUBJ[+$$("ek").value][0]].map((l,i)=>`<option value="${i}">${E(l[0])}</option>`).join("")};
TK.em=m=>{const l=LES[SUBJ[+$$("ek").value][0]][+$$("ei").value],T=l[2];let h=`<h3 class="hd">${E(l[0])}</h3>`;
 if(m===1)h+=`<div class="card"><b>الفكرة في جملة:</b><p>${E(l[1])}</p></div><div class="card"><b>كلمات لازم تعرفها:</b>`+T.map(t=>`<p style="margin:6px 0">• <b>${E(t[0])}</b> يعني ${E(t[1])}</p>`).join("")+`</div>`;
 else if(m===2)h+=T.map(t=>`<div class="card"><p><b>س:</b> يعني إيه ${E(t[0])}؟</p><p><b>ج:</b> ${E(t[1])}</p></div>`).join("")+`<div class="card"><p><b>س:</b> الدرس بيتكلم عن إيه؟</p><p><b>ج:</b> ${E(l[1])}</p></div>`;
 else h+=`<p class="note">اقرأ التعريف، فكّر في المصطلح، وبعدين اضغط تتأكد.</p>`+T.map(t=>`<details><summary>${E(t[1])}</summary><p><b>${E(t[0])}</b></p></details>`).join("");
 $$("eo").innerHTML=h};

// --- وضع المعلم
const cqApply=()=>{G("rl_cq",[]).forEach(c=>{if(SUBJ[c.k])SUBJ[c.k][2].push([c.q,c.c,c.w[0],c.w[1],c.w[2],2])})};cqApply();
TK.tc=()=>{const c=G("rl_cq",[]);box().innerHTML=BK+`<h2>👨‍🏫 وضع المعلم</h2><p class="note">ضيف أسئلة من عندك، وبتدخل في الامتحانات والألعاب والتحديات.</p><select id="tk2">${subOpts()}</select><input type="text" id="tq" placeholder="السؤال"><input type="text" id="tc" placeholder="الإجابة الصحيحة"><input type="text" id="tw1" placeholder="إجابة خطأ 1"><input type="text" id="tw2" placeholder="إجابة خطأ 2"><input type="text" id="tw3" placeholder="إجابة خطأ 3"><button class="btn" onclick="TK.ta()">حفظ السؤال</button>${c.length>=3?`<button class="btn alt" onclick="TK.tx()">اختبار من أسئلتي (${Math.min(10,c.length)})</button>`:""}<h3>أسئلتي (${c.length})</h3>`+c.map((x,i)=>`<div class="card"><b>${E(SUBJ[x.k][1])}</b><p style="margin:4px 0">${E(x.q)}</p><p class="note" style="margin:0;text-align:start">الصح: ${E(x.c)}</p><button class="a" onclick="TK.td(${i})">حذف</button></div>`).join("")};
TK.ta=()=>{const g=i=>$$(i).value.trim(),q=g("tq"),c=g("tc"),w=[g("tw1"),g("tw2"),g("tw3")];if(!q||!c||w.some(x=>!x)){alert("املا كل الخانات.");return}const k=+$$("tk2").value,l=G("rl_cq",[]);l.push({k,q,c,w});store("rl_cq",l);SUBJ[k][2].push([q,c,w[0],w[1],w[2],2]);TK.tc()};
TK.td=i=>{const l=G("rl_cq",[]),x=l[i];if(!x)return;const a=SUBJ[x.k][2],j=a.findIndex(y=>y[0]===x.q&&y[1]===x.c);if(j>-1)a.splice(j,1);l.splice(i,1);store("rl_cq",l);TK.tc()};
TK.tx=()=>{const qs=sh(G("rl_cq",[])).slice(0,10).map(x=>mq([x.q,x.c,...x.w],x.k));runQ("👨‍🏫 اختبار من أسئلتي",qs,ok=>{add(ok);return ok})};

// --- إذاعة رفيق (صوت)
TK.rd=()=>{const T=terms(),r=rng(day()*31+3),f=T[r()*T.length|0],dn=T.filter(x=>done[x.k+"-"+x.i]),src=shR(dn.length>=3?dn:T,Math.random).slice(0,3),nm=G("rl_name","يا بطل");
 const tx=`أهلاً ${nm}. هنا إذاعة رفيق. معلومة اليوم: ${f.t}، ${f.m}. مراجعة سريعة: `+src.map(x=>x.t+"، "+x.m).join(". ")+`. ${say()} بالتوفيق!`;
 box().innerHTML=BK+`<h2>📻 إذاعة رفيق</h2><div class="card"><p>${E(tx)}</p></div>`+("speechSynthesis" in window?`<button class="btn" id="rdp">▶ شغّل الإذاعة</button><button class="btn alt" onclick="speechSynthesis.cancel()">⏹ إيقاف</button>`:'<p class="note">المتصفح ده مش بيدعم الصوت، اقرأ النص.</p>')+`<p class="note">الصوت من المتصفح، وجودته بتفرق من جهاز لجهاز.</p>`;
 if($$("rdp"))$$("rdp").onclick=()=>{const u=new SpeechSynthesisUtterance(tx);u.lang="ar-SA";speechSynthesis.cancel();speechSynthesis.speak(u)}};

// --- ألوان كل مادة
const COL={math:"#e8590c",chem:"#7048e8",arab:"#2f9e44",deen:"#0b7285",wtn:"#c92a2a",geo:"#a8680a",osr:"#d6336c",eng:"#1971c2",tech:"#495057"};
const _rs=renderSubj;renderSubj=function(k,o){_rs(k,o);const b=$$("subjList");if(!b)return;if(k==null){b.style.removeProperty("--tide");b.querySelectorAll(".sc").forEach((x,i)=>{if(SUBJ[i])x.style.borderColor=COL[SUBJ[i][0]]||""})}else b.style.setProperty("--tide",COL[SUBJ[k][0]]||"")};

// --- كارت رفيق + معلومة عشوائية في الرئيسية
const hc=()=>{let c=$$("rfq");if(!c){const g=document.querySelector("#v-home .grid");if(!g)return;c=document.createElement("div");c.className="card";c.id="rfq";g.before(c)}
 const T=terms(),f=T[Math.random()*T.length|0],s=stage();c.innerHTML=`<div style="display:flex;gap:12px;align-items:center"><div style="font-size:2.6rem">${ST[s][1]}</div><div><b>${ST[s][2]}</b><p style="margin:2px 0">${E(say())}</p></div></div><p class="note" style="text-align:start;margin:8px 0 0">💡 <b>${E(f.t)}:</b> ${E(f.m)}</p>`};
const _home=home;home=function(){_home();hc()};try{hc()}catch(e){}

// --- القائمة
const _menu2=TK.menu;
TK.menu=()=>{_menu2();box().insertAdjacentHTML("beforeend",`<h3 style="margin:18px 0 0">مفاجآت ومنافسات</h3><div class="grid">`+[["🐙","رفيق","rf"],["🏰","ممالك المواد","kg"],["🔎","نقطة ضعفك","wk"],["🧠","تحدي الذاكرة","mc"],["👹","زعيم الأخطاء","bs"],["🥊","بطولة الأصدقاء","du"],["🎁","صندوق المفاجآت","bx"],["📆","تقويم الدراسة","cal"],["📈","مقارنة بنفسك","cmp"],["🔄","اشرحلي تاني","ex2"],["👨‍🏫","وضع المعلم","tc"],["📻","إذاعة رفيق","rd"]].map(x=>`<button class="sc" onclick="TK.${x[2]}()"><span>${x[0]}</span>${x[1]}</button>`).join("")+`</div>`)};
})();
/* ===== UX v2: خمسة أقسام + رئيسية جديدة (إضافة فوق الكود الأصلي) ===== */
(function(){try{
const $$=id=>document.getElementById(id),S=(k,d)=>{try{const v=store(k);return v==null?d:v}catch(e){return d}};
const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TKo=()=>TK;
// رسائل نجاح/خطأ
const tt=document.createElement("div");tt.id="ux-toast";tt.setAttribute("role","status");tt.setAttribute("aria-live","polite");document.body.appendChild(tt);
let tm;const toast=(m,err)=>{tt.textContent=m;tt.className="on"+(err?" err":"");clearTimeout(tm);tm=setTimeout(()=>tt.className="",2400)};
// أقسام جديدة
const mk=(id)=>{const d=document.createElement("div");d.id=id;d.className="view";d.hidden=true;$$("v-tools").after(d);return d};
mk("v-exams");mk("v-me");
// تتبع آخر درس
const _op=openPage;openPage=function(k,i){_op(k,i);try{store("rl_last",[k,i])}catch(e){}};
const _mark=mark;mark=function(k,i){const was=done[k+"-"+i];_mark(k,i);toast(was?"أُلغيت علامة المذاكرة":"أحسنت! تم تسجيل الدرس ✅")};
// فتح أداة (تعرض في صفحة الأدوات الأصلية وتبقى كل الميزات كما هي)
const go=fn=>{if(typeof TKo()[fn]!=="function"){toast("هذه الأداة غير متاحة الآن",1);return}tab("tools");TKo()[fn]()};
const tile=(ic,l,fn)=>typeof TKo()[fn]==="function"?`<button class="sc" onclick="UX.go('${fn}')"><span>${ic}</span>${l}</button>`:"";
const row=(ic,l,s,js)=>`<button class="ux-go" onclick="${js}"><i>${ic}</i><span class="grow">${l}${s?`<small>${s}</small>`:""}</span>‹</button>`;
window.UX={go,t:n=>tab(n),toast,q:k=>quiz(k)};
// التنقل: 5 أقسام
const nav=document.querySelector("nav");
nav.innerHTML=[["home","🏠","الرئيسية"],["subj","📚","التعلم"],["exams","📝","الاختبارات"],["game","🎮","الترفيه"],["me","👤","حسابي"]].map(x=>`<button data-t="${x[0]}"><b>${x[1]}</b>${x[2]}</button>`).join("");
const _tab=tab,MAP={les:"subj",ai:"subj",tools:"me",set:"me"};
const hubs=()=>{
 $$("v-exams").innerHTML=`<h2>📝 الاختبارات</h2><p class="note" style="text-align:start">امتحانات وتدريبات ومراجعة أخطائك.</p><div class="grid">`+[["📝","وضع الامتحان","exam"],["🔁","المراجعة الذكية","rev"],["🧪","اختبار من الدرس","lq"],["🏅","تحدي اليوم","dc"],["🔎","نقطة ضعفك","wk"],["👹","زعيم الأخطاء","bs"],["🧠","تحدي الذاكرة","mc"],["👨‍🏫","وضع المعلم","tc"],["⏳","عداد الاختبارات","cd"]].map(x=>tile(...x)).join("")+`</div><div class="ux-sec">اختبر نفسك في مادة</div><div class="ux-chips">`+SUBJ.map((s,k)=>`<button onclick="UX.q(${k})">${EM[s[0]]} ${esc(s[1])}</button>`).join("")+`</div>`;
 $$("v-me").innerHTML=`<h2>👤 حسابي</h2><div class="card"><div class="ux-row"><div class="grow"><b>${esc(S("rl_name","يا بطل"))}</b><div class="note" style="text-align:start;margin:2px 0 0">أنهيت ${Object.keys(done).filter(k=>done[k]).length} درس · سلسلة ${(S("rl_st",{})||{}).n||0} يوم</div></div></div></div><div class="ux-sec">الإحصائيات والإنجازات</div><div class="grid">`+[["📊","مستواي وإنجازاتي","st"],["🎓","شهاداتي","ct"],["📆","تقويم الدراسة","cal"],["📈","مقارنة بنفسك","cmp"]].map(x=>tile(...x)).join("")+`</div><div class="ux-sec">تنظيم الدراسة</div><div class="grid">`+[["📅","خطتي الدراسية","plan"],["⏱️","وضع التركيز","foc"],["🔔","تذكير المذاكرة","rm"],["🗒️","دفتر الملاحظات","nt"]].map(x=>tile(...x)).join("")+`</div><div class="ux-sec">المزيد</div>`+row("🎨","الإعدادات وتخصيص الشكل","الوضع الفاتح والداكن والألوان","UX.t('set')")+row("🧰","كل الأدوات","القائمة الكاملة","UX.go('menu')")+`<p class="credit">من صنع <b>معاذ السيد محمد ثابت</b> و<b>محمد عبدالعظيم</b> — فريق التمكين الرقمي</p>`;
};
tab=function(t){
 const m=MAP[t]||t;["exams","me"].forEach(x=>$$("v-"+x).hidden=true);
 if(t==="exams"||t==="me"){["home","subj","ai","game","set","les","tools"].forEach(x=>$$("v-"+x).hidden=true);hubs();$$("v-"+t).hidden=false;window.scrollTo(0,0)}
 else{_tab(t)}
 nav.querySelectorAll("button").forEach(b=>{const on=b.dataset.t===m;b.classList.toggle("on",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")});
};
nav.querySelectorAll("button").forEach(b=>b.onclick=()=>tab(b.dataset.t));
// التعلم: اختصارات فوق قائمة المواد
$$("v-subj").insertAdjacentHTML("afterbegin",`<div id="learnTools"></div>`);
const lt=()=>{$$("learnTools").innerHTML=`<div class="ux-chips">`+[["🤖","المساعد","ai"],["📖","القاموس","gl"],["🃏","البطاقات","fc"],["🔊","اقرأ لي الدرس","tts"],["🔄","اشرحلي تاني","ex2"],["🏰","ممالك المواد","kg"]].map(x=>x[2]==="ai"?`<button onclick="UX.t('ai')">${x[0]} ${x[1]}</button>`:typeof TKo()[x[2]]==="function"?`<button onclick="UX.go('${x[2]}')">${x[0]} ${x[1]}</button>`:"").join("")+`</div>`};lt();
// الترفيه: مكافآت وتحديات داخل قائمة الألعاب
$$("gHub").insertAdjacentHTML("beforeend",`<div class="ux-sec">تحديات ومكافآت</div><div class="grid">`+[["🎁","صندوق المفاجآت","bx"],["🏪","متجر اللآلئ","shop"],["🥊","بطولة الأصدقاء","du"],["🐙","رفيق","rf"],["📻","إذاعة رفيق","rd"]].map(x=>tile(...x)).join("")+`</div>`);
// الرئيسية
$$("v-home").innerHTML=`<div class="hero" id="uxHero"></div><div class="card"><b>تقدمك في الدروس</b><div class="bar" style="margin-top:8px"><i id="hp" style="width:0"></i></div><p class="note" id="ht"></p><div id="uxCont"></div></div><div id="uxTasks"></div><div class="ux-sec">اختصارات</div><div class="grid"><button class="sc" onclick="UX.t('subj')"><span>📚</span>التعلم</button><button class="sc" onclick="UX.t('exams')"><span>📝</span>الاختبارات</button><button class="sc" onclick="UX.t('game')"><span>🎮</span>الترفيه</button><button class="sc" onclick="UX.t('me')"><span>👤</span>حسابي</button></div><div id="uxAch"></div>`;
const nextLesson=()=>{for(let k=0;k<SUBJ.length;k++){const L=LES[SUBJ[k][0]];for(let i=0;i<L.length;i++)if(!done[k+"-"+i])return[k,i]}return null};
const renderHome=()=>{
 const nm=esc(S("rl_name","يا بطل")),h=new Date().getHours();
 $$("uxHero").innerHTML=`<span class="pearl"></span><h1>${h<12?"صباح الخير":h<18?"أهلًا":"مساء الخير"} يا ${nm}</h1><p>رفيق معاذ الدراسي</p>`;
 const lst=S("rl_last",null),nx=nextLesson();let c="";
 if(lst&&LES[SUBJ[lst[0]]&&SUBJ[lst[0]][0]]&&LES[SUBJ[lst[0]][0]][lst[1]])c=`<button class="btn" onclick="openPage(${lst[0]},${lst[1]})">▶ تابع: ${esc(LES[SUBJ[lst[0]][0]][lst[1]][0])}</button>`;
 $$("uxCont").innerHTML=c||`<div class="ux-empty"><b>📚</b>لم تفتح أي درس بعد. ابدأ من قسم التعلم.</div>`;
 const ss=S("rl_ss",{}),w=SUBJ.map((s,k)=>({k,a:ss[k]})).filter(x=>x.a&&x.a[1]>=3&&x.a[0]/x.a[1]<.6).sort((a,b)=>a.a[0]/a.a[1]-b.a[0]/b.a[1])[0];
 let t="";
 if(nx)t+=row("📖","ذاكر: "+esc(LES[SUBJ[nx[0]][0]][nx[1]][0]),esc(SUBJ[nx[0]][1]),`openPage(${nx[0]},${nx[1]})`);
 if(typeof TKo().dc==="function")t+=row("🏅","تحدي اليوم","","UX.go('dc')");
 if(typeof TKo().rev==="function")t+=row("🔁","المراجعة الذكية","","UX.go('rev')");
 $$("uxTasks").innerHTML=`<div class="ux-sec">مهام اليوم المقترحة</div>`+(t||`<div class="card ux-empty"><b>🎉</b>أنهيت كل الدروس!</div>`)+(w?`<div class="ux-sec">الخطوة التالية المقترحة</div>`+row("🎯","راجع "+esc(SUBJ[w.k][1]),`نسبتك ${Math.round(w.a[0]/w.a[1]*100)}% وتحتاج مراجعة`,`UX.q(${w.k})`):nx?`<div class="ux-sec">الخطوة التالية المقترحة</div>`+row("➡️","الدرس التالي: "+esc(LES[SUBJ[nx[0]][0]][nx[1]][0]),"",`openPage(${nx[0]},${nx[1]})`):"");
 const ex=S("rl_ex",[]).slice(-3).reverse(),tl=S("rl_tt",[]);let a="";
 ex.forEach(e=>a+=row("📝","امتحان: "+e.p+"%",new Date(e.d).toLocaleDateString("ar-EG"),"UX.t('exams')"));
 tl.slice(-2).forEach(x=>a+=row("🏆",esc(x),"لقب من صندوق المفاجآت","UX.go('bx')"));
 $$("uxAch").innerHTML=`<div class="ux-sec">آخر الإنجازات</div>`+(a||`<div class="card ux-empty"><b>🏆</b>لا إنجازات بعد. جرّب امتحانًا أو افتح صندوق المفاجآت.</div>`);
};
const _home=home;home=function(){_home();renderHome()};
// المواد/الأدوات: الحفاظ على مكان الطالب = زر «تابع» + openPage يحفظ آخر درس
const _rs=renderSubj;renderSubj=function(k,o){_rs(k,o);lt&&0};
tab("home");
}catch(e){console.error("UX v2",e)}})();

/* ===== UX v3: تقرير أسبوعي + تغطية المنهج + نسخ احتياطي ===== */
(function(){try{
const $$=id=>document.getElementById(id),S=(k,d)=>{try{const v=store(k);return v==null?d:v}catch(e){return d}};
const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const page=h=>{tab("tools");$$("tbox").innerHTML=`<button class="a" onclick="UX.t('me')">‹ حسابي</button>`+h};
UX.report=()=>{
 const now=Date.now(),d=Math.floor(now/864e5),days=S("rl_days",[]).filter(x=>x>d-7).length,
 ex=S("rl_ex",[]).filter(e=>e.d>now-6048e5),avg=ex.length?Math.round(ex.reduce((a,e)=>a+e.p,0)/ex.length):null,
 ss=S("rl_ss",{}),acc=SUBJ.map((s,k)=>({n:s[1],a:ss[k]})).filter(x=>x.a&&x.a[1]>=3).map(x=>({n:x.n,p:Math.round(x.a[0]/x.a[1]*100)})).sort((a,b)=>b.p-a.p);
 const empty=!days&&!ex.length&&!acc.length;
 let h=`<h2>📊 تقريري الأسبوعي</h2>`;
 if(empty)h+=`<div class="card ux-empty"><b>📭</b>لا توجد بيانات كافية بعد. ذاكر درسًا أو حل امتحانًا وسيظهر تقريرك هنا.</div>`;
 else{h+=`<div class="grid"><div class="card ux-empty"><b>${days}</b>يوم نشاط من 7</div><div class="card ux-empty"><b>${avg==null?"—":avg+"%"}</b>متوسط امتحانات الأسبوع (${ex.length})</div></div>`;
  if(acc.length){h+=`<div class="card"><p style="margin:0">💪 الأقوى: <b>${esc(acc[0].n)}</b> (${acc[0].p}%)</p>`+(acc.length>1?`<p style="margin:6px 0 0">🎯 تحتاج اهتمامًا: <b>${esc(acc[acc.length-1].n)}</b> (${acc[acc.length-1].p}%)</p>`:"")+`</div>`}
  h+=`<p class="note">الأرقام محسوبة من نشاطك المسجل فقط.</p>`}
 h+=`<div class="ux-sec">تغطية المنهج: ما لم تذاكره بعد</div>`;
 SUBJ.forEach((s,k)=>{const L=LES[s[0]],miss=L.map((l,i)=>[l,i]).filter(x=>!done[k+"-"+x[1]]);
  h+=`<details><summary>${EM[s[0]]} ${esc(s[1])} · ${L.length-miss.length}/${L.length}</summary>`+(miss.length?miss.map(x=>`<button class="ux-go" onclick="openPage(${k},${x[1]})"><i>📖</i><span class="grow">${esc(x[0][0])}</span>‹</button>`).join(""):`<p class="note">✅ ذاكرت كل الدروس</p>`)+`</details>`});
 page(h)};
UX.data=()=>page(`<h2>💾 بياناتي</h2><div class="card"><p style="margin:0">كل تقدمك محفوظ على هذا الجهاز فقط. خذ نسخة احتياطية قبل مسح بيانات المتصفح أو تغيير الجهاز.</p></div><button class="btn" onclick="UX.backup()">⬇️ تصدير نسخة احتياطية</button><label class="btn alt" style="text-align:center;cursor:pointer">⬆️ استعادة من نسخة<input type="file" accept=".json,application/json" hidden onchange="UX.restore(this.files[0])"></label><p class="note">الاستعادة تستبدل بيانات هذا الجهاز بما في الملف.</p>`);
UX.backup=()=>{try{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.indexOf("rl_")===0)o[k]=localStorage.getItem(k)}
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"rafiq",v:1,data:o})],{type:"application/json"}));a.download="rafiq-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();UX.toast("تم تصدير النسخة الاحتياطية ✅")}catch(e){UX.toast("تعذر التصدير",1)}};
UX.restore=f=>{if(!f)return;const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result),o=j&&j.app==="rafiq"&&j.data,ks=o?Object.keys(o):[];
 if(!ks.length||ks.some(k=>k.indexOf("rl_")!==0||typeof o[k]!=="string"))throw 0;
 if(!confirm("سيتم استبدال بياناتك الحالية بالنسخة ("+ks.length+" عنصر). متابعة؟"))return;
 ks.forEach(k=>localStorage.setItem(k,o[k]));UX.toast("تمت الاستعادة ✅ جارٍ التحديث");setTimeout(()=>location.reload(),900)}catch(e){UX.toast("ملف غير صالح، لم يتغير شيء",1)}};r.onerror=()=>UX.toast("تعذر قراءة الملف",1);r.readAsText(f)};
const _t=tab;tab=function(t){_t(t);if(t==="me")$$("v-me").insertAdjacentHTML("beforeend",`<div class="ux-sec">التقارير والبيانات</div><button class="ux-go" onclick="UX.report()"><i>📊</i><span class="grow">التقرير الأسبوعي وتغطية المنهج<small>من نشاطك الفعلي</small></span>‹</button><button class="ux-go" onclick="UX.data()"><i>💾</i><span class="grow">نسخة احتياطية واستعادة<small>حماية تقدمك</small></span>‹</button>`)};
}catch(e){console.error("UX v3",e)}})();

(() => {
  const actions = {
    "show-start": () => show("start"),
    match: startMatch,
    "true-false": startTF,
    math: startMath,
    subject: startWho,
    scramble: startScr,
    dive: startDive,
    snake: startSnake,
    atom: startAtom,
    escape: startEscape,
    millionaire: startMil,
    treasure: startTreasure,
    planets: startPlanets
  };
  document.querySelectorAll("[data-game-action]").forEach(button => {
    button.addEventListener("click", () => actions[button.dataset.gameAction]());
  });
  $("gback").addEventListener("click", () => {
    clearInterval(tfIv);
    show("gHub");
  });
})();

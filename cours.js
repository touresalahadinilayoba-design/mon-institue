(function(){
var K=document.body.getAttribute('data-m'),M=DATA.m[K];if(!M)return;
var T={fr:{back:"Toutes les matières",ret:"Retour",home:"Accueil",arrow:"←",plan:"Plan du cours",ch:"chapitres",live:"Cours en direct",form:"Individuel ou petit groupe",cta:"S’inscrire à ce cours",ctat:"Prêt à commencer ?",other:"Autres matières",reg:"S’inscrire",foot:"© Institut islamique en ligne",sw:"العربية",dir:"ltr",
 pt:"Plan de mémorisation : durée estimée",pc:"Chapitre",chap:"Chapitre",tot:"Total",pn:["Rythme lent","Rythme moyen","Rythme rapide"],lj:"lignes/jour",pvar:"variable selon l’élève",
 pset:"Modifiez les chiffres : le calcul se met à jour tout seul.",pjm:"Jours de cours par mois",phl:"Lignes par hizb",
 pnote:"Durées indicatives pour mémoriser du nouveau (révision et congés non comptés). Par défaut : environ 150 lignes par hizb (mushaf de Hafs : 15 lignes par page, environ 10 pages par hizb) et 20 jours de cours par mois. L’enseignant adapte le rythme à chaque élève.",
 site:"Ouvrir le site du livre ↗",frsite:"Version française du livre ↗",bkh:"Livre : Hisn al-Muslim (Forteresse du musulman)",bkn:"Livre : Les Quarante hadiths d’An-Nawawî",bkc:"Chapitre",loop:"Répéter en boucle",playch:"▶ Écouter le chapitre",play:"▶ Écouter",playar:"▶ Écouter (arabe)",playfr:"▶ Écouter (français)",stop:"■ Arrêter la lecture",rep:"À répéter",fois:"fois",hn:"Hadith",bload:"Chargement…",berr:"Contenu indisponible : vérifiez votre connexion internet ou ouvrez le site du livre.",novoice:"Aucune voix disponible pour cette langue sur cet appareil : installez-la dans les paramètres de votre appareil.",hfb:"Titres affichés en espagnol (source de secours).",bsh:"Texte et audio : hisnmuslim.com, diffusés depuis leur site (internet requis).",bsn:"Texte : projet libre Hadith API. La lecture vocale utilise la voix de votre appareil.",yr:"ans",tx:"Texte de la sourate",tl:"Chargement du texte…",te:"Texte indisponible : vérifiez votre connexion internet.",at:"Écouter la récitation",arec:"Récitant",asur:"Sourate",anote:"Le son est diffusé depuis un site externe : une connexion internet est nécessaire.",aerr:"Audio indisponible : vérifiez votre connexion internet."},
ar:{back:"جميع المواد",ret:"رجوع",home:"الرئيسية",arrow:"→",plan:"خطة الدراسة",ch:"فصول",live:"دروس مباشرة",form:"فردي أو في مجموعة صغيرة",cta:"سجّل في هذه المادة",ctat:"هل أنت مستعد للبدء؟",other:"مواد أخرى",reg:"التسجيل",foot:"© المعهد الإسلامي عبر الإنترنت",sw:"Français",dir:"rtl",
 pt:"خطة الحفظ: المدة التقديرية",pc:"الفصل",chap:"الفصل",tot:"المجموع",pn:["وتيرة بطيئة","وتيرة متوسطة","وتيرة سريعة"],lj:"أسطر/يوم",pvar:"يختلف حسب الطالب",
 pset:"عدّل الأرقام: يُحدَّث الحساب تلقائياً.",pjm:"أيام الدراسة في الشهر",phl:"عدد الأسطر في الحزب",
 pnote:"مدد تقريبية لحفظ الجديد (المراجعة والعطل غير محسوبة). الافتراضي: نحو 150 سطراً للحزب (مصحف حفص: 15 سطراً في الصفحة ونحو 10 صفحات للحزب) و20 يوم دراسة في الشهر. ويضبط المعلّم الوتيرة حسب مستوى كل طالب.",
 site:"فتح موقع الكتاب ↗",frsite:"النسخة الفرنسية ↗",bkh:"كتاب: حصن المسلم",bkn:"كتاب: الأربعون النووية",bkc:"الباب",loop:"تكرار متواصل",playch:"▶ استمع إلى الباب",play:"▶ استمع",playar:"▶ استمع (العربية)",playfr:"▶ استمع (الفرنسية)",stop:"■ إيقاف القراءة",rep:"التكرار",fois:"مرات",hn:"الحديث",bload:"جارٍ التحميل…",berr:"المحتوى غير متاح: تحقق من اتصالك بالإنترنت أو افتح موقع الكتاب.",novoice:"لا يوجد صوت متاح لهذه اللغة على هذا الجهاز: ثبّته من إعدادات جهازك.",hfb:"العناوين بالإسبانية (مصدر احتياطي).",bsh:"النص والصوت من hisnmuslim.com ويُبثّان من موقعهم (يلزم الإنترنت).",bsn:"النص من مشروع Hadith API الحر. وتستخدم القراءة الصوتية صوت جهازك.",yr:"سنة",tx:"نص السورة",tl:"جارٍ تحميل النص…",te:"النص غير متاح: تحقق من اتصالك بالإنترنت.",at:"الاستماع إلى التلاوة",arec:"القارئ",asur:"السورة",anote:"يُبثّ الصوت من موقع خارجي: يلزم اتصال بالإنترنت.",aerr:"الصوت غير متاح: تحقق من اتصالك بالإنترنت."}};
var L="fr";try{L=localStorage.getItem("lang")||"fr"}catch(e){}
if(!T[L])L="fr";
function $(id){return document.getElementById(id)}
function num(i){return i.toLocaleString(L==="ar"?"ar-EG":"fr")}
function fm(n){return n.toLocaleString(L==="ar"?"ar-EG":"fr",{maximumFractionDigits:1})}
// ---- plan de mémorisation (valeurs modifiables, enregistrées dans le navigateur) ----
var P=M.plan;
if(P){try{var sv=JSON.parse(localStorage.getItem("plan-"+K));
 if(sv&&sv.r&&sv.r.length===P.r.length&&sv.jm>0&&sv.hpl>0&&sv.r.every(function(x){return x>0})){P.r=sv.r;P.jm=sv.jm;P.hpl=sv.hpl}}catch(e){}}
function mo(n){var x=Math.max(0.5,Math.round(n*2)/2),s=fm(x);if(L!=="ar")return s+" mois";if(x===1)return "شهر واحد";if(x===2)return "شهران";return s+" "+(Number.isInteger(x)&&x<=10?"أشهر":"شهراً")}
function cell(h,k,isTot){var r=P.r[k];if(!(r>0&&P.jm>0&&P.hpl>0))return "—";var m=h*P.hpl/r/P.jm;return mo(m)+(isTot?"<br><small>≈ "+fm(Math.round(m/12*10)/10)+" "+T[L].yr+"</small>":"")}
function planHTML(t){var tot=0,rows="",hd="",ft="";
 P.r.forEach(function(r,k){hd+='<th>'+t.pn[k]+'<br><input class="pr" data-k="'+k+'" type="number" min="0.5" step="0.5" value="'+r+'" aria-label="'+t.pn[k]+'"> <small>'+t.lj+'</small></th>';ft+='<td data-h="TOT" data-k="'+k+'" data-t="1"></td>'});
 M.ch.forEach(function(c,i){var hz=P.h[i]||0;tot+=hz;
  rows+='<tr><th scope="row">'+t.chap+" "+num(i)+" : "+c[L].t+"</th>"+(hz?P.r.map(function(r,k){return '<td data-h="'+hz+'" data-k="'+k+'">'+cell(hz,k)+"</td>"}).join(""):'<td colspan="'+P.r.length+'">'+t.pvar+"</td>")+"</tr>"});
 ft=P.r.map(function(r,k){return '<td data-h="'+tot+'" data-k="'+k+'" data-t="1">'+cell(tot,k,true)+"</td>"}).join("");
 return '<section><h2>'+t.pt+'</h2><div class="pset"><p>'+t.pset+'</p><label>'+t.pjm+' <input id="pjm" type="number" min="1" max="31" value="'+P.jm+'"></label><label>'+t.phl+' <input id="phl" type="number" min="1" value="'+P.hpl+'"></label></div>'+
 '<div class="tw"><table class="plan" id="plan"><thead><tr><th>'+t.pc+"</th>"+hd+"</tr></thead><tbody>"+rows+'</tbody><tfoot><tr><th scope="row">'+t.tot+" ("+num(tot)+(L==="ar"?" حزباً)":" hizb)")+"</th>"+ft+'</tr></tfoot></table></div><p class="note">'+t.pnote+"</p></section>"}
function bindPlan(){
 function upd(){document.querySelectorAll("#plan td[data-h]").forEach(function(td){td.innerHTML=cell(+td.getAttribute("data-h"),+td.getAttribute("data-k"),!!td.getAttribute("data-t"))});
  try{localStorage.setItem("plan-"+K,JSON.stringify({r:P.r,jm:P.jm,hpl:P.hpl}))}catch(e){}}
 document.querySelectorAll(".pr").forEach(function(i){i.oninput=function(){P.r[+i.getAttribute("data-k")]=parseFloat(i.value)||0;upd()}});
 $("pjm").oninput=function(){P.jm=parseFloat(this.value)||0;upd()};
 $("phl").oninput=function(){P.hpl=parseFloat(this.value)||0;upd()};
}
// ---- audio de récitation ----
var A=M.audio;if(A&&!A.sel)A.sel=[0,0];
var LV=M.livre;
function aurl(){return A.rec[A.sel[0]][1]+("00"+(A.sel[1]+1)).slice(-3)+".mp3"}
function audioHTML(t){return '<section><h2>'+t.at+'</h2><div class="aud"><label>'+t.arec+' <select id="arec">'+A.rec.map(function(r,i){return '<option value="'+i+'"'+(i===A.sel[0]?" selected":"")+'>'+r[0]+'</option>'}).join("")+'</select></label><label>'+t.asur+' <select id="asur">'+A.s.map(function(n,i){return '<option value="'+i+'"'+(i===A.sel[1]?" selected":"")+'>'+num(i+1)+" . "+n+'</option>'}).join("")+'</select></label><audio id="aplay" controls preload="none" src="'+aurl()+'"></audio><p class="note" id="aerr" role="status"></p><h3 class="tx">'+t.tx+'</h3><div class="mushaf" id="atxt" lang="ar" dir="rtl"></div><p class="note">'+t.anote+'</p></div></section>'}
var TXT={},BSM="بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";
function base(x){return x.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/\u0671/g,"ا")}
function getJSON(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
// texte uthmani : API Quran.com, puis API Al Quran Cloud en secours
function fetchText(n){
 return getJSON("https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number="+n).then(function(j){return j.verses.map(function(v){return v.text_uthmani})})
 .catch(function(){return getJSON("https://api.alquran.cloud/v1/surah/"+n+"/quran-uthmani").then(function(j){return j.data.ayahs.map(function(a){return a.text})})})
 .then(function(a){if(!a.length)throw 0;var w=a[0].split(" ");if(n!==1&&n!==9&&w.length>4&&base(w[0])==="بسم"&&base(w[1])==="الله")a[0]=w.slice(4).join(" ");return a})}
function showText(n,a){var e=$("atxt");if(!e)return;e.innerHTML=(n!==1&&n!==9?'<p class="bsm">'+BSM+'</p>':"")+a.map(function(v,i){return v+' <span class="vn">﴿'+(i+1).toLocaleString("ar-EG")+'﴾</span>'}).join(" ")}
function loadText(){var n=A.sel[1]+1;if(TXT[n]){showText(n,TXT[n]);return}
 $("atxt").textContent=T[L].tl;
 fetchText(n).then(function(a){TXT[n]=a;if(A.sel[1]+1===n)showText(n,a)}).catch(function(){if(A.sel[1]+1===n&&$("atxt"))$("atxt").textContent=T[L].te})}
function bindAudio(){var au=$("aplay"),fb=false;
 function go(){var p=au.play();if(p&&p.catch)p.catch(function(){})}
 function chg(){A.sel=[+$("arec").value,+$("asur").value];fb=false;$("aerr").textContent="";au.src=aurl();go();loadText()}
 $("arec").onchange=chg;$("asur").onchange=chg;
 au.onerror=function(){var r=A.rec[A.sel[0]];if(r[2]&&!fb){fb=true;au.src=r[2]+("00"+(A.sel[1]+1)).slice(-3)+".mp3";go();return}$("aerr").textContent=T[L].aerr};
 loadText()}
// ---- livres avec audio (Hisn al-Muslim, Quarante hadiths) ----
function arr(j){return Array.isArray(j)?j:(j&&Array.isArray(j.content)?j.content:(Object.values(j||{}).find(Array.isArray)||[]))}
function https(u){return (u||"").replace(/^http:/,"https:")}
function bookHTML(t){var h=LV.t==="hisn";
 return '<section><h2>'+(h?t.bkh:t.bkn)+'</h2><div class="bk"><p><a class="btn vert" href="'+LV.site+'" target="_blank" rel="noopener">'+t.site+'</a>'+(LV.fr&&L==="fr"?' <a class="btn vert" href="'+LV.fr+'" target="_blank" rel="noopener">'+t.frsite+'</a>':"")+'</p>'+
 (h?'<div class="bkbar"><label>'+t.bkc+' <select id="hsel"><option>'+t.bload+'</option></select></label><label><input type="checkbox" id="hloop"> '+t.loop+'</label><button class="ctl" type="button" id="hall">'+t.playch+'</button></div><audio id="bkaudio" controls preload="none"></audio>':'<div class="bkbar"><button class="ctl" type="button" id="nstop">'+t.stop+'</button></div>')+
 '<p class="note" id="bkerr" role="status"></p><div id="bkbody"></div><p class="note">'+(h?t.bsh:t.bsn)+'</p></div></section>'}
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function arabic(txt){var p=mk("p","ar",txt);p.lang="ar";p.dir="rtl";return p}
// Hisn al-Muslim : index des chapitres puis chapitre choisi (source principale, puis source de secours)
var HS={idx:null,base:"",ch:{},sel:0,fb:false};
function hisnIndex(){if(HS.idx)return Promise.resolve(HS.idx);var s=LV.src;
 function at(k){if(k>=s.length)return Promise.reject(0);return getJSON(s[k].b+s[k].i).then(function(j){var a=arr(j);if(!a.length)throw 0;HS.idx=a;HS.base=s[k].b;HS.fb=k>0;return a}).catch(function(){return at(k+1)})}
 return at(0)}
function hisnChapter(it){var k=String(it.ID);if(HS.ch[k])return Promise.resolve(HS.ch[k]);
 var u=it.TEXT?(/^https?:/.test(it.TEXT)?https(it.TEXT):HS.base+it.TEXT):HS.base+it.ID+".json";
 return getJSON(u).then(function(j){var a=arr(j).map(function(x){return {t:x.ARABIC_TEXT||x.zekr||x.text||"",r:+(x.REPEAT||x.repeat)||1,a:https(x.AUDIO||x.audio||"")}}).filter(function(x){return x.t});if(!a.length)throw 0;HS.ch[k]=a;return a})}
function bindHisn(){var au=$("bkaudio"),sel=$("hsel"),err=$("bkerr");
 function fail(){err.textContent=T[L].berr;$("bkbody").textContent=""}
 function play(url,box){if(!url)return;au.loop=$("hloop").checked;au.src=url;var p=au.play();if(p&&p.catch)p.catch(function(){});
  document.querySelectorAll(".dua.on").forEach(function(d){d.classList.remove("on")});if(box)box.classList.add("on")}
 function show(a){var b=$("bkbody");b.textContent="";a.forEach(function(x){var d=mk("div","dua");d.appendChild(arabic(x.t));
  d.appendChild(mk("p","note",T[L].rep+" : "+(L==="ar"?num(x.r):x.r+" "+T[L].fois)));
  if(x.a){var bt=mk("button","ctl",T[L].play);bt.type="button";bt.onclick=function(){play(x.a,d)};d.appendChild(bt)}
  b.appendChild(d)})}
 function load(){var it=HS.idx[HS.sel];err.textContent="";$("bkbody").textContent=T[L].bload;if(it.AUDIO_URL)au.src=https(it.AUDIO_URL);hisnChapter(it).then(show).catch(fail)}
 $("hall").onclick=function(){var it=HS.idx&&HS.idx[HS.sel];if(it&&it.AUDIO_URL)play(https(it.AUDIO_URL))};
 $("hloop").onchange=function(){au.loop=this.checked};
 sel.onchange=function(){HS.sel=+sel.value;load()};
 hisnIndex().then(function(a){sel.textContent="";a.forEach(function(it,i){sel.appendChild(new Option(num(+it.ID||i+1)+" . "+it.TITLE,i,false,i===HS.sel))});load();if(HS.fb)err.textContent=T[L].hfb}).catch(fail)}
// Quarante hadiths : texte arabe (et français si disponible), lecture vocale de l'appareil
var NW=null;
function loadNW(){if(NW)return Promise.resolve(NW);var b=LV.base;
 return getJSON(b+"ara-nawawi.json").then(function(a){return getJSON(b+"fra-nawawi.json").then(function(j){return j.hadiths||[]}).catch(function(){return []}).then(function(f){NW={ar:a.hadiths||[],fr:f};if(!NW.ar.length)throw 0;return NW})})}
function speak(text,lang){var s=window.speechSynthesis;if(!s){$("bkerr").textContent=T[L].novoice;return}
 s.cancel();var vs=s.getVoices(),pre=lang.slice(0,2);
 if(vs.length&&!vs.some(function(v){return v.lang.toLowerCase().indexOf(pre)===0})){$("bkerr").textContent=T[L].novoice;return}
 $("bkerr").textContent="";var u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=0.85;s.speak(u)}
function bindNawawi(){var err=$("bkerr"),b=$("bkbody");b.textContent=T[L].bload;
 $("nstop").onclick=function(){if(window.speechSynthesis)speechSynthesis.cancel()};
 loadNW().then(function(data){b.textContent="";var frm={};data.fr.forEach(function(x){frm[x.hadithnumber]=x.text});
  data.ar.forEach(function(x){var n=x.hadithnumber,d=mk("div","dua");d.appendChild(mk("h4","",T[L].hn+" "+(L==="ar"?num(+n):n)));d.appendChild(arabic(x.text));
   var b1=mk("button","ctl",T[L].playar);b1.type="button";b1.onclick=function(){speak(x.text,"ar-SA")};d.appendChild(b1);
   if(L==="fr"&&frm[n]){d.appendChild(mk("p","fr",frm[n]));var b2=mk("button","ctl",T[L].playfr);b2.type="button";b2.onclick=function(){speak(frm[n],"fr-FR")};d.appendChild(b2)}
   b.appendChild(d)})}).catch(function(){b.textContent="";err.textContent=T[L].berr})}
function bindBook(){if(LV.t==="hisn")bindHisn();else bindNawawi()}
// ---- page ----
function draw(){
 var t=T[L],m=M[L],h=document.documentElement,s=h.style;
 h.lang=L;h.dir=t.dir;s.setProperty("--c",M.c1);s.setProperty("--c2",M.c2);
 document.title=m.nom+" - "+(L==="ar"?"المعهد الإسلامي عبر الإنترنت":"Institut islamique en ligne");
 var chs=M.ch.map(function(c,i){return '<li><span class="n" aria-hidden="true">'+num(i)+'</span><div class="ch"><h3>'+c[L].t+'</h3><p>'+c[L].d+'</p></div></li>'}).join("");
 var oth=DATA.order.filter(function(k){return k!==K}).map(function(k){var o=DATA.m[k];return '<a class="mini" style="--c:'+o.c1+';--c2:'+o.c2+'" href="'+k+'.html"><span aria-hidden="true">'+o.ico+'</span>'+o[L].nom+'</a>'}).join("");
 document.body.innerHTML=
 '<div class="top"><div class="l"><button class="bk" type="button" id="bBack">'+t.arrow+' '+t.ret+'</button><a class="hm" href="index.html"><img src="icone.png" alt="" width="26" height="26" style="border-radius:6px" onerror="this.onerror=null;this.src=\'logo.svg\'">'+t.home+'</a><a class="back" href="index.html#cours">'+t.back+'</a></div><div class="r"><button class="lang" type="button" onclick="toggleLang()">'+t.sw+'</button><a class="go" href="index.html#inscription">'+t.reg+'</a></div></div>'+
 '<header class="hero" style="--img:url(images/'+K+'.jpg)"><div><p class="big" lang="ar" dir="rtl">'+M.ar.nom+'</p>'+(L==="fr"?'<h1 class="sub">'+m.nom+'</h1>':'<h1 class="sub" style="display:none">'+m.nom+'</h1>')+'<p class="desc">'+m.desc+'</p>'+
 '<ul class="chips"><li>'+num(M.ch.length)+' '+t.ch+'</li><li>'+t.live+'</li><li>'+t.form+'</li></ul><a class="btn" href="index.html#inscription">'+t.cta+'</a></div></header>'+
 '<main><section><h2>'+t.plan+'</h2><ol class="tl">'+chs+'</ol></section>'+(P?planHTML(t):"")+(A?audioHTML(t):"")+(LV?bookHTML(t):"")+
 '<section class="cta"><h2>'+t.ctat+'</h2><a class="btn" href="index.html#inscription">'+t.cta+'</a></section>'+
 '<section style="margin-top:44px"><h2>'+t.other+'</h2><div class="autres">'+oth+'</div></section></main><footer>'+t.foot+'</footer>';
 $("bBack").onclick=function(){if(history.length>1)history.back();else location.href="index.html"};
 if(P)bindPlan();if(A)bindAudio();if(LV)bindBook();
}
window.toggleLang=function(){L=L==="fr"?"ar":"fr";try{localStorage.setItem("lang",L)}catch(e){}draw();window.scrollTo(0,0)};
draw();
})();

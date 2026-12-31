"use strict";
/* ---- Chefbüro-Gespräch: Chef ruft Leute oder ganze Teams ins Büro, schreibt, sie antworten mit Stimme ---- */
{
const L={da:[],spricht:null,laeuft:false,wahl:false};
let motor="claude";try{motor=localStorage.getItem("chefbuero_stimme2")||"claude"}catch(e){}
try{L.da=JSON.parse(localStorage.getItem("chefbuero_da")||"[]")}catch(e){}
const synth=window.speechSynthesis||null,team=()=>S.staff.map(by).filter(Boolean),da=()=>L.da.map(by).filter(p=>p&&S.staff.includes(p.id));
const merkeDa=()=>{try{localStorage.setItem("chefbuero_da",JSON.stringify(L.da))}catch(e){}};

/* ---------- Stimmen ---------- */
const WEIBL=/anna|helena|petra|marlene|vicki|katja|sandy|shelley|flo|martha|hedda|katharina|amala|seraphina|elke|female/i,
 MAENNL=/markus|yannick|martin|hans|reed|eddy|rocko|stefan|conrad|killian|florian|ralf|male/i,
 KOMISCH=/eddy|rocko|grandma|grandpa|flo|reed|sandy|shelley|bad news|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|kathy|superstar|bahh/i;
const guete=v=>(/premium/i.test(v.name)?20:/enhanced|erweitert|natural|neural/i.test(v.name)?14:0)+(/google|microsoft/i.test(v.name)?6:0)-(KOMISCH.test(v.name)?30:0);
const deStimmen=()=>synth?synth.getVoices().filter(v=>/^de/i.test(v.lang)).sort((a,b)=>guete(b)-guete(a)):[];
function stimmeVon(p){
 const vs=deStimmen();if(!vs.length)return[null,0];
 const pass=vs.filter(v=>p.sex==="f"?WEIBL.test(v.name)&&!MAENNL.test(v.name):MAENNL.test(v.name)),l=pass.length?pass:vs;
 const gleiche=da().filter(x=>x.sex===p.sex),i=Math.max(0,gleiche.indexOf(p));
 return[l[i%l.length],Math.floor(i/l.length)];
}
function sprichGeraet(p,text){
 return new Promise(res=>{
  if(!synth)return res();
  const u=new SpeechSynthesisUtterance(text),[v,runde]=stimmeVon(p);
  u.lang="de-DE";if(v)u.voice=v;
  u.rate=Math.min(1.2,Math.max(.88,p.rate||1));
  u.pitch=1+[0,-.12,.12,-.2,.2][runde%5];
  let ok=false;const ende=()=>{if(!ok){ok=true;res()}};
  u.onend=ende;u.onerror=ende;setTimeout(ende,2000+text.length*95);
  synth.cancel();synth.speak(u);
 });
}
async function sprich(p,text){
 if(!sound||motor==="text")return warte(500+text.length*30);
 if(motor==="claude"&&tts){try{await tts.speak(text.slice(0,1990),{voice:p.v,rate:p.rate,language:"de"});return}catch(e){if(e?.code==="not_granted"){motor="geraet";kopf()}else if(e?.code==="viewer_stopped")return}}
 await sprichGeraet(p,text);
}
function still(){try{tts?.stop?.().catch(()=>{})}catch(e){}if(synth)synth.cancel()}
const MOTOR={geraet:"Stimme: Handy",claude:"Stimme: Claude",text:"Ohne Ton"};

/* ---------- Gedächtnis: gilt für alle Projekte ---------- */
const W=()=>S.wissen||(S.wissen={alle:[]});
function wissenText(t){
 const w=W(),a=(w.alle||[]).slice(-12),p=t.map(x=>[x,(w[x.id]||[]).slice(-6)]).filter(x=>x[1].length);
 if(!a.length&&!p.length)return"";
 return"\nDas hat das Team aus früheren Gesprächen mit dem Chef gelernt (gilt immer, auch in neuen Projekten):\n"+a.map(x=>"- "+x).join("\n")+(p.length?"\n"+p.map(([x,l])=>x.name+" hat sich gemerkt: "+l.join(" | ")).join("\n"):"");
}
function merken(l,t){
 const w=W();let n=0;
 for(const g of Array.isArray(l)?l:[]){const s=String(g?.was||"").trim().slice(0,160);if(s.length<8)continue;const k=t.some(p=>p.id===g.wer)?g.wer:"alle",z=w[k]||(w[k]=[]);if(z.some(x=>gleich(x,s)>.6))continue;z.push(s);if(z.length>(k==="alle"?30:12))z.shift();n++}
 if(n)save();return n;
}

/* ---------- Startseite: kleine Karte ---------- */
function karte(){
 const R=$("#live");if(!R)return;const t=team(),d=da();
 R.innerHTML=`<div class="lk"><b>Ins Chefbüro rufen</b><small>${t.length?"Tippe ein Team oder wähle einzelne Leute":"Stell zuerst dein Team ein"}</small></div>
 <div class="lteams">${Object.keys(ABT).map(c=>{const n=abtTeam(c).length;return n?`<button data-l2="team" data-id="${c}"><b>${esc(ABT[c][2].replace("Abteilung ",""))}</b><small>${n} Leute</small></button>`:""}).join("")}
 <button data-l2="wahl"><b>Einzelne rufen</b><small>auswählen</small></button></div>
 ${d.length?`<button class="go lweiter" data-l2="auf">Zurück ins Büro · ${d.length} ${d.length>1?"warten":"wartet"}</button>`:""}`;
}

/* ---------- Vollbild-Büro ---------- */
const B=document.createElement("dialog");B.id="bdlg";B.setAttribute("aria-label","Chefbüro");document.body.appendChild(B);
B.innerHTML=`<header class="bk"><button data-l2="zu" aria-label="Schließen">✕</button><div><b>Chefbüro</b><small id="bwer"></small></div><button id="bmotor" data-l2="motor"></button></header>
<div id="bszene" class="bszene"></div>
<div id="bmitte" class="bmitte"><div id="blog" class="blog" role="log" aria-live="polite"></div><div id="bwahl" class="bwahl" hidden></div></div>
<footer class="bf"><div class="brow"><button data-l2="wahl">+ Leute</button><button data-l2="reden">Untereinander reden</button><button data-l2="wissen">Gedächtnis</button></div>
<div class="bein"><textarea id="btext" rows="1" maxlength="600" placeholder="Was willst du sagen, Chef?" aria-label="Nachricht"></textarea><button id="bsend" class="go" data-l2="senden">Senden</button></div></footer>`;
B.addEventListener("close",()=>{still();L.wahl=false});
const bt=$("#btext");bt.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();senden()}});
bt.addEventListener("input",()=>{bt.style.height="auto";bt.style.height=Math.min(120,bt.scrollHeight)+"px"});

function kopf(){const d=da();$("#bwer").textContent=d.length?d.length+" im Büro: "+d.map(p=>p.name.split(" ")[0]).join(", "):"Noch niemand da";$("#bmotor").textContent=MOTOR[motor]}
function szene(){
 const d=da(),zeig=d.slice(0,6),n=zeig.length,ab=600/(n+1);
 $("#bszene").innerHTML=`<svg viewBox="0 0 600 200" role="img" aria-label="${n} Leute im Chefbüro">
 <rect width="600" height="200" fill="#2c1b27"/><rect y="150" width="600" height="50" fill="#4a3122"/>
 <g transform="translate(14 12)"><rect width="96" height="74" rx="4" fill="#0d1a33"/>${[[6,36,16],[26,22,18],[48,44,14],[66,16,18]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${74-b[1]}" fill="#1d2d4d"/><path d="M${b[0]+4} ${b[1]+7}h4M${b[0]+9} ${b[1]+17}h4" stroke="#ffd98a" stroke-width="3"/>`).join("")}<rect width="96" height="74" rx="4" fill="none" stroke="#8aa0b5" stroke-width="3"/></g>
 <g transform="translate(470 12)"><rect width="116" height="60" rx="5" fill="#06090d" stroke="#44515e" stroke-width="3"/><text x="58" y="36" font-size="17" font-weight="900" fill="#ffcf5a" text-anchor="middle">NULL EURO</text></g>
 ${n?zeig.map((p,i)=>{const x=ab*(i+1),an=L.spricht===p.id;return`<g class="sitz${an?" an":""}" transform="translate(${x-50} 62)">${an?`<ellipse cx="50" cy="42" rx="40" ry="44" fill="#ffcf5a" opacity=".25"/>`:""}${figure(p)}<g class="mund"><path d="M42 43h16v6H42z" fill="${p.skin}"/><ellipse cx="50" cy="46" rx="5" ry="3" fill="#5a2620"/></g></g>`}).join(""):`<text x="300" y="118" font-size="16" fill="#c9d6dd" text-anchor="middle">Tippe auf „+ Leute“ und ruf jemanden rein</text>`}
 <path d="M20 146h560l14 26H6z" fill="#8a5a36"/><rect x="6" y="172" width="588" height="10" fill="#5c3a20"/>
 ${zeig.map((p,i)=>{const x=ab*(i+1),an=L.spricht===p.id;return`<g transform="translate(${x} 188)"><rect x="-44" y="-11" width="88" height="22" rx="6" fill="${an?"#ffcf5a":"#0e151e"}"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="${an?"#2a1d00":"#eef4f6"}">${esc(p.name.split(" ")[0])}</text></g>`}).join("")}
 ${d.length>6?`<text x="590" y="140" font-size="14" fill="#ffcf5a" text-anchor="end">+${d.length-6}</text>`:""}
 </svg>`;
}
function log(){
 const c=(S.chat||[]).slice(-40),g=$("#blog");
 g.innerHTML=c.map((m,i)=>{if(m.w==="chef")return`<div class="msg me">${esc(m.x)}</div>`;const p=by(m.w);if(!p)return"";const neu=c[i-1]?.w!==m.w;return`<div class="gm${L.spricht===m.w&&i===c.length-1?" laut":""}"><span class="ga">${neu?avatar(p):""}</span><div class="msg">${neu?`<b style="color:${hell(p.shirt)}">${esc(p.name)} · ${esc(p.role)}</b>`:""}${esc(m.x)}</div></div>`}).join("")
  +(L.tippt?`<div class="gm"><span class="ga">${avatar(by(L.tippt))}</span><div class="msg punkte" aria-label="schreibt"><i></i><i></i><i></i></div></div>`:L.laeuft&&!L.spricht?`<p class="sub">Dein Team überlegt …</p>`:"")
  +(c.length?"":`<p class="sub bleer">Schreib unten, was du sagen willst. Die Leute im Büro antworten dir mit ihrer Stimme.</p>`);
 g.scrollTop=g.scrollHeight;
}
function wahl(){
 const w=$("#bwahl"),zeig=L.wahl;w.hidden=!zeig;$("#blog").hidden=!!zeig;if(!zeig)return;
 if(zeig==="wissen"){const e=Object.entries(W()).filter(([,l])=>l.length);w.innerHTML=`<div class="wk"><b>Gedächtnis vom Team</b><button class="go" data-l2="fertig">Fertig</button></div><p class="sub">Was du sagst, entscheidest oder magst, merkt sich das Team. Es gilt auch für neue Projekte.</p>`+(e.length?e.map(([k,l])=>`<h3>${esc(k==="alle"?"Ganzes Team":by(k)?.name||k)}</h3>${l.map((t,i)=>`<p class="lw"><span>${esc(t)}</span><button data-l2="vergiss" data-id="${esc(k)}:${i}" aria-label="Vergessen">✕</button></p>`).join("")}`).join(""):`<p class="sub">Noch nichts gemerkt.</p>`);return}
 w.innerHTML=`<div class="wk"><b>Wen rufst du rein?</b><button class="go" data-l2="fertig">Fertig</button></div>`+Object.keys(ABT).map(c=>{const t=abtTeam(c);if(!t.length)return"";const alleDa=t.every(p=>L.da.includes(p.id));return`<div class="wt"><h3>${esc(ABT[c][2].replace("Abteilung ",""))}</h3><button data-l2="alleab" data-id="${c}">${alleDa?"Alle weg":"Alle rufen"}</button></div><div class="wl">${t.map(p=>`<button class="wp" data-l2="person" data-id="${p.id}" aria-pressed="${L.da.includes(p.id)}"><span class="ga">${avatar(p)}</span><span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`}).join("")
  +(()=>{const rest=team().filter(p=>!Object.keys(ABT).some(c=>abtTeam(c).includes(p)));return rest.length?`<div class="wt"><h3>Weitere</h3></div><div class="wl">${rest.map(p=>`<button class="wp" data-l2="person" data-id="${p.id}" aria-pressed="${L.da.includes(p.id)}"><span class="ga">${avatar(p)}</span><span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`:""})();
}
function alles(){kopf();szene();log();wahl();$("#bsend").disabled=L.laeuft;karte()}
function auf(){if(!B.open)B.showModal();alles();if(!da().length){L.wahl="leute";wahl()}}

/* ---------- Antworten holen ---------- */
async function antwort(text){
 if(L.laeuft)return;const d=da();
 if(!d.length){L.wahl="leute";alles();return}
 if(!sample){toast("Antworten gibt es nur, wenn das Büro in Claude geöffnet ist.");return}
 if(text)schreib("chef",text);L.laeuft=true;alles();
 if(motor==="geraet"&&synth&&sound){const u=new SpeechSynthesisUtterance(" ");u.volume=0;synth.speak(u)}
 try{
  const r=await sample.json(`Der Chef eines kleinen Spielestudios hat Leute in sein Büro gerufen und spricht mit ihnen. Ihre Antworten werden laut vorgelesen. Aktuelles Projekt: das Handyspiel "Null Euro".
Im Büro:
${d.map(p=>`- ${p.id}: ${p.name}, ${p.role}${ABT[p.cat]?" ("+ABT[p.cat][2]+")":""}. ${p.trait}. Redet: ${p.style}`).join("\n")}
Stand vom Spiel: ${String(STAND).slice(0,3500)}${VORG()}
Plan des Chefs: ${S.plan.map(x=>x.t).join("; ").slice(0,1200)||"noch leer"}${wissenText(d)}
Bisher:
${(S.chat||[]).slice(-16).map(m=>`${m.w==="chef"?"CHEF":by(m.w)?.name||m.w}: ${m.x}`).join("\n")}
${text?`Der Chef hat gerade gesagt: "${text}". Es antworten ${d.length>1?`die 1 bis ${Math.min(4,d.length)} Leute aus dem Büro, die dazu am meisten zu sagen haben. Wen er mit Namen anspricht, der antwortet zuerst. Sie dürfen aufeinander eingehen und sich widersprechen.`:"die Person im Büro."}`:`Der Chef hört zu. Die Leute im Büro reden 3 bis 5 Beiträge untereinander über das, was zuletzt Thema war, oder über das Wichtigste, was das Spiel jetzt braucht. Am Ende fragt jemand den Chef nach seiner Entscheidung.`}
So klingt es echt: gesprochenes Deutsch, per Du mit dem Chef, kurze Sätze, jeder Beitrag 8 bis 40 Wörter, jeder in seinem Charakter, konkret mit Ideen und Beispielen aus dem Spiel. Keine Klammern, Sternchen, Listen oder Emojis. Behauptet nie, etwas sei schon eingebaut, wenn es nicht im Stand steht.
Unter "gelernt": 0 bis 3 kurze Lehren aus dem, was der Chef gesagt hat, die auch in anderen Projekten nützen (wie er arbeitet, was er mag oder nicht mag, seine Entscheidungen). Nur Neues. "wer" ist die id der Person, die es betrifft, oder "alle".
Antworte nur als JSON: {"antworten":[{"wer":"id aus dem Büro","text":"…"}],"gelernt":[{"wer":"id oder alle","was":"…"}]}`,{modelTier:"default",cache:false});
  const z=(Array.isArray(r?.antworten)?r.antworten:[]).filter(m=>d.some(p=>p.id===m?.wer)&&m.text).slice(0,5);
  if(!z.length)throw{code:"bad"};
  const n=merken(r.gelernt,d);
  for(const m of z){
   if(!B.open)break;
   const p=by(m.wer),t=String(m.text).replace(/[*_#]/g,"").slice(0,500);
   L.tippt=p.id;log();await warte(450);L.tippt=null;
   schreib(p.id,t);L.spricht=p.id;szene();log();try{gruppeSlot()}catch(e){}
   await sprich(p,t);L.spricht=null;szene();log();await warte(200);
  }
  if(n)toast("Das Team hat sich "+n+(n>1?" Sachen":" Sache")+" gemerkt");
 }catch(e){const g=$("#blog");g.insertAdjacentHTML("beforeend",`<p class="sub" role="alert">${esc(why(e))}</p>`);g.scrollTop=g.scrollHeight}
 L.laeuft=false;L.tippt=null;L.spricht=null;alles();
}
function senden(){const t=bt.value.trim();if(!t){bt.focus();return}if(L.laeuft)return;bt.value="";bt.style.height="auto";L.wahl=false;antwort(t)}

document.addEventListener("click",e=>{
 const b=e.target.closest("[data-l2]");if(!b)return;const a=b.dataset.l2,id=b.dataset.id;
 if(a==="team"){L.da=abtTeam(id).map(p=>p.id);merkeDa();L.wahl=false;auf()}
 else if(a==="wahl"){L.wahl=L.wahl==="leute"?false:"leute";if(!B.open)B.showModal();alles()}
 else if(a==="auf")auf();
 else if(a==="zu")B.close();
 else if(a==="fertig"){L.wahl=false;alles();if(da().length)bt.focus()}
 else if(a==="person"){L.da=L.da.includes(id)?L.da.filter(x=>x!==id):L.da.concat(id);merkeDa();b.setAttribute("aria-pressed",L.da.includes(id));kopf();szene();karte()}
 else if(a==="alleab"){const t=abtTeam(id).map(p=>p.id),alleDa=t.every(x=>L.da.includes(x));L.da=alleDa?L.da.filter(x=>!t.includes(x)):[...new Set(L.da.concat(t))];merkeDa();alles()}
 else if(a==="senden")senden();
 else if(a==="reden"){L.wahl=false;antwort("")}
 else if(a==="wissen"){L.wahl=L.wahl==="wissen"?false:"wissen";alles()}
 else if(a==="vergiss"){const[k,i]=id.split(":");W()[k]?.splice(+i,1);save();wahl()}
 else if(a==="motor"){const k=Object.keys(MOTOR);motor=k[(k.indexOf(motor)+1)%k.length];if(motor==="claude"&&!tts)motor=k[(k.indexOf(motor)+1)%k.length];try{localStorage.setItem("chefbuero_stimme2",motor)}catch(e){}still();kopf();toast(MOTOR[motor])}
});
window.teamWissen=wissenText;
setInterval(()=>{if(!B.open)karte()},3000);
karte();
}

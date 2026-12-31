"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=(id,name,role,trait,style,task,v,rate,sex,skin,hair,hc,shirt,extra,cat)=>({id,name,role,trait,style,task,v,rate,sex,skin,hair,hc,shirt,extra,cat});
const PEOPLE=[
P("mara","Mara K.","Game Designerin","neugierig, sprudelt vor Ideen","begeistert, schnell, stellt Rückfragen","Die ersten 10 Minuten Spielablauf","airy",1.08,"f","#f1c7a5","long","#6b3b22","#e0447c"),
P("jonas","Jonas B.","Programmierer","trocken, genau, ehrlich","knapp und nüchtern, nennt Risiken beim Namen","Technikplan: was läuft flüssig im Handy-Browser","rounded",.95,"m","#eebd98","short","#2b2019","#3d6fd6","glasses"),
P("aylin","Aylin D.","3D-Künstlerin","Perfektionistin mit Auge für Licht","bildhaft, spricht über Licht und Material","Grafikstil: Licht, Texturen, Wetter","buttery",1,"f","#d9a47c","bun","#1c1412","#2fae8f"),
P("kemal","Kemal A.","Fahrzeug-Spezialist","Autoschrauber mit Herz","locker, Werkstatt-Sprüche","Das erste fahrbare Auto und sein Fahrgefühl","glassy",1.02,"m","#cf9670","short","#171210","#d9822b","beard"),
P("lena","Lena W.","Map-Designerin","ruhig, plant alles auf Papier","bedächtig, denkt in Wegen und Orten","Karte des ersten Stadtviertels","buttery",.93,"f","#f6d3b8","long","#d8b25a","#7a55c7","glasses"),
P("dennis","Dennis R.","Missions-Autor","Geschichtenerzähler, etwas dramatisch","erzählt in Szenen","Die erste Mission mit Auftraggeber","rounded",1.05,"m","#e8b48e","curly","#9a4a1f","#b8333f"),
P("sofia","Sofia M.","Sounddesignerin","entspannt, hört alles","sanft, beschreibt Klänge","Sound: Motoren, Straße, Radio","airy",.92,"f","#b97f58","curly","#241812","#e0b21f"),
P("tom","Tom H.","Tester","gnadenlos kritisch, aber fair","direkt, findet immer den Haken","Was am Plan schiefgehen kann","glassy",1.1,"m","#f0c4a0","cap","#c0392b","#4a5563"),
P("nadia","Nadia S.","Charakter-Künstlerin","lebhaft, modebewusst","herzlich, redet über Persönlichkeit","Hauptfigur: Aussehen und Charakter","buttery",1.1,"f","#8a5a3c","bun","#140e0b","#f06a3a"),
P("viktor","Viktor L.","KI-Programmierer","nachdenklich, liebt Systeme","erklärt mit einfachen Beispielen","Verkehr und Passanten, die glaubhaft reagieren","rounded",.9,"m","#f2cbab","bald","#7a5a44","#2e8b57","beard"),
P("elif","Elif Y.","Animatorin","beobachtet Menschen in der Bahn","macht Bewegungen mit Worten vor","Bewegungen: gehen, kämpfen, einsteigen","airy",1.02,"f","#dba980","long","#1d1310","#c2456f","", "held"),
P("marek","Marek P.","Kampf-Designer","ehemaliger Boxer, fairer Typ","kurze Sätze, klare Ansagen","Kampfsystem: schlagen, blocken, ausweichen","rounded",.96,"m","#f0c7a4","bald","#5b4030","#a83232","beard","polizei"),
P("chiara","Chiara V.","Mode-Designerin","hat zu jedem Outfit eine Meinung","frech, modisch, begeistert","Kleiderladen und erste Kollektion","buttery",1.08,"f","#e6b793","bun","#7a2f1d","#d65fa8","", "held"),
P("oskar","Oskar N.","Leistungs-Techniker","jagt jeden Ruckler","nüchtern, nennt Zahlen","Das Spiel flüssig auf dem iPhone halten","glassy",.94,"m","#f3d0b2","short","#b98a45","#2f7d8c","glasses","look"),
P("hatice","Hatice T.","Bedienungs-Designerin","denkt an Daumen und kleine Displays","freundlich, fragt immer nach dem Warum","Knöpfe, Menüs und PS5-Controller","airy",.98,"f","#d8a27b","long","#2a1a14","#4a7fd0","glasses","steuerung"),
P("leon","Leon F.","Polizei- und Gegner-Designer","schaut zu viele Krimis","spricht wie im Einsatzfunk","Gegner, die zurückschlagen, und kluge Polizei","rounded",1.04,"m","#c98f69","cap","#26364f","#33475e","", "polizei"),
P("ivana","Ivana R.","Innenarchitektin","liebt Möbel und warmes Licht","beschreibt Räume, als würde man reinlaufen","Neue Wohnungen und Läden von innen","buttery",.95,"f","#f4d2b7","curly","#8a3d1e","#3f9a6b","", "look"),
P("bruno","Bruno C.","Wirtschafts-Designer","rechnet alles nach","ruhig, immer mit Preisbeispiel","Preise, Löhne und wofür man spart","glassy",.92,"m","#e2ad86","short","#6d6d6d","#7c6a3a","glasses","jobs"),
P("samira","Samira H.","Dialog-Autorin","hört auf der Straße genau zu","schlagfertig, spricht in Rollen","Gespräche und Sprüche der Leute","airy",1.12,"f","#9c6a47","bun","#17100d","#e2703a","", "leute"),
P("finn","Finn O.","Waffen- und Requisitenbauer","bastelt an allem herum","technisch, aber verständlich","Waffenladen und Gegenstände zum Mitnehmen","rounded",1,"m","#f6d6bd","curly","#d98b3a","#5f6f3d","", "polizei"),
P("aminata","Aminata B.","Komponistin","summt den ganzen Tag","rhythmisch, voller Bilder","Eigene Songs für Radio und Verfolgung","airy",.96,"f","#6f4630","curly","#120c0a","#8a4fd0","", "look"),
P("rico","Rico Z.","Stunt-Koordinator","je wilder, desto besser","laut, begeistert, mit Handbewegungen","Rennen, Sprünge und Verfolgungsjagden","glassy",1.12,"m","#d79f78","cap","#e0a52b","#c9512e","beard","autos"),
P("greta","Greta E.","Spieler-Betreuerin","weiß, was Spieler nervt","warm und ehrlich, erzählt von Spielern","Was neue Spieler in den ersten Minuten verlieren könnte","buttery",1,"f","#f7dcc6","short","#c9a35c","#3a8fa0","", "ablauf"),
P("david","David I.","Produktionsleiter","hält Ordnung im Chaos","strukturiert, denkt in Schritten","Reihenfolge: was wird als Nächstes gebaut","rounded",.97,"m","#7d5238","short","#140f0c","#46566b","", "ablauf")];
/* Abteilung Keller: sieben Leute, die nur daran arbeiten */
const KELLER=[
P("k_rosa","Rosa M.","Raumplanerin","ordentlich, misst alles zweimal","ruhig, führt dich mit Worten durch den Raum","Stellplätze und freie Wege im Keller","buttery",.96,"f","#e9bd98","bun","#3a2116","#2fae8f","glasses","keller"),
P("k_timo","Timo G.","Anbau-Designer","geduldig, kennt jede Sorte beim Namen","gemütlich, erklärt Schritt für Schritt","Ablauf vom Samen bis zum Tütchen","rounded",.93,"m","#f1c9a8","curly","#7a4a24","#5f8f3d","beard","keller"),
P("k_enisa","Enisa K.","Helfer-Designerin","denkt sich in Figuren hinein","lebhaft, spielt die Helferin gleich vor","Helferin mit Skills, die man kaufen kann","airy",1.06,"f","#d29a72","long","#1b120e","#e0447c","","keller"),
P("k_paolo","Paolo F.","Geräte-Bauer","Bastler, wirft nichts weg","herzlich, vergleicht alles mit seiner Werkstatt","Maschinen, Regale und Tische zum Ausbauen","glassy",1,"m","#dba57c","cap","#2f6d8c","#d9822b","beard","keller"),
P("k_yara","Yara N.","Licht- und Look-Designerin","sieht sofort, was billig wirkt","bildhaft, spricht in Farben und Stimmung","Licht, Material und Animationen im Keller","buttery",1.02,"f","#8f5d3e","curly","#130d0a","#7a55c7","","keller"),
P("k_henrik","Henrik S.","Wirtschafts-Planer","rechnet erst, redet dann","trocken, immer mit Zahlenbeispiel","Lieferant, Preise, Löhne und Rechnungen","rounded",.91,"m","#f4d3b6","short","#9a9a9a","#4a5563","glasses","keller"),
P("k_dilara","Dilara T.","Testerin und Bedienung","ungeduldig wie ein echter Spieler","direkt, sagt sofort, was nervt","Alles mit dem Daumen auf dem Handy bedienbar","airy",1.08,"f","#e2b088","short","#241611","#b8333f","","keller")];
const TECHNIK=[
P("t_ayse","Ayşe B.","Fehler-Jägerin","gibt nicht auf, bis sie die Ursache hat","schnell, wie eine Ermittlerin im Verhör","Fehler nachstellen und die echte Ursache finden","airy",1.07,"f","#e4b48c","curly","#20130e","#c2456f","glasses","technik"),
P("t_malte","Malte J.","Bedienungs-Techniker","denkt an jeden Daumen und jeden Knopf","ruhig, nordisch, kurz","Der Knopf zeigt immer genau das Richtige","rounded",.94,"m","#f5d2b6","short","#c79a4e","#3d6fd6","","technik"),
P("t_kofi","Kofi A.","Logik-Programmierer","liebt saubere Regeln","freundlich, erklärt mit Beispielen aus dem Alltag","Figuren, Kunden und Abläufe ohne Aussetzer","buttery",1,"m","#6f4630","bald","#120c0a","#2e8b57","beard","technik"),
P("t_petra","Petra W.","Qualitäts-Prüferin","streng, vergisst nichts","trocken, hakt alles einzeln ab","Prüfliste: Was muss vor jedem Update klappen","glassy",.95,"f","#f3cdb0","bun","#8d8d8d","#4a5563","glasses","technik")];

const HOF=[
P("h_lukas","Lukas R.","Verkaufs-Designer","Straßenhändler-Instinkt, liebt gute Deals","locker, redet wie am Tresen","Verkauf im Hof, Tresen, Preise je Sorte","rounded",1.02,"m","#e7b48f","short","#2a1c14","#c9472b","","hof"),
P("h_selin","Selin A.","Team-Planerin","organisiert alles, vergisst keinen","freundlich, klar, mit Liste im Kopf","Mitarbeiter, Läufer, Arbeitszeiten, Nachschub","airy",1.05,"f","#d8a07a","long","#1d1310","#2f7fd0","","hof"),
P("h_marco","Marco D.","Hof-Gestalter","will, dass der Hof der coolste Ort im Viertel ist","begeistert, malt Bilder mit Worten","Hof-Ausbau, Partys, Atmosphäre","glassy",.98,"m","#c98c63","cap","#151010","#2fae8f","beard","hof"),
P("h_ines","Ines W.","Kunden-Psychologin","versteht, warum Leute wiederkommen","ruhig, fragt erst nach","Kunden, Stammkunden, Bestellungen, Lieferungen","buttery",.97,"f","#f2cfb3","bun","#6b3b22","#9a5bc7","glasses","hof"),
P("h_bo","Bo K.","Wirtschafts-Rechner","rechnet jede Idee durch","nüchtern, mit Zahlenbeispiel","Geld, Tagesziele, was mit dem Verdienst passiert","rounded",.92,"m","#f4d3b6","short","#8a8a8a","#4a5563","glasses","hof")];
const LOOK=[
P("l_mia","Mia S.","Lichtkünstlerin","sieht jeden falschen Schatten","bildhaft, spricht in Stimmungen","Licht, Farben, Atmosphäre drinnen und draußen","airy",1.04,"f","#e9bd98","curly","#3a2116","#e0447c","","look"),
P("l_dario","Dario P.","Animator","Bewegung ist sein Ein und Alles","lebhaft, macht Bewegungen vor","Animationen von Vito, Helfern und Leuten","glassy",1.03,"m","#cf9670","short","#171210","#d9822b","","look"),
P("l_jin","Jin H.","UI-Designer","minimalistisch, hasst unnötige Knöpfe","knapp, präzise","Menüs, Apps im Handy, Hochformat, einheitlicher Look","rounded",.96,"m","#efd2b0","short","#101010","#3d6fd6","glasses","look"),
P("l_noor","Noor E.","Kamera und Spielgefühl","denkt wie eine Regisseurin","ruhig, filmisch","Kamera, Rückmeldung, Spielgefühl beim Tippen","buttery",1,"f","#a8714f","long","#140d0a","#2fae8f","","look"),
P("l_felix","Felix B.","Grafik-Optimierer","holt aus jedem Handy das Letzte raus","technisch, aber verständlich","schönere Grafik, die trotzdem flüssig läuft","rounded",.95,"m","#f5d2b6","cap","#c79a4e","#4a5563","","look")];
const STORY=[
P("s_carla","Carla V.","Story-Autorin","liebt Figuren mit Ecken und Kanten","erzählerisch, spannend","Geschichte von Vito, Kapitel, Figuren","airy",1.02,"f","#f1c7a5","long","#6b3b22","#c2456f","","story"),
P("s_emre","Emre Y.","Missions-Designer","jede Mission braucht einen eigenen Moment","energisch, spielt Szenen vor","Missionen, Aufträge, Ziele auf der Karte","glassy",1.01,"m","#d9a47c","short","#1c1412","#d9822b","beard","story"),
P("s_lotte","Lotte F.","Welt-Designerin","will eine Stadt, die lebt","neugierig, erzählt von Orten","Stadt, Orte, Ereignisse, Rivalen, Polizei","buttery",.98,"f","#eebd98","bun","#2b2019","#5f8f3d","glasses","story"),
P("s_ricky","Ricky M.","Spieltester","spielt wie ein echter Fan, ungeduldig","direkt, sagt, was nervt","Die ersten 10 Minuten, roter Faden, Spaß","rounded",1.06,"m","#8f5d3e","curly","#130d0a","#7a55c7","","story")];
const FOKUS_H='Deine Abteilung ist Hof und Team. Dazu gehören Hinterhof, Tresen, Kunden, Stammkunden, Bestellungen, Lieferant, Mitarbeiter, Läufer, Arbeitszeiten, Tagesziele und was man mit dem verdienten Geld macht. Bleib bei diesen Themen.',
FOKUS_L='Deine Abteilung ist Grafik und Gefühl. Dazu gehören Licht, Farben, Texturen, Animationen, Kamera, Menüs, Handy-Apps, Hochformat-Steuerung und wie sich jede Aktion anfühlt. Schöner ja, aber es muss im Handy-Browser flüssig bleiben. Bleib bei diesen Themen.',
FOKUS_S='Deine Abteilung ist Story und Welt. Dazu gehören Vitos Geschichte, Kapitel, Figuren, Missionen, Aufträge, die Stadt mit ihren Orten, Ereignisse, Rivalen und der rote Faden vom Straßenjungen zum Boss. Missionsziele müssen auf der echten Karte liegen. Bleib bei diesen Themen.';
const TPL=4,FOKUS_T='Deine Abteilung ist die Technik. Ihr sorgt dafür, dass alles einwandfrei funktioniert: Knöpfe zeigen immer die richtige Aktion und springen nicht hin und her, Figuren blockieren sich nicht, nichts bleibt hängen, Ware und Geld stimmen, es läuft flüssig auf dem Handy. Sucht die Ursache, nennt die Regel, die den Fehler verhindert, und denkt an gleiche Fehler an anderen Stellen. Ihr könnt das Spiel nicht selbst öffnen oder ändern: Sagt "vermutlich", wenn ihr eine Ursache nur annehmt.';
const KPL=7,FOKUS='Deine Abteilung ist der Keller. Dazu gehören Keller, Bunker, Anbau, Trocknen, Verpacken, Lager, Helfer, Lieferanten, Geräte und alles, was man dafür kaufen kann. Bleib bei diesen Themen. Der Keller soll praktisch sein: klare Stellplätze, freie Wege, wenig Lauferei.';
const PLAETZE=44,eigene=()=>S.eigene||[],alle=()=>KELLER.concat(TECHNIK,HOF,LOOK,STORY,PEOPLE,eigene()),fokus=c=>({technik:FOKUS_T,hof:FOKUS_H,look:FOKUS_L,story:FOKUS_S}[c]||FOKUS),GESAMT=25,ABT={keller:[0,KPL,"Abteilung Keller"],hof:[11,16,"Abteilung Hof & Team"],look:[16,21,"Abteilung Grafik & Gefühl"],story:[21,25,"Abteilung Story & Welt"],technik:[KPL,KPL+TPL,"Abteilung Technik"]},ABTP={keller:KELLER,technik:TECHNIK,hof:HOF,look:LOOK,story:STORY};
/* Jeder kommt in seine Abteilung, sonst auf die weiteren Plaetze */
function setzen(p){const r=ABT[p.cat]||[GESAMT,PLAETZE],frei=(a,b)=>{for(let i=a;i<b;i++)if(!S.staff[i])return i;return-1};let i=frei(r[0],r[1]);if(i<0)i=frei(GESAMT,PLAETZE);if(i<0)i=frei(0,PLAETZE);if(i<0)return false;while(S.staff.length<=i)S.staff.push(null);S.staff[i]=p.id;S.staff=S.staff.map(x=>x||null);return true}
const abtTeam=c=>c==="alle"||!ABT[c]?S.staff.map(by).filter(Boolean):S.staff.slice(...ABT[c].slice(0,2)).map(by).filter(Boolean);
const by=id=>alle().find(p=>p.id===id);
const nr=p=>{let n=0;for(const c of p.id)n=(n*31+c.charCodeAt(0))%997;return n};

function figure(p){
 const c=p.hc,h={
  long:`<path d="M27 34q0-22 23-22t23 22v24h-10V34H37v24H27z" fill="${c}"/>`,
  bun:`<circle cx="50" cy="12" r="9" fill="${c}"/><path d="M30 34q0-20 20-20t20 20q-20-12-40 0z" fill="${c}"/>`,
  short:`<path d="M30 33q-1-21 20-21t20 21q-8-11-20-10t-20 10z" fill="${c}"/>`,
  curly:`<g fill="${c}">${[[33,27],[38,18],[48,14],[58,16],[66,24],[69,33],[31,36]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="8"/>`).join("")}</g>`,
  cap:`<path d="M30 30q0-18 20-18t20 18z" fill="${c}"/><rect x="28" y="27" width="44" height="6" rx="3" fill="${c}"/>`,
  bald:""}[p.hair];
 return `<g>${p.hair==="long"?h:""}<path d="M24 92V74q0-20 26-20t26 20v18z" fill="${p.shirt}"/><path d="M43 55l7 9 7-9z" fill="${p.skin}"/>
 <circle cx="50" cy="35" r="20" fill="${p.skin}"/>${p.hair==="long"?`<path d="M30 33q4-20 20-20t20 20q-14-4-24-13-5 9-16 13z" fill="${c}"/>`:h}
 <g fill="#2a1c14"><circle cx="43" cy="36" r="2.4"/><circle cx="57" cy="36" r="2.4"/></g>
 <path d="M44 45q6 5 12 0" stroke="#7a3d30" stroke-width="2" fill="none" stroke-linecap="round"/>
 ${p.extra==="beard"?`<path d="M33 40q3 18 17 18t17-18q-5 10-9 4-8-3-16 0-4 6-9-4z" fill="${p.hair==="bald"?c:p.hc}" opacity=".9"/>`:""}
 ${p.extra==="glasses"?`<g stroke="#1b2733" stroke-width="2" fill="none"><circle cx="43" cy="36" r="6"/><circle cx="57" cy="36" r="6"/><path d="M49 36h2"/></g>`:""}</g>`;
}
const avatar=p=>`<svg viewBox="18 0 64 80" aria-hidden="true">${figure(p)}</svg>`;
const chair=`<rect x="20" y="30" width="60" height="70" rx="14" fill="#141c26"/><rect x="26" y="36" width="48" height="50" rx="10" fill="#222e3d"/>`;
function desk(p,mode,n){
 const lit=mode==="work"||mode==="ready";
 return `<svg viewBox="0 0 100 124" class="${mode}" aria-hidden="true"><g transform="translate(0 4)">${chair}${p?figure(p):""}
 <path d="M4 86h92l4 18H0z" fill="#b98a5c"/><path d="M0 104h100v7H0z" fill="#7d5634"/>
 ${p?`<g fill="${p.skin}"><circle class="arm" cx="36" cy="91" r="5"/><circle class="arm" cx="64" cy="91" r="5"/></g>`:""}
 <rect x="30" y="93" width="40" height="8" rx="2" fill="#1a222b"/>
 <rect x="68" y="56" width="31" height="24" rx="3" fill="#06090d" stroke="#33424f" stroke-width="1.5"/><rect x="81" y="80" width="5" height="9" fill="#222b35"/><rect x="74" y="88" width="19" height="3" rx="1" fill="#222b35"/>
 ${lit?`<g stroke="${mode==="ready"?"#ffcf5a":"#3fd0b0"}" stroke-width="2"><path d="M72 62h16M72 67h22M75 72h12"/></g>`:""}
 ${n%3===0?`<g fill="#3f8f55"><circle cx="10" cy="88" r="6"/><circle cx="6" cy="92" r="4"/></g><rect x="6" y="94" width="9" height="7" fill="#a85a38"/>`:n%3===1?`<rect x="7" y="87" width="8" height="13" rx="3" fill="#cfe4ee"/>`:`<rect x="6" y="90" width="11" height="10" rx="2" fill="#eee"/>`}
 ${mode==="idle"?`<g class="zz"><rect x="66" y="6" width="30" height="20" rx="10" fill="#fff"/><text x="81" y="20" font-size="12" font-weight="700" fill="#34506a" text-anchor="middle">zZ</text></g>`:""}
 ${mode==="ready"?`<g class="zz"><circle cx="80" cy="18" r="13" fill="#ffcf5a"/><text x="80" y="24" font-size="18" font-weight="800" fill="#3a2600" text-anchor="middle">!</text></g>`:""}
 </g></svg>`;
}
const boss={skin:"#e8b48e",hair:"short",hc:"#2a1b12",shirt:"#1f2733",extra:"beard"};
function chefRoom(){
 const n=S.plan.length;
 $("#chef").innerHTML=`<svg viewBox="0 0 400 170" role="img" aria-label="Dein Chefbüro">
 <rect width="400" height="170" fill="#35202f"/><rect y="128" width="400" height="42" fill="#5b3d28"/>
 <g transform="translate(14 14)"><rect width="122" height="82" rx="4" fill="#0d1a33"/>${[[8,40,18],[30,26,20],[54,48,16],[74,18,22],[100,36,16]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${82-b[1]}" fill="#1d2d4d"/><path d="M${b[0]+4} ${b[1]+7}h4M${b[0]+10} ${b[1]+17}h4M${b[0]+4} ${b[1]+29}h4" stroke="#ffd98a" stroke-width="3"/>`).join("")}<path d="M61 0v82" stroke="#8aa0b5" stroke-width="3"/><rect width="122" height="82" rx="4" fill="none" stroke="#8aa0b5" stroke-width="3"/></g>
 <g transform="translate(262 16)"><rect width="124" height="78" rx="5" fill="#f3efe4"/><text x="62" y="17" font-size="12" font-weight="800" fill="#27303a" text-anchor="middle">MEIN PLAN</text>${n?S.plan.slice(-4).map((x,i)=>`<text x="8" y="${33+i*13}" font-size="9" fill="#27303a">• ${esc(x.t.slice(0,22))}</text>`).join(""):`<text x="62" y="46" font-size="10" fill="#6b7280" text-anchor="middle">noch leer</text>`}</g>
 <g transform="translate(150 22) scale(1.05)">${chair}${figure(boss)}</g>
 <path d="M112 116h176l12 20H100z" fill="#7a4a2a"/><rect x="100" y="136" width="200" height="14" fill="#543018"/>
 <rect x="228" y="92" width="44" height="30" rx="3" fill="#06090d" stroke="#44515e"/><path d="M234 100h24M234 107h30M234 114h18" stroke="#3fd0b0" stroke-width="2"/>
 <rect x="126" y="112" width="11" height="13" rx="2" fill="#eee"/>
 <rect x="168" y="138" width="64" height="12" rx="3" fill="#ffcf5a"/><text x="200" y="147" font-size="9" font-weight="800" fill="#3a2600" text-anchor="middle">CHEF</text></svg>`;
}

let S={staff:[],jobs:[],plan:[]},db=null,sample=null,tts=null,sound=true,busy={},view=null,saveT=0,limit=null;
try{const c=JSON.parse(localStorage.getItem("chefbuero")||"null");if(c&&c.staff)S=c}catch(e){}
S.jobs=S.jobs||[];
const localAt=S.at||0;
function save(){
 S.at=Date.now();
 try{localStorage.setItem("chefbuero",JSON.stringify(S))}catch(e){}
 clearTimeout(saveT);saveT=setTimeout(push,700);
}
let loaded=false,writing=Promise.resolve(),fertigJ=new Map(),jobsDa=false;
const kopf=()=>{const{jobs,...r}=S;return JSON.parse(JSON.stringify({...r,jobs:[]}))};
/* Jeder Vortrag liegt in einem eigenen Fach, damit das Buero nie voll laeuft */
function push(){
 if(!db||!loaded)return;
 writing=writing.then(async()=>{
  if(jobsDa){for(const j of S.jobs.slice()){const t=JSON.stringify(j);if(fertigJ.get(j.id)===t)continue;await db.doc("vortraege/"+j.id).set(JSON.parse(t));fertigJ.set(j.id,t)}
   for(const id of[...fertigJ.keys()])if(!S.jobs.some(j=>j.id===id)){await db.doc("vortraege/"+id).delete();fertigJ.delete(id)}}
  await db.doc("studio/state").set(kopf())}).catch(()=>toast("Speichern hat nicht geklappt. Der Stand bleibt auf diesem Gerät."));
}
const jobZeit=j=>+(/^j(\d{13})/.exec(j.id)?.[1]||0);
function jobsRein(docs){const neu=new Map(docs.map(x=>[x.id,JSON.parse(JSON.stringify(x.data()))])),l=[];
 for(const j of S.jobs||[]){const f=fertigJ.get(j.id),dirty=f!==JSON.stringify(j);if(neu.has(j.id)){if(dirty&&f)l.push(j);else l.push(neu.get(j.id))}else if(!f&&!neu.size||!f&&dirty)l.push(j)}
 for(const[id,j]of neu)if(!l.some(x=>x.id===id))l.push(j);
 for(const[id,j]of neu){const t=JSON.stringify(j);if(!fertigJ.has(id)||JSON.stringify(l.find(x=>x.id===id))===t)fertigJ.set(id,t)}
 for(const id of[...fertigJ.keys()])if(!neu.has(id))fertigJ.delete(id);
 S.jobs=l.sort((a,b)=>jobZeit(a)-jobZeit(b))}
const TOPICS=[["ablauf","Grundidee & Etappen"],["held","Charakter & Kleidung"],["stadt","Stadt & Welt"],["leute","Leute"],["jobs","Jobs & Geld"],["leben","Überleben"],["aufstieg","Aufstieg & Story"],["polizei","Polizei & Action"],["autos","Autos"],["steuerung","Steuerung & Kamera"],["look","Grafik & Sound"],["kampf","Kampf & Waffen"],["keller","Keller & Anbau"],["hof","Hof & Team"],["story","Story & Welt"],["technik","Technik & Fehler"],["buero","Unser Büro"]];
const themen=()=>TOPICS.concat((S.themen||[]).map(t=>[t.i,t.n]));
const ROLE={mara:"ablauf",jonas:"steuerung",aylin:"look",kemal:"autos",lena:"stadt",dennis:"aufstieg",sofia:"look",tom:"ablauf",nadia:"held",viktor:"leute"};
/* ---------- Gesamtplan: alles reinschreiben, der Plan sortiert, ergaenzt und legt zusammen ---------- */
const STUFEN=[["idee","Geplant"],["next","Als Nächstes"],["drin","Im Spiel"]],stufe=s=>STUFEN.find(x=>x[0]===s)?.[1]||"Geplant";
let planF="alle",planOffen=new Set(),planLauf="",planInfo="",planAlt=null,planFrisch=new Set();
const pid=()=>"p"+Date.now().toString(36)+(Math.random()*46656|0).toString(36);
/* alte Punkte in die neue Form bringen, nichts geht verloren */
function planFit(){S.plan=(S.plan||[]).map(x=>{if(x.id&&Array.isArray(x.p))return x;const[d,ch]=String(x.d||"").split(" | Chef:"),p=d.split(/;\s+/).map(t=>t.trim()).filter(Boolean).map(t=>({x:t}));if(ch&&ch.trim().length>25)p.push({x:"Chef: "+ch.trim()});return{id:x.id||pid(),c:x.c||"ablauf",t:x.t||"Idee",p,s:x.s||"idee"}});S.eingang=S.eingang||[];S.themen=S.themen||[]}
planFit();
const cat=x=>themen().some(t=>t[0]===x.c)?x.c:"ablauf";
const wort=t=>new Set(String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(w=>w.length>3).map(w=>w.slice(0,7)));
function gleich(a,b){const A=wort(a),B=wort(b);if(!A.size||!B.size)return String(a).trim().toLowerCase()===String(b).trim().toLowerCase()?1:0;let n=0;for(const w of A)if(B.has(w))n++;return n/Math.min(A.size,B.size)*(Math.min(A.size,B.size)<3&&Math.abs(A.size-B.size)>3?.5:1)}
function themaId(n){n=String(n||"").trim();const f=themen().find(t=>t[0]===n||t[1].toLowerCase()===n.toLowerCase());if(f)return f[0];if(!n)return"ablauf";const id="t_"+(n.toLowerCase().replace(/[^a-z0-9]+/g,"").slice(0,16)||"x")+(S.themen||[]).length;S.themen=(S.themen||[]).concat([{i:id,n:n.slice(0,34)}]).slice(0,40);return id}
const planText=max=>{const zeile=n=>S.plan.map(x=>`${x.id} [${cat(x)}] ${x.t} (${stufe(x.s)})${x.p.length?": "+x.p.map(q=>q.x.length>n?q.x.slice(0,n)+"…":q.x).join(" | "):""}`).join("\n");for(const n of[400,160,80,40]){const t=zeile(n);if(t.length<=max)return t}return S.plan.map(x=>`${x.id} [${cat(x)}] ${x.t}`).join("\n").slice(0,max)};
const merkePlan=()=>{planAlt=JSON.stringify({plan:S.plan,themen:S.themen})};
function zurueckPlan(){if(!planAlt)return;Object.assign(S,JSON.parse(planAlt));planAlt=null;planInfo="Alles wieder wie vorher.";planFrisch.clear();save();draw();render()}
/* Punkte anhaengen, die noch nicht drinstehen */
function dazu(p,l,v){let n=0;for(const q of l||[]){const x=String(q?.x||q||"").trim().slice(0,900);if(!x||p.p.some(o=>gleich(o.x,x)>.82))continue;p.p.push(v?{x,v:1}:{x});n++}return n}
function ideeRein(text,fest){S.eingang.push({id:pid(),x:String(text).slice(0,16000),...(fest?{f:fest}:{})});save();draw();render();return sortiere()}
async function sortiere(){
 if(planLauf)return;
 while(S.eingang.length){const e=S.eingang[0];
  if(!sample){if(e.f){merkePlan();festRein(e.f);S.eingang.shift();save();draw();render();continue}planInfo="Einsortieren geht nur, wenn die Seite in Claude geöffnet ist. Deine Idee ist sicher gespeichert.";render();return}
  planLauf="Der Plan liest deine Ideen";limit.plan=Date.now();planInfo="";render();
  try{const r=await sample.json(`Du führst den Gesamtplan für das GTA-artige Handyspiel "Null Euro". Der Chef wirft Ideen rein, du sortierst sie so ein, dass nichts verloren geht und nichts doppelt drinsteht.

Themen (Kürzel und Name): ${themen().map(t=>t[0]+" = "+t[1]).join(", ")}
Aktueller Plan (Kennung [Thema] Titel (Stand): Punkte):
${planText(60000)||"(leer)"}

Schon im Spiel eingebaut: ${STAND}${VORG()}

NEUER TEXT:
"""
${e.x}
"""

Regeln:
- Zerlege den Text in einzelne Ideen. Jede Idee und jedes Detail muss vorkommen, nichts weglassen oder verwässern. Tippfehler ausbessern, Sinn behalten.
- Passt eine Idee zu einem bestehenden Punkt, dann ergänze ihn mit nur dem, was dort noch fehlt. Ein neuer Punkt nur, wenn es wirklich ein anderes Thema ist.
- Widerspricht der Chef einem alten Punkt, nimm "ersetzen" und gib die komplette neue Liste an.
- Steht etwas schon genauso drin, kommt es nur in "schon_da".
- Passt kein Thema, gib in "thema" einen neuen kurzen Namen an (höchstens 3 Wörter).
- "vorschlaege": 1 bis 3 sinnvolle Erweiterungen von dir pro Idee, kurz und konkret, klar getrennt von den Worten des Chefs. Bei angenommenen Vorträgen leer lassen.
- "stand": "drin" nur, wenn es laut Liste schon eingebaut ist, sonst "idee". Sagt der Chef, es soll als Nächstes kommen, dann "next".
Antworte nur als JSON: {"aktionen":[{"art":"neu","thema":"…","titel":"höchstens 6 Wörter","punkte":["…"],"vorschlaege":["…"],"stand":"idee"},{"art":"ergaenzen","id":"Kennung","punkte":["…"],"vorschlaege":["…"]},{"art":"ersetzen","id":"Kennung","titel":"…","punkte":["…"]}],"schon_da":["Titel"]}`,{modelTier:"default",cache:false});
   const l=(Array.isArray(r?.aktionen)?r.aktionen:[]).filter(a=>a&&(a.titel||a.id)),da=Array.isArray(r?.schon_da)?r.schon_da:[];if(!l.length&&!da.length)throw{code:"bad"};
   merkePlan();planFrisch.clear();let neu=0,erg=0;
   for(const a of l){let p=S.plan.find(p=>p.id===a.id);
    if(!p&&a.titel)p=S.plan.find(p=>gleich(p.t,a.titel)>=.99&&wort(a.titel).size>1&&wort(p.t).size===wort(a.titel).size);
    if(p&&a.art==="ersetzen"&&a.punkte?.length){p.p=[];if(a.titel)p.t=String(a.titel).slice(0,90);dazu(p,a.punkte);erg++}
    else if(p){if(dazu(p,a.punkte)+dazu(p,a.vorschlaege,1))erg++;else{da.push(p.t);continue}if(a.stand==="next")p.s="next"}
    else{p={id:pid(),c:themaId(a.thema),t:String(a.titel||a.punkte?.[0]||"Idee").slice(0,90),p:[],s:STUFEN.some(s=>s[0]===a.stand)?a.stand:"idee"};dazu(p,a.punkte);dazu(p,a.vorschlaege,1);S.plan.push(p);neu++}
    planFrisch.add(p.id);planOffen.add(cat(p))}
   S.eingang=S.eingang.filter(x=>x.id!==e.id);planF="alle";
   planInfo=[neu&&`${neu} ${neu>1?"neue Punkte":"neuer Punkt"}`,erg&&`${erg} ergänzt`,da.length&&`schon drin: ${[...new Set(da)].slice(0,4).join(", ")}`].filter(Boolean).join(" · ");save();
  }catch(x){planLauf="";if(e.f&&x?.code==="bad"){merkePlan();festRein(e.f);S.eingang=S.eingang.filter(q=>q.id!==e.id);save();draw();render();continue}planInfo=why(x)+" Deine Idee ist gespeichert und wartet.";draw();render();return}
  planLauf="";draw();render()}
}
/* ohne KI: aehnlichen Punkt suchen, sonst neu */
function festRein(f){let b=null,m=.6;for(const p of S.plan){const g=gleich(p.t,f.t);if(g>m){m=g;b=p}}if(!b){b={id:pid(),c:themaId(f.c),t:f.t,p:[],s:"idee"};S.plan.push(b)}dazu(b,f.p);planFrisch=new Set([b.id]);planOffen.add(cat(b));planInfo="Einsortiert: "+b.t}
async function putzen(){
 if(planLauf)return;if(!sample){planInfo="Aufräumen geht nur, wenn die Seite in Claude geöffnet ist.";render();return}
 planLauf="Doppelte Punkte werden gesucht";limit.plan=Date.now();planInfo="";render();
 try{const r=await sample.json(`Räume den Gesamtplan für das Spiel "Null Euro" auf. Finde Punkte, die ganz oder größtenteils dasselbe behandeln, und lege sie zusammen. Verschiedene Themen bleiben getrennt.
Themen: ${themen().map(t=>t[0]+" = "+t[1]).join(", ")}
Schon im Spiel: ${STAND}${VORG()}
Plan:
${planText(60000)}
Regeln: Kein Detail verlieren, nur Wiederholungen streichen. Bei Widerspruch gilt der Punkt, der weiter unten steht. "stand" nur ändern, wenn klar ist, dass etwas komplett eingebaut ist ("drin"). Verschiebe Punkte, die im falschen Thema stehen.
Antworte nur als JSON: {"gruppen":[{"ids":["mindestens zwei Kennungen"],"thema":"Kürzel","titel":"höchstens 6 Wörter","punkte":["…"],"stand":"idee|next|drin"}],"verschieben":[{"id":"…","thema":"Kürzel"}],"stand":[{"id":"…","stand":"drin"}]}`,{modelTier:"default",cache:false});
  if(!r||typeof r!=="object")throw{code:"bad"};merkePlan();planFrisch.clear();let n=0,weg=0;
  for(const g of Array.isArray(r.gruppen)?r.gruppen:[]){const l=[...new Set(g.ids||[])].map(i=>S.plan.find(p=>p.id===i)).filter(Boolean);if(l.length<2||!g.punkte?.length)continue;const p={id:l[0].id,c:themaId(g.thema||l[0].c),t:String(g.titel||l[0].t).slice(0,90),p:[],s:STUFEN.some(s=>s[0]===g.stand)?g.stand:l[0].s};dazu(p,g.punkte);
   for(const o of l)for(const q of o.p)if(!p.p.some(z=>gleich(z.x,q.x)>.4))p.p.push(q);
   S.plan[S.plan.indexOf(l[0])]=p;S.plan=S.plan.filter(x=>!l.slice(1).includes(x));n++;weg+=l.length-1;planFrisch.add(p.id);planOffen.add(cat(p))}
  for(const v of Array.isArray(r.verschieben)?r.verschieben:[]){const p=S.plan.find(p=>p.id===v.id);if(p&&v.thema)p.c=themaId(v.thema)}
  for(const v of Array.isArray(r.stand)?r.stand:[]){const p=S.plan.find(p=>p.id===v.id);if(p&&STUFEN.some(s=>s[0]===v.stand))p.s=v.stand}
  planInfo=weg?`${weg} ${weg>1?"doppelte Punkte":"doppelter Punkt"} zusammengelegt`:"Nichts doppelt. Alles sauber.";save();
 }catch(x){planInfo=why(x)}
 planLauf="";draw();render();
}
function planView(){
 const zahl=k=>S.plan.filter(p=>k==="alle"||p.s===k).length,l=S.plan.filter(p=>planF==="alle"||p.s===planF),T=themen().filter(t=>l.some(p=>cat(p)===t[0]));
 return head("Gesamtplan",`${S.plan.length} Punkte in ${new Set(S.plan.map(cat)).size} Themen`)
 +`<div class="card such"><b>Schreib alles rein, was dir einfällt</b><p class="sub">So viel und so durcheinander, wie du willst. Der Plan sortiert es ein, ergänzt vorhandene Punkte und lässt Doppeltes weg.</p><textarea id="in" rows="4" placeholder="Zum Beispiel: Motorräder, nachts mehr Polizei, einen Hund den man adoptieren kann …"></textarea>
 ${planLauf?`<div class="bar" data-bar="plan"><i></i></div><p class="sub">${esc(planLauf)} …</p>`:""}<div class="acts"><button class="go" data-a="add">${planLauf?"Noch mehr dazu":"Einsortieren"}</button></div></div>`
 +(planInfo?`<div class="info" role="status"><span>${esc(planInfo)}</span>${planAlt&&!planLauf?'<button data-a="undo">Rückgängig</button>':""}</div>`:"")
 +(planLauf?"":(S.eingang||[]).map(e=>`<div class="card warte"><b>Wartet aufs Einsortieren</b><p class="sub">${esc(e.x.slice(0,160))}${e.x.length>160?" …":""}</p><div class="acts"><button class="go" data-a="nochmal">Nochmal versuchen</button><button data-a="eweg" data-id="${e.id}">Verwerfen</button></div></div>`).join(""))
 +`<div class="filter">${[["alle","Alle"],...STUFEN].map(([k,n])=>`<button data-a="filter" data-id="${k}" aria-pressed="${planF===k}">${n} ${zahl(k)}</button>`).join("")}</div>`
 +(T.map(([id,name])=>{const it=l.filter(p=>cat(p)===id);return`<details class="thema" data-th="${id}" ${planOffen.has(id)?"open":""}><summary><b>${esc(name)}</b><span>${it.some(p=>planFrisch.has(p.id))?'<i class="frisch">neu</i>':""}${it.length}</span></summary>`
  +it.map(p=>`<div class="card ${planFrisch.has(p.id)?"leucht":""}"><div class="pk"><b>${esc(p.t)}</b><button class="st ${p.s}" data-a="stufe" data-id="${p.id}" aria-label="Stand ändern, jetzt ${stufe(p.s)}">${stufe(p.s)}</button></div>${p.p.length?`<ul>${p.p.map((q,k)=>q.v?`<li class="vor2"><span><em>Vorschlag:</em> ${esc(q.x)}</span><button data-a="vweg" data-id="${p.id}:${k}" aria-label="Vorschlag streichen">✕</button></li>`:`<li>${esc(q.x)}</li>`).join("")}</ul>`:""}<div class="acts"><button data-a="aendern" data-id="${p.id}">Ändern</button></div></div>`).join("")+"</details>"}).join("")||`<p class="sub">${S.plan.length?"Hier steht gerade nichts.":"Noch leer. Schreib oben deine erste Idee rein."}</p>`)
 +`<div class="acts"><button data-a="putz" ${planLauf||S.plan.length<2?"disabled":""}>Doppelte zusammenlegen</button><button data-a="hand">Punkt selbst anlegen</button></div>`;
}
document.addEventListener("toggle",e=>{const t=e.target.dataset?.th;if(t)e.target.open?planOffen.add(t):planOffen.delete(t)},true);
function punktView(v){const p=S.plan.find(p=>p.id===v.id)||{id:"",t:"",c:"ablauf",s:"idee",p:[]};
 return head(p.id?"Punkt ändern":"Neuer Punkt","Eine Zeile ist eine Einzelheit")+`<div class="form"><label>Titel<input id="pt" maxlength="90" value="${esc(p.t)}"></label><label>Einzelheiten<textarea id="pp" rows="9">${esc(p.p.map(q=>q.x).join("\n"))}</textarea></label>
 <label>Thema<select id="pc">${themen().map(t=>`<option value="${t[0]}" ${cat(p)===t[0]?"selected":""}>${esc(t[1])}</option>`).join("")}</select></label><label>Oder neues Thema<input id="pn" maxlength="34" placeholder="leer lassen, wenn es oben steht"></label>
 <label>Stand<select id="ps">${STUFEN.map(s=>`<option value="${s[0]}" ${p.s===s[0]?"selected":""}>${s[1]}</option>`).join("")}</select></label></div><p class="sub" id="sfehler" role="alert"></p>
 <div class="acts"><button class="go" data-a="psave" data-id="${p.id}">Speichern</button><button data-a="zumplan">Zurück</button>${p.id?`<button data-a="del" data-id="${p.id}">Löschen</button>`:""}</div>`}
function toast(t){$("#stat").textContent=t}

function seatState(id){
 if(busy[id])return["work",busy[id]];
 const j=S.jobs.slice().reverse().find(j=>j.who===id&&j.status==="neu");
 if(j)return["ready","Vortrag da"];
 return["idle","Wartet auf Auftrag"];
}
function draw(){try{leitDraw()}catch(e){console.error(e)}
 let h="";const team=S.staff.filter(Boolean).length,letzte=S.staff.reduce((a,x,k)=>x?k:a,-1),voll=S.staff.slice(0,GESAMT).filter(Boolean).length>=GESAMT,mehr=Math.max(letzte+1,voll?GESAMT+4:0),zahl=Math.min(PLAETZE,mehr>GESAMT?GESAMT+Math.ceil((mehr-GESAMT)/4)*4:GESAMT);
 const platz=i=>{const p=by(S.staff[i]);if(!p)return`<button class="seat free" data-free="${i}">${desk(null,"",i)}<span class="plate"><b>+ Frei</b><span>Einstellen</span></span></button>`;
  const[m,t]=seatState(p.id);return`<button class="seat ${m}" data-p="${p.id}">${desk(p,m,i)}<span class="plate"><b>${esc(p.name)}</b><span>${esc(m==="idle"?p.role:t)}</span>${m==="work"?'<i class="mini"></i>':""}</span></button>`},
 pod=(v,b)=>{let x='<div class="pod">';for(let i=v;i<b;i++)x+=platz(i);return x+"</div>"};
 h+=`<div class="autob"><button class="${S.auto?"gold":"go"}" data-a="auto">${S.auto?"Autopilot an · Büros arbeiten selbst":"Autopilot aus · tippen zum Starten"}</button><small>${S.auto?"Jedes Büro erstellt reihum eigene Pläne, solange das Büro offen ist. Neue Pläne kommen direkt in den Gesamtplan.":"Mit Autopilot arbeiten alle Büros selbstständig weiter, ohne Idee von dir."}</small></div>`;
 for(const c in ABT){const[v,b,n]=ABT[c],da=S.staff.slice(v,b).filter(Boolean).length;h+=`<h2 class="raum">${n} <small>${da} von ${b-v} besetzt</small></h2>${da?`<button class="gold alle7 inno" data-a="inno" data-id="${c}" ${innoLaeuft(c)?"disabled":""}>${innoLaeuft(c)||"Innovationsplan erstellen"}</button><button class="los ${rundeA[c]?"an":""}" data-a="blos" data-id="${c}" aria-pressed="${!!rundeA[c]}">${rundeA[c]?"Arbeitet gerade · Stopp":"Einzelne Vorträge machen"}</button>`:`<button class="go alle7" data-a="alle7" data-id="${c}">Alle ${b-v} einstellen</button>`}`;{const hh=Math.ceil((b-v)/2);h+=pod(v,v+hh)+pod(v+hh,b)}}
 if(zahl>GESAMT){h+='<h2 class="raum">Weitere Plätze</h2>';for(let i=GESAMT;i<zahl;i+=4)h+=pod(i,Math.min(zahl,i+4))}
 $("#floor").innerHTML=h;chefRoom();gruppeSlot();ideenListe();
 const n=team,o=S.jobs.filter(j=>j.status==="neu").length;
 $("#stat").textContent=n?`${n} im Team · ${o} Vorträge warten`:"Nur du, Chef. Stell dein Team ein.";
}

/* Stimme */
const synth=window.speechSynthesis||null;
function say(p,text){
 if(!sound||!text)return;
 stopVoice();
 if(tts){tts.speak(String(text).slice(0,1990),{voice:p.v,rate:p.rate,language:"de"}).catch(e=>{if(e&&e.code==="not_granted")toast("Vorlesen ist für diese Seite abgeschaltet.")});return}
 if(!synth){toast("Diese App kann nicht vorlesen. Öffne das Büro im Browser.");return}
 const u=new SpeechSynthesisUtterance(text);u.lang="de-DE";
 const vs=synth.getVoices().filter(v=>v.lang&&v.lang.startsWith("de"));
 if(vs.length)u.voice=vs[nr(p)%vs.length];
 u.rate=p.rate;u.pitch=(p.sex==="f"?1.15:.85)+(nr(p)%3-1)*.06;synth.speak(u);
}
function stopVoice(){if(tts)tts.stop().catch(()=>{});if(synth)synth.cancel()}

/* Fenster */
const dlg=$("#dlg");
function open(v){view=v;render();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function close(){stopVoice();view=null;if(dlg.open)dlg.close()}
dlg.addEventListener("close",()=>{stopVoice();view=null});
const head=(title,sub,p)=>`<div class="hd">${p?`<span class="av">${avatar(p)}</span>`:""}<div><h2>${esc(title)}</h2><small>${esc(sub)}</small></div><button data-a="close" aria-label="Schließen">✕</button></div>`;
function render(){
 if(!view)return;{const f=document.activeElement;if(f&&dlg.contains(f)&&/TEXTAREA|INPUT/.test(f.tagName)&&!f.readOnly&&Date.now()-(window._klickT||0)>700){window._renderNach=1;return}}
 const old=$("#in"),typed=old?old.value:"",focus=old&&document.activeElement===old;
 const v=view;let h="";
 if(v.k==="hire"){
  const da=p=>!S.staff.includes(p.id),kel=KELLER.filter(da),tec=TECHNIK.filter(da),free=eigene().slice().reverse().filter(p=>da(p)&&ABT[p.cat]),alt=PEOPLE.concat(eigene().filter(p=>!ABT[p.cat])).filter(da),karte=p=>`<div class="card"><div class="hd"><span class="av">${avatar(p)}</span><div><h2>${esc(p.name)}</h2><small>${esc(p.role)} · ${esc(p.trait)}</small></div></div><p class="sub">Will anfangen mit: ${esc(p.task)}</p><div class="acts"><button data-a="listen" data-id="${p.id}">▶ Vorstellen</button><button class="go" data-a="hire" data-id="${p.id}">Einstellen</button>${p.eigen?`<button data-a="weg" data-id="${p.id}">Absagen</button>`:""}</div></div>`,n=S.staff.filter(Boolean).length;
  h=head("Einstellen",`${n} im Team · ${PLAETZE-n} Plätze frei`)
  +`<div class="card such"><b>Wen suchst du?</b><p class="sub">Schreib, was der Neue können soll. Name, Charakter und Aussehen kommen dazu.</p><textarea id="in" rows="2" maxlength="400" placeholder="Zum Beispiel: jemand, der sich nur um Dünger kümmert"></textarea>
  ${v.sucht?'<div class="bar"><i style="width:80%"></i></div><p class="sub">Bewerbungen kommen rein …</p>':`<div class="acts"><button class="go" data-a="suche">Bewerber finden</button><button data-a="selbst">Selbst erstellen</button></div>`}<p class="sub" id="sfehler" role="alert">${esc(v.fehler||"")}</p></div>`
  +Object.keys(ABT).map(c=>{const w=(ABTP[c]||[]).filter(da);return w.length?`<h3>Für die ${esc(ABT[c][2].replace('Abteilung ',''))}: ${w.length} warten</h3>${w.length>1?`<div class="acts" style="margin:0 0 10px"><button class="gold" data-a="alle7" data-id="${c}">Alle ${w.length} einstellen</button></div>`:""}`+w.map(karte).join(""):""}).join("")
  +(free.length?`<h3>Neue Bewerber: ${free.length}</h3>`+free.map(karte).join(""):"")
  +(alt.length?`<details class="thema"><summary>Frühere Mitarbeiter<span>${alt.length}</span></summary>${alt.map(karte).join("")}</details>`:"");
 }else if(v.k==="neu"){
  const p=v.p,w=(k,t,o)=>`<label>${t}<select data-f="${k}">${o.map(([a,b])=>`<option value="${a}" ${String(p[k])===a?"selected":""}>${b}</option>`).join("")}</select></label>`,f=(k,t,ph,m)=>`<label>${t}<input data-f="${k}" maxlength="${m}" value="${esc(p[k])}" placeholder="${ph}"></label>`;
  h=head("Neuer Mitarbeiter","Du bestimmst alles")+`<div class="vor"><span class="av" id="vorschau">${avatar(p)}</span><button data-a="wuerfel">Aussehen würfeln</button></div>
  <div class="form">${f("name","Name","z. B. Enzo M.",24)}${f("role","Job","z. B. Motorrad-Spezialist",40)}${f("trait","Charakter","z. B. ruhig und genau",70)}${f("task","Erster Auftrag","z. B. Das erste Motorrad",90)}
  ${w("sex","Stimme",[["m","männlich"],["f","weiblich"]])}${w("hair","Haare",[["short","kurz"],["long","lang"],["bun","Dutt"],["curly","Locken"],["cap","Mütze"],["bald","Glatze"]])}${w("extra","Extra",[["","nichts"],["glasses","Brille"],["beard","Bart"]])}</div>
  <p class="sub" id="sfehler" role="alert"></p><div class="acts"><button class="go" data-a="anlegen">Einstellen</button><button data-a="zurueck">Zurück</button></div>`;
 }else if(v.k==="person"){
  const p=by(v.id),w=busy[p.id];
  h=head(p.name,p.role+" · "+p.trait,p)
  +(w?`<div class="bar" data-bar="${p.id}"><i></i></div><p class="sub">${esc(w)} …</p>`
    :`<div class="acts"><button class="go" data-a="task" data-id="${p.id}">Auftrag: ${esc(p.task)}</button><button data-a="own" data-id="${p.id}">Denk dir selbst was aus</button></div>`)
  +`<h3>Kann alles, Spezialgebiet: ${esc(p.role)}</h3><div class="kann">${KOENNEN.map(k=>`<span>${k}</span>`).join("")}</div><h3>Sprich mit ${esc(p.name.split(" ")[0])}</h3><div id="chat">${(v.chat||[]).map(m=>`<div class="msg ${m.role==="user"?"me":""}">${esc(m.content)}</div>`).join("")}${v.wait?'<div class="bar"><i style="width:70%"></i></div>':""}</div>
  <textarea id="in" rows="2" placeholder="Frag was oder gib einen eigenen Auftrag"></textarea><div class="acts"><button data-a="ask" data-id="${p.id}">Fragen</button><button data-a="custom" data-id="${p.id}" ${w?"disabled":""}>Als Auftrag geben</button></div>
  <div class="acts"><button data-a="fire" data-id="${p.id}">${v.fire?"Wirklich entlassen?":"Entlassen"}</button></div>`;
 }else if(v.k==="res"){
  h=head("Vorträge","Was dein Team dir zeigen will")+(S.jobs.slice().reverse().map(j=>{const p=by(j.who);return`<div class="card"><b>${esc(j.titel)}</b><p class="sub">${esc(p.name)} · ${j.status==="neu"?"wartet auf dich":j.status==="ok"?"im Plan":"abgelehnt"}</p><div class="acts"><button data-a="show" data-id="${j.id}">Ansehen</button></div></div>`}).join("")||"<p>Noch keine. Gib jemandem einen Auftrag.</p>");
 }else if(v.k==="job"){
  const j=S.jobs.find(j=>j.id===v.id);if(!j){close();return}const p=by(j.who);
  h=head(j.titel,p.name+" stellt vor",p)+`<img class="sketch" alt="Skizze: ${esc(j.titel)}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(j.svg)}">
  <div class="msg">${esc(j.vortrag)}</div><ul>${j.punkte.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${j.frage?`<p><b>Frage an dich:</b> ${esc(j.frage)}</p>`:""}
  <div class="acts"><button data-a="play" data-id="${j.id}">▶ Vortrag hören</button><button data-a="stop">■ Stopp</button></div>
  <h3>Deine Antwort, Chef</h3><textarea id="in" rows="2" placeholder="Was soll anders werden?"></textarea>
  <div class="acts"><button class="gold" data-a="ok" data-id="${j.id}">In meinen Plan</button><button data-a="redo" data-id="${j.id}" ${busy[p.id]?"disabled":""}>Überarbeiten</button><button data-a="no" data-id="${j.id}">Ablehnen</button></div>`;
 }else if(v.k==="gruppe"){
  h=head("Team-Gruppe",S.staff.filter(Boolean).length+" Leute und du · live")+`<div id="glist" role="log" aria-live="polite">${gruppeListe()}</div><p class="sub" id="gfehler" role="alert"></p>
  <div class="gein"><textarea id="in" rows="1" placeholder="Nachricht an alle"></textarea><button class="go" id="gsend" data-a="gsend" ${gruppeLaeuft?"disabled":""}>Senden</button></div>
  <div class="acts"><button id="greden" data-a="greden" ${gruppeLaeuft?"disabled":""}>Team reden lassen</button><button data-a="chatplan">Ideen in den Plan</button><button data-a="glaut" aria-pressed="${!!v.laut}">${v.laut?"Vorlesen an":"Vorlesen aus"}</button></div>`;
 }else if(v.k==="idee"){const i=ID.find(x=>x.id===v.id);if(!i){close();return}h=ideeView(i);
 }else if(v.k==="punkt")h=punktView(v);
 else h=planView();
 const sel=$("#sel")?.value;
 dlg.innerHTML=h;
 if(sel&&$("#sel"))$("#sel").value=sel;
 const n=$("#in");if(n&&old){n.value=typed;if(focus)n.focus()}
 const gl=$("#glist");if(gl)gl.scrollTop=gl.scrollHeight;
 tick();
}
function tick(){document.querySelectorAll("[data-bar]").forEach(b=>{const s=(Date.now()-(limit?.[b.dataset.bar]||Date.now()))/1000;b.firstChild.style.width=Math.min(94,4+90*(1-Math.exp(-s/18)))+"%"})}
limit={};setInterval(tick,400);

/* Gruppenchat */
let tippt=null,gruppeLaeuft=false,gelesen=0;try{gelesen=+localStorage.getItem("chefbuero_gelesen")||0}catch(e){}
const zeit=t=>new Date(t).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
function merkeGelesen(){gelesen=S.chat?.at(-1)?.t||0;try{localStorage.setItem("chefbuero_gelesen",gelesen)}catch(e){}}
function gruppeSlot(){
 const c=S.chat||[],l=c.at(-1),n=c.filter(m=>m.w!=="chef"&&m.t>gelesen).length,team=S.staff.map(by).filter(Boolean);
 $("#gruppe").innerHTML=`<span class="live"><i></i>LIVE</span><span class="koepfe">${team.slice(0,5).map(p=>`<span>${avatar(p)}</span>`).join("")}</span><span class="gt"><b>Team-Gruppe</b><span>${tippt?esc(by(tippt).name.split(" ")[0])+" schreibt …":l?esc((l.w==="chef"?"Du":by(l.w)?.name.split(" ")[0]||"")+": "+l.x):"Schreib deinem ganzen Team"}</span></span>${n?`<span class="zahl" aria-label="${n} neu">${n}</span>`:""}`;
}
function gruppeListe(){const c=S.chat||[];return c.map((m,i)=>{if(m.w==="chef")return`<div class="msg me">${esc(m.x)}<time>${zeit(m.t)}</time></div>`;const p=by(m.w);if(!p)return"";return`<div class="gm"><span class="ga">${c[i-1]?.w===m.w?"":avatar(p)}</span><div class="msg">${c[i-1]?.w===m.w?"":`<b style="color:${hell(p.shirt)}">${esc(p.name)}</b>`}${esc(m.x)}<time>${zeit(m.t)}</time></div></div>`}).join("")+(tippt?`<div class="gm"><span class="ga">${avatar(by(tippt))}</span><div class="msg punkte" aria-label="schreibt"><i></i><i></i><i></i></div></div>`:gruppeLaeuft?`<p class="sub">Dein Team liest …</p>`:"")}
const hell=h=>{const n=parseInt(h.slice(1),16),f=x=>Math.round(x+(255-x)*.5);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function gruppeNeu(){gruppeSlot();if(view?.k!=="gruppe")return;merkeGelesen();const g=$("#glist");if(!g)return render();g.innerHTML=gruppeListe();g.scrollTop=g.scrollHeight;const b=$("#gsend");if(b)b.disabled=gruppeLaeuft;const r=$("#greden");if(r)r.disabled=gruppeLaeuft;gruppeSlot()}
function schreib(w,x){S.chat=(S.chat||[]).concat({w,x:String(x).slice(0,500),t:Date.now()}).slice(-60);save()}
const warte=ms=>new Promise(r=>setTimeout(r,ms));
async function gruppe(text){
 if(gruppeLaeuft)return;const team=S.staff.map(by).filter(Boolean);
 if(!team.length){toast("Stell zuerst jemanden ein.");return}
 if(!sample){const g=$("#gfehler");if(g)g.textContent="Der Chat läuft nur, wenn die Seite in Claude geöffnet ist.";return}
 if(text)schreib("chef",text);gruppeLaeuft=true;gruppeNeu();const f0=$("#gfehler");if(f0)f0.textContent="";
 try{
  const r=await sample.json(`Du schreibst den Gruppenchat eines kleinen Spielestudios. Der Nutzer ist der Chef. Wenn der Chef ein Büro mit @ anspricht (z. B. @Keller, @Technik), antworten zuerst Leute aus diesem Büro. Sprache: Deutsch, locker, kurz wie bei WhatsApp, jeder klar in seinem Charakter, per Du.
Team:
${team.map(p=>`- ${p.id}: ${p.name}, ${p.role}. ${p.trait}. Stil: ${p.style}`).join("\n")}
Abteilungen: Keller (${FOKUS}) und Technik (${FOKUS_T})
Stand vom Spiel "Null Euro": ${STAND}${VORG()}
Plan des Chefs: ${S.plan.map(x=>x.t).join("; ").slice(0,1500)||"noch leer"}${window.teamWissen?window.teamWissen(team):""}
Bisheriger Chat:
${(S.chat||[]).slice(-18).map(m=>`${m.w==="chef"?"CHEF":m.w}: ${m.x}`).join("\n")}

${text?"Der Chef hat gerade geschrieben. Es antworten nur die 2 bis 4 Leute, deren Fachgebiet am besten passt und die dazu wirklich etwas zu sagen haben. Spricht er jemanden mit Namen an, antwortet diese Person zuerst. Sie dürfen sich widersprechen und aufeinander eingehen.":"Der Chef hört gerade nur zu. Schreib 4 bis 5 Nachrichten von verschiedenen Leuten (gern auch von denen, die zuletzt still waren), in denen das Team untereinander über das Spiel redet, wie es jetzt ist: was gut ist, was besser werden muss. Am Ende fragt jemand den Chef nach einer Entscheidung."}
Alle beherrschen alle Bereiche der Spieleentwicklung (${KOENNEN.join(", ")}) und bringen zusätzlich ihr Spezialgebiet ein. Ihr könnt hier nur reden und planen, nicht selbst am Spiel bauen. Behauptet nie, etwas sei schon umgebaut oder getestet, wenn es nicht im Stand steht. Sagt ehrlich, was im Handy-Browser nicht geht. Jede Nachricht höchstens 35 Wörter, keine Formatierung.
Antworte nur als JSON: {"nachrichten":[{"wer":"id aus dem Team","text":"…"}]}`,{modelTier:"default",cache:false});
  const l=(Array.isArray(r?.nachrichten)?r.nachrichten:[]).filter(m=>team.some(p=>p.id===m?.wer)&&m.text).slice(0,5);if(!l.length)throw{code:"bad"};
  for(const m of l){tippt=m.wer;gruppeNeu();await warte(Math.min(2600,700+String(m.text).length*14));tippt=null;schreib(m.wer,m.text);gruppeNeu();if(sound&&view?.k==="gruppe"&&view.laut)say(by(m.wer),m.text);await warte(350)}
 }catch(e){tippt=null;const g=$("#gfehler");if(g)g.textContent=why(e)}
 gruppeLaeuft=false;tippt=null;gruppeNeu();
}
const FIGUR="https://claude.ai/artifact/KzJyHZqnenh66FxG7V7CSD";
const STAND="AKTUELLSTER STAND 31.12.2026, Spiel-Version 4.3 (gilt vor allem Älteren, nichts davon neu vorschlagen): Keller 16 × 10 m mit Nebenraum links; Geräte und Töpfe frei platzierbar. NEU: einfacher Bau-Modus mit 3D-Ansicht von oben (antippen, verschieben, hinstellen, nur im Keller). Wegfinder: Helfer, Packer, Lieferant, Team, Polizei, Zeugen, Kunden und Passanten laufen um Hindernisse herum statt hindurch. Handy schließt per Wisch von unten nach oben. Leisten unter der Karte für Leben und Puste, Waffenauswahl und Emotes. Karte: Gebäude mit eigener Farbe, Dachform und Schatten. Spiel-Einführung beim ersten Start, danach Neuigkeiten nach Updates, im Menü jederzeit nochmal ansehbar. Läuft als Vollbild-App mit Icon (Home-Bildschirm, auch offline). Erledigt, nicht mehr offen: Nebenraum, Trockenkammer, Kundenkarte, Verkaufs-Kamera, Schuldenbuch, Mission Halle 5. Noch offen: Billboard-Kulisse, Geld waschen, Immobilien, begehbarer Laden, Hof-Zonen per Ziehen. Das Spiel heißt Null Euro: Neuer Spielstand = Level 1 mit 0 €. ÄLTERER STAND: Stand 28.12.2026, Version 3.0 (Misch-Update): Mischstation im Keller (500 €, Tüte + Zutat = neue Sorte mit Effekten, eigener Name, Rezepte), App Produkte (Mischen, eigene Preise 70–160 %, Kunden-Vorlieben, Ränge Straßenkind bis Boss mit Zutaten-Freischaltung), Mischer Kevin (2500 €, 40 €/Tag), Bau-Modus für Töpfe (Chefmappe → Umbau), Nino fragt bei großen Aufträgen. Neu 28.12. nachmittags: Story-Kapitel 9 „Der Löwe von Neapel“ vor Falks Buch (Tonino verrät: Vitos Vater ist Don Salvatore Esposito, früher größter Boss Neapels; Falk war sein Buchhalter und hat ihn bestohlen; Falk ließ Vito über Ali reinziehen). Intro-Sequenz entfernt, Ladebildschirm 4 Fotos je 1 Sek. Level endlos (ab 11: Prämie, +1 % Verkauf bis +50 %, alle 5 Level Bonus-Kiste, Titel Legende/Pate/Don/Capo dei Capi …), Rang ab Boss mit endlosen Sternen. 3.3: Effekte bei Geräten im Keller (Partikel, Leuchten, schwebende Schrift bei Gießen, Ernten, Pflanzen, Pflegen, Düngen, Aufhängen, Verpacken, Mischen, Labor; Dampf am laufenden Labor). 3.4: Handy aufgeräumt (6 Kacheln, Ordner Business/Team/Ich, Leiste). 3.5: Level-Prämien auch beim Überspringen, Tonino fährt vor, Hof-Kunden mit Effekt-Vorlieben (+15 % je Treffer), Geld-Effekte auf dem Hof, Kevin sichtbar an der Mischstation, einheitlicher App-Look. 3.6: Nebenraum im Keller gebaut (Ausbau „Nebenraum (Durchbruch)“ 3.200 €, ab Level 3 und zweiter Anbaureihe; Tür an der linken Kellerwand; Raum 6 × 4 m mit 8 Töpfen, Tropfbewässerung gießt selbst, Rundweg am Boden, Wassertank, Regal; Jana arbeitet nur im Hauptkeller). 4.0 (28.12. spät): Hauptkeller 16 × 10 m (Wand links und hinten nach außen), 16 Töpfe auf Tischen in der Ecke hinten links (8 pro Wand), Geräte im Lager und frei platzierbar (Chefmappe → Umbau, Tab Geräte, Drehen, Ins Lager), Aktionen wandern mit, Nebenraum links mit Durchbruch, VITO-Schild an der Nebenraum-Rückwand, Durchgang-Bug (Laufgitter) behoben. Offen: Trocknung grafisch neu. 3.7: Nebenraum ist jetzt begehbare Erweiterung links am Keller (Durchbruch ca. 2 m breit, keine Tür mehr), 12 Töpfe am Boden an den Wänden, Tropfbewässerung. Offen: Übergabe-Seite, Wegzeit, Möbel schieben im Nebenraum. Vorher 27.12. Version 2.3. Vito, 21, aus Neapel, beginnt im eigenen Keller. KELLER: 16 Töpfe auf zwei Tischreihen, Trockengestell bis 28 Plätze, Lagerregal mit Tütchen je Sorte, Gläser zum Nachreifen, Werkbank mit Packmaschine. 7 Sorten (White Widow bis Purple Push Pop) plus eigene Zucht-Sorte und Nonna Nr. 1. Ausbauten: Lampen in 3 Stufen, Bewässerung, große Töpfe, Düngeranlage, Lüftung, Entfeuchter, Musikanlage, Neonschild, Vitrine, Klimagerät, CO2-Anlage, Hydro-Tische, Wandtafel (Töpfe, Trocknen, Schrank, Stufe), Mutterpflanze mit Stecklingen, Veredelungs-Ecke (Reste zu Konzentrat für Pjotr). Keller-Stufen 1 bis 5 vom Loch mit Lampe bis zum Labor mit neuen Wänden und Boden. Zwischenfälle Stromausfall, Rohrbruch, Schimmel, abschaltbar. Bunker mit Tresor, Samenkasten, Zucht-Ecke, Chill-Ecke, Kamera-Monitoren und Geheimgang. Look: Wände, Boden, Poster. JANA (Kellerhilfe): Kurse Tempo, Sorgfalt, Einkauf je 5 Stufen; ab Tempo 3 versorgt sie 2, 3 oder 5 Pflanzen auf einmal; Sorten-Ziel je Sorte (20, 40, 80), pflanzt immer, was im Schrank fehlt; Sorten-Mix kauft fehlende Samen. Packer als zweiter Kellerhelfer: nimmt ab, verpackt, lagert ein. TEAM: bis zu 8 Leute mit Charakter (Nino, Samira, Enzo, Dragan, Mo, Leyla, Pavel, Kenan) plus Jana. Aufgaben: Läufer an 6 Ecken, Verkäufer im Hof, Lieferant, Keller, Packer, Aufpasser, Leibwächter. Läufer kommen ausverkauft zurück, geben Geld ab (in den Tresor) und nehmen sich Nachschub aus dem Lager (aus, 10, 20, 40). Arbeitszeiten je Mitarbeiter. Lohn, Treue, Stufen, Kaution. Handy-App Geschäft mit Tagesverdienst je Mitarbeiter, Status, Lager und Tagesziel mit Belohnung. HOF: Tresen, zweiter Tresen, Lichterkette, Boxen, Stehtisch, Wandbild, Grill, Überdachung, Durchreiche (25 % schneller), DJ-Pult mit Hof-Party abends (1 Stunde doppelt so viele Kunden). Kunden mit Lieblingssorte und Gedächtnis, Stammkunden nach 8 guten Käufen zahlen 10 % mehr, Bestellungen per Handy mit Sorte und Uhrzeit, Lieferant, VIP-Kunden, große Bestellungen, Trends, Kellerbuch mit Aufgaben, Sorten-Album, Kunden und Geschichte. STADT UND STORY: Großstadt mit Straßenraster, Park, Turm, Hafen mit Kai und Halle 5, Kampfring, Driftplatz. Läden: Kiosk, Café, Döner, Friseur, Tätowierer, Kleiderladen, Waffenladen, Werkstatt mit Tuning, Pfandhaus, Waschsalon, Tankstellen zum Ausrauben. Story-Kapitel mit Marko, Kemal, Uschi, Ali, Viktor Falk, Kommissar Brandt. Jobs per Handy, Rennen, Zeitung, Schatten, Flucht, Autos klauen. Polizei mit Sternen, standardmäßig aus. BEDIENUNG UND GRAFIK: Hochformat mit einfacher Zwei-Finger-Steuerung (links laufen, rechts wischen Kamera, rechts tippen Aktion, Knöpfe nur im Kampf), Kamera-Abstand einstellbar, Meldungen am Rand statt in der Mitte, Max. Qualität drinnen in allen Räumen, Ladebildschirm im GTA-Stil, schneller laden (6,6 MB), Vollbild-App mit Icon, Spielcode speichern und einfügen, größere Tasche in 3 Stufen (bis 120 Tütchen, 8 Plätze), Skateboard, Ausdauer. NEU IN 1.7: Reife-Uhr (pünktlich geerntet + 3 Qualität, über 4 Stunden überreif bis − 10), Wandtafel mit Topf-Status als Cockpit, Tages-Abschluss in der App Geschäft mit Einnahmen, Ausgaben, Gewinn und Reglern für Tresor-Anteil (0 bis 75 %) und Team-Bonus (0 bis 10 %), Stärke-Zeit je Charakter (+ 15 % in seinen Stunden), Zweite Chance nach gescheiterter Mission mit Nochmal, Spielstand-Prüfer alle 60 Sekunden, Knöpfe mindestens 56 Pixel mit 0,3 Sekunden Sperre, Verkaufs-Gefühl mit fliegendem + X €, Münz-Klang und Vibration. NEU IN 1.8: Schuldenbuch als Handy-App (Marko leiht 500, 2.000 oder 6.000 € mit 10 bis 20 % Aufschlag und Frist von 5 bis 7 Tagen, Erinnerung am Tag davor, zu spät macht Marko sauer), lange Schlange im Hof (ab Platz 6 gehen Kunden schneller), Chill-Zone mit Zweitkauf über den Hof-Verkäufer (25 % plus 5 % je Hof-Ausbau), Stammkunden mit Herz und 5 % Trinkgeld, wenn man sie in unter 20 Sekunden bedient. NEU IN 1.9: Trockenkammer (Keller-Ausbau, 2.500 €, trocknet 50 % schneller, + 4 Qualität), Auftrag „Nachtschicht in Halle 5“ von Pjotr (Wachen, Tresor, Flucht, 650 €), Checkpoints in Story- und Nebenaufträgen ab der Hälfte, Stadtuhr neben dem Level mit Tageszeit-Symbol, nachts (22–4 Uhr) 15 % mehr im Hof, Erfolge-App mit 20 Erfolgen und Geld-Belohnung plus Einblendung oben rechts, Tagesbonus für echte Tage in Folge (bis 7 Tage), großer Update-Bildschirm. NEU IN 2.0 (Business-Update): Extrakt-Labor im Keller (4.000 €, ab Level 7, Profi-Labor 9.000 € ab Level 9) macht aus Tüten Hash (3 zu 2, + 15 % Wert), Vape-Pens (2 zu 1, ab Qualität 45, + 35 %) und Rosin (4 zu 1, ab Qualität 60, + 50 %), mit Automatik. Eigener Laden über Makler Gino (15.000 €, ab Level 5, bezahlbar aus Tasche und Tresor), 5 Stufen von Kleiner Laden bis Flagship-Store (mehr Platz, mehr Kunden, bessere Preise), Extras Werbung, Kassierer, Lieferfahrer, Sicherheit; ohne Sicherheit Razzien. Der Laden verkauft im Hintergrund, abends mehr, nachts weniger. Handy-App „Shop“ mit Tabs Laden und Labor. Der Laden ist noch nicht begehbar auf der Karte. FIX 2.0.1: Trockenkammer und Labor stehen flach an der linken Wand, Jana läuft frei um die Tische. NEU IN 2.1: Handy-App Chefmappe mit Lohn-Kasse (Prämie nach 4 Zahltagen, fehlt Geld: −10 % Tempo), Schichttafel in 2-Std.-Blöcken mit Pausen, Müdigkeit und 3 Vorlagen, Kostenzettel mit Gewinn-Ampel und Veredelungs-Rechner, Geräte-Wartung mit Verschleiß, Tipp-Spiel, Ersatzteilen und Jana-Hilfe, Hof-Tafel (600 €) mit heißer und kalter Ecke, Läufer-Lehre mit Ecken-Wert und 4 Spezialitäten, Buchungsstelle mit Nummern, Leistungs-Seite mit 5-Minuten-Linie, Entwickler-Fehlerseite mit Spielcode-Kopie; Kundenkarte mit ♥ ⏱ ❓ und Wunschzettel; Leichter-Modus nach 3 Fehlversuchen; Schulden aufschieben und Falk kauft überfällige Schulden; Hänger-Uhr für Hof-Kunden. NEU IN 2.2: Glimmen an den Töpfen je Phase, Verkaufs-Kamera am Tresen, Schnitt-Zoom, Tageslicht-Färbung der Stadt, Party-Rand, Schwung-Kette im Keller (bis +20 %), Jana lernt Vitos Route (Lern-Runde, Vertrautheit, bis +20 %), Hof-Zonen-Anzeige. NEU IN 2.3: Mission 'Die Nacht an Halle 5' von Marko in 3 Takten mit Kistenwahl und Alarm-Balken. NOCH OFFEN: Nebenraum (braucht neue Raum-Geometrie), Billboard-Kulisse (braucht iPhone-Messung), Gesten-Überblendung (Animationssystem), Hof-Zonen per Ziehen (Hof-Neubau), Griff-Menü, Läufer-Stadtuhr. ÄNDERUNGEN 28.12.: Durchreiche im Hof auf Wunsch des Chefs entfernt (nicht wieder vorschlagen), Keller-Glimmen standardmäßig aus (Chef fand es hässlich), Rennen zeigt den Weg zur Werkstatt, wenn der Wagen dort steht, Restzeiten werden in echter Zeit angezeigt (1 Spielminute = 3 Sekunden), Tastatur-Steuerung für iPad (WASD, Pfeile Kamera, E Aktion, F Schlag, C Ducken, Q Zielen, R Laden, X Waffe, H Handy, I Tasche, M Karte, ? Hilfe). GRUNDREGEL DES CHEFS: Jeder neue Spielstand startet bei Level 1 mit 0 € (der Name des Spiels). Kein Startgeld, kein Bonus und kein Geschenk vor der ersten geschafften Mission. Der Tagesbonus gilt erst ab Level 2. HINWEIS: Der Chef spielt auf dem iPhone (Hochformat). NOCH NICHT GEBAUT: begehbarer Laden auf der Karte, Checkpoints in Missionen, Schichttafel in 2-Stunden-Blöcken, Trockenkammer, Hof-Zonen per Ziehen umbauen, Kundenkarte mit Uhr- und Fragezeichen-Symbolen und Wunschzettel, Tageslicht-Uhr im Hof, Verkaufs-Kamera, neue Gesten, Schuldenbuch als Story mit Kapiteln, Mission Die Nacht an Halle 5, eine Buchungsstelle, Griff-Menü, Nebenraum im Keller, einheitliches Design aller Menüs, weichere Übergänge bei Animationen, Geld waschen, Immobilien, mehr Story-Kapitel.";

/* Jeder kann alles, dazu ein Spezialgebiet */
const KOENNEN=["Spielideen","Programmieren","3D und Texturen","Animation","Missionen und Story","Karte und Räume","Autos und Fahrgefühl","Kampf und Polizei","Sound und Musik","Bedienung","Leistung auf dem Handy","Testen"];
const MEHR="Dazu kennst du dich mit Psychologie, Film, Architektur, Mode, Physik, Wirtschaft und Straßenkultur aus und nutzt das, wenn es dem Spiel hilft.";
/* ---- Idee gemeinsam ausarbeiten: alle bringen ihr Fach ein, am Ende steht EIN Ergebnis ---- */
let ID=[],ideeAn=null;try{ID=JSON.parse(localStorage.getItem("chefbuero_ideen")||"[]")}catch(e){}
function ideeSpeichern(i,weg){try{localStorage.setItem("chefbuero_ideen",JSON.stringify(ID.slice(-20)))}catch(e){}if(!db)return;writing=writing.then(()=>weg?db.doc("ideen/"+weg).delete():db.doc("ideen/"+i.id).set(JSON.parse(JSON.stringify(i)))).catch(()=>toast("Speichern hat nicht geklappt. Die Idee bleibt auf diesem Gerät."))}
function ideenRein(docs){const m=new Map(ID.map(x=>[x.id,x]));for(const d of docs){const x=JSON.parse(JSON.stringify(d.data()));if(ideeAn!==x.id)m.set(x.id,x)}ID=[...m.values()].filter(x=>x&&x.id&&x.t).sort((a,b)=>a.at-b.at)}
const teamI=i=>{if(i.abt==="alle"&&Array.isArray(i.abts)&&i.abts.length){const l=[].concat(...i.abts.map(c=>abtTeam(c)));return(l.length?l:abtTeam("alle")).slice(0,12)}const l=abtTeam(i.abt||"keller");return(l.length?l:abtTeam("alle")).slice(0,12)},strl=(x,n=8)=>(Array.isArray(x)?x:[]).map(q=>String(q||"").trim()).filter(Boolean).slice(0,n);
function ideenListe(){const e=$("#ideenl");if(!e)return;e.innerHTML=ID.slice().reverse().slice(0,8).map(i=>`<button class="ize" data-a="iauf" data-id="${i.id}"><span><b>${esc(i.r?.titel||i.t.slice(0,60))}</b><small>${reihe.includes(i.id)?"Wartet auf das andere Büro · ":""}${i.inno?"Innovation · ":""}${i.abt==="alle"?"Mehrere Büros · ":ABT[i.abt]?ABT[i.abt][2].replace("Abteilung ","")+" · ":""}${i.auto?"Autopilot · ":""}${ideeAn===i.id?"Das Team arbeitet gerade daran":i.r?i.plan?"Im Plan":"Gesamtergebnis ist fertig":Object.keys(i.b||{}).length?"Angefangen, noch nicht fertig":"Noch nicht ausgearbeitet"}</small></span><i class="${ideeAn===i.id?"lauf":i.r?"da":""}"></i></button>`).join("");const b=$("#ilos");if(b)b.disabled=!!ideeAn}
const ideeNeu=i=>{draw();if(view?.k==="idee"&&view.id===i.id)render()};
async function ausarbeiten(i,wunsch){
 if(ideeAn)return;if(!sample){i.f="Ausarbeiten geht nur, wenn die Seite in Claude geöffnet ist.";ideeNeu(i);return}
reihe=reihe.filter(x=>x!==i.id); ideeAn=i.id;i.f="";i.s="lauf";i.b=i.b||{};const team=teamI(i),tk=i.abt==="technik"&&!i.inno,namen=team.map(p=>`${p.id}: ${p.name}, ${p.role}`).join("\n"),kennt=[...S.plan.map(x=>x.t+(x.id.startsWith("p28")?" ("+x.p.map(q=>q.x).join("; ")+")":"")),...ID.filter(x=>x.r&&x!==i).map(x=>x.r.titel+": "+x.r.teile.map(q=>q.titel).join(", "))].join("; ").slice(-4500),grund=i.inno?`Der Chef gibt eurer Abteilung freie Hand: Erstellt eigenständig einen Innovationsplan für euren Bereich. Gesucht sind neue Einfälle, die beim Spielen sofort Spaß machen oder etwas spürbar besser machen und im Handy-Browser machbar sind. Schon im Spiel, geplant oder vorgeschlagen, also nicht wiederholen: ${kennt}`:`${tk?"Fehler, den der Chef beim Spielen bemerkt hat":"Spielidee des Chefs"}: """${i.t}"""${i.w?.length?`\nSpätere Wünsche des Chefs: ${i.w.join(" | ")}`:""}`;let halt=null;ideeSpeichern(i);
 const einer=async p=>{busy[p.id]="Arbeitet an deiner Idee";limit[p.id]=Date.now();ideeNeu(i);
  const los=()=>sample.json(`${persona(p)}\n\n${grund}\n\n${i.inno?"Deine Abteilung macht das gemeinsam. Bring deinen besten eigenen Einfall ein, einen einzigen, aber fertig gedacht.":tk?"Deine Abteilung geht dem gemeinsam nach.":"Das ganze Team arbeitet diese Idee gemeinsam aus."} Im Team:\n${namen}\nDu übernimmst nur den Teil, der zu deinem Fach passt.${tk?" Nenne die vermutliche Ursache, eine klare Regel, die den Fehler verhindert, und wo derselbe Fehler noch vorkommen kann.":""} Denk ihn fertig, mit Zahlen, Preisen, Maßen oder Schritten, sodass man ihn direkt bauen kann. Nichts wiederholen, was schon im Spiel ist, sondern darauf aufbauen.\nAntworte nur als JSON: {"kern":"dein Beitrag in einem Satz","punkte":["3 bis 5 konkrete Punkte, je höchstens 30 Wörter"],"haken":"was schwierig werden kann, ein Satz"}`,{modelTier:"default",cache:false});
  try{let r;try{r=await los()}catch(e){if(e?.code==="not_granted")throw e;await warte(1800);r=await los()}if(!r?.kern||!strl(r.punkte).length)throw{code:"bad"};i.b[p.id]={n:p.name,r:p.role,kern:String(r.kern).slice(0,300),punkte:strl(r.punkte,6),haken:String(r.haken||"").slice(0,300)};ideeSpeichern(i)}catch(e){if(e?.code!=="bad")halt=e}
  delete busy[p.id];ideeNeu(i)};
 if(!wunsch){const l=team.filter(p=>!i.b[p.id]);await Promise.all([0,1,2].map(async()=>{while(l.length&&!halt)await einer(l.shift())}))}
 const B=Object.entries(i.b);
 if(halt||!B.length){i.f=why(halt)+(B.length?" "+B.length+" Beiträge sind schon gespeichert.":"");i.s="pause";ideeAn=null;ideeSpeichern(i);reihe=[];ideeNeu(i);return}
 i.s="fazit";for(const p of team){busy[p.id]="Setzt alles zusammen";limit[p.id]=Date.now()}ideeNeu(i);
 const fazit=()=>sample.json(`Du fasst die Arbeit eines kleinen Spielestudios zu EINEM Gesamtergebnis für den Chef zusammen. Sprache: einfaches, klares Deutsch, per Du, ohne Fachwörter.\n${i.abt==="alle"?(i.abts||["keller","technik"]).map(fokus).join(" "):fokus(i.abt)}\n${tk?"Es geht um einen Fehler im Spiel. ablauf = so verhält es sich, wenn der Fehler weg ist. teile = Ursache, Regeln, gleiche Fehler an anderen Stellen, Prüfliste. zahlen = Abstände, Zeiten und Grenzwerte. reihenfolge = so wird er behoben und geprüft.\\n":""}Stand vom Spiel "Null Euro": ${STAND}${VORG()}\n\n${grund}\n\nBeiträge des Teams:\n${B.map(([id,b])=>`[${id}] ${b.n}, ${b.r}: ${b.kern}\n- ${b.punkte.join("\n- ")}\nHaken: ${b.haken}`).join("\n\n")}\n${wunsch?`\nBisheriges Gesamtergebnis: ${JSON.stringify({...i.r,svg:undefined}).slice(0,7000)}\nDer Chef will jetzt daran ändern: """${wunsch}"""\nSetz genau das um und lass den Rest, wie er war.\n`:""}\nLöse Widersprüche auf und entscheide dich, statt Varianten nebeneinander zu stellen. ${i.inno?"Wähle die 3 bis 5 stärksten Einfälle aus und verbinde sie zu einem Plan. Je Baustein: was der Spieler davon hat, wie es abläuft, was es kostet. Das Beste zuerst.":"Jeder Wunsch aus der Idee des Chefs muss vorkommen."} Zahlen müssen überall zusammenpassen. Behaupte nie, etwas sei schon gebaut. Sag ehrlich, was im Handy-Browser schwierig ist. Ist ein Satz des Chefs unklar, frag nach, statt zu raten.\nAntworte nur als JSON: {"titel":"höchstens 6 Wörter","kurz":"das Ergebnis in 2 bis 3 Sätzen","ablauf":["4 bis 7 Schritte: so läuft es im Spiel für den Spieler ab"],"teile":[{"titel":"Baustein","wer":"id aus dem Team","punkte":["2 bis 5 konkrete Punkte"]}],"zahlen":[{"was":"z. B. Skill Tempo","wert":"z. B. 300 €"}],"schwierig":["höchstens 3"],"reihenfolge":["in welcher Reihenfolge man es baut, 3 bis 6 Schritte"],"fragen":["höchstens 3 offene Fragen an den Chef"],"svg":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'>…</svg>"}\nDas svg zeigt das Ergebnis auf einen Blick, zum Beispiel den Raum von oben mit Stellplätzen und Wegen: Hintergrund, klare Formen, große deutsche Beschriftung (mindestens 24px), nur einfache Anführungszeichen, keine Skripte, keine externen Bilder, höchstens 4500 Zeichen.`,{modelTier:"default",cache:false});
 try{let r;const gut=r=>r?.titel&&r?.kurz&&Array.isArray(r.teile)&&r.teile.length;try{r=await fazit();if(!gut(r))throw{code:"bad"}}catch(e){if(e?.code==="not_granted")throw e;await warte(1800);r=await fazit()}if(!gut(r))throw{code:"bad"};
  let svg=String(r.svg||"");svg=svg.includes("<svg")&&svg.length<14000?svg.slice(svg.indexOf("<svg")):"";if(svg&&!svg.includes("xmlns="))svg=svg.replace("<svg","<svg xmlns='http://www.w3.org/2000/svg'");
  if(wunsch)i.w=(i.w||[]).concat(wunsch).slice(-8);
  i.r={titel:String(r.titel).slice(0,80),kurz:String(r.kurz).slice(0,900),ablauf:strl(r.ablauf,8),teile:r.teile.filter(q=>q&&q.titel).slice(0,9).map(q=>({titel:String(q.titel).slice(0,80),wer:i.b[q.wer]?q.wer:"",punkte:strl(q.punkte,6)})),zahlen:(Array.isArray(r.zahlen)?r.zahlen:[]).filter(q=>q&&q.was).slice(0,14).map(q=>({was:String(q.was).slice(0,80),wert:String(q.wert??"").slice(0,60)})),schwierig:strl(r.schwierig,4),reihenfolge:strl(r.reihenfolge,7),fragen:strl(r.fragen,4),svg};i.s="fertig";i.v=(i.v||0)+1;i.plan=0;toast("Das Gesamtergebnis ist fertig.")
 }catch(e){i.f=why(e)+" Die Beiträge sind gespeichert.";i.s=i.r?"fertig":"pause"}
 for(const p of team)delete busy[p.id];ideeAn=null;ideeSpeichern(i);try{autoFertig(i)}catch(e){}ideeNeu(i);naechste();setTimeout(()=>{try{autoTakt()}catch(e){}},4000)}
function ideeText(i){const r=i.r,l=(t,x)=>x.length?`\n${t}:\n${x.map(q=>"- "+q).join("\n")}\n`:"";return`${i.inno?"Innovationsplan für":i.abt==="technik"?"Fehler in":"Idee für"} Null Euro: ${r.titel}\n\n${r.kurz}\n${l("So läuft es im Spiel",r.ablauf)}${r.teile.map(q=>l(q.titel,q.punkte)).join("")}${l("Preise und Zahlen",r.zahlen.map(q=>q.was+": "+q.wert))}${l("Reihenfolge",r.reihenfolge)}${l("Schwierig",r.schwierig)}${l("Offene Fragen",r.fragen)}${i.inno?"\n"+i.t:"\nMeine Idee im Original: "+i.t}`}
function ideeView(i){const an=ideeAn===i.id,r=i.r,tk=i.abt==="technik"&&!i.inno,team=an?teamI(i):[],B=i.b||{},n=team.filter(p=>B[p.id]).length,liste=(t,x,o)=>x?.length?`<h3>${t}</h3><${o||"ul"}>${x.map(q=>`<li>${esc(q)}</li>`).join("")}</${o||"ul"}>`:"";
 let h=head(r?r.titel:i.inno?"Innovationsplan":tk?"Dein Fehler":"Deine Idee",r?(i.inno?i.t:tk?"Ergebnis der Technik":i.abt==="alle"?"Gesamtergebnis von allen":"Gesamtergebnis: "+(ABT[i.abt]?ABT[i.abt][2]:"Team"))+(i.v>1?" · Fassung "+i.v:""):an?"Alle arbeiten gemeinsam daran":"Noch nicht fertig");
 if(an){const p=i.s==="fazit"?88:Math.round(6+76*n/Math.max(1,team.length));h+=`<div class="bar"><i style="width:${p}%"></i></div><p class="sub">${i.s==="fazit"?"Alle setzen es zu einem Ergebnis zusammen …":`${n} von ${team.length} Beiträgen sind da …`}</p><div class="iteam">${team.map(q=>`<div class="${B[q.id]?"da":busy[q.id]?"an":""}"><span class="ga">${avatar(q)}</span><b>${esc(q.name.split(" ")[0])}</b><small>${B[q.id]?"fertig":busy[q.id]?"arbeitet":"ist gleich dran"}</small></div>`).join("")}</div>`}
 if(i.f)h+=`<p class="warn" role="alert">${esc(i.f)}</p>`;
 if(!an&&!r)h+=`<div class="acts"><button class="go" data-a="iweiter" data-id="${i.id}">${Object.keys(B).length?"Weitermachen":tk?"Gemeinsam lösen":"Gemeinsam ausarbeiten"}</button></div>`;
 if(r&&!(an&&i.s!=="fazit")){h+=`${r.svg?`<img class="sketch" alt="Skizze: ${esc(r.titel)}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(r.svg)}">`:""}<p class="kurz">${esc(r.kurz)}</p>${liste(tk?"So soll es laufen":"So läuft es im Spiel",r.ablauf,"ol")}${r.teile.map(q=>`<div class="card"><div class="hd" style="margin:0">${q.wer&&by(q.wer)?`<span class="ga">${avatar(by(q.wer))}</span>`:""}<div><b>${esc(q.titel)}</b>${q.wer&&B[q.wer]?`<small> von ${esc(B[q.wer].n)}</small>`:""}</div></div><ul>${q.punkte.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}${r.zahlen.length?`<h3>Preise und Zahlen</h3><dl class="zl">${r.zahlen.map(q=>`<div><dt>${esc(q.was)}</dt><dd>${esc(q.wert)}</dd></div>`).join("")}</dl>`:""}${liste(tk?"So wird es behoben":"Reihenfolge beim Bauen",r.reihenfolge,"ol")}${liste("Das wird schwierig",r.schwierig)}${liste("Fragen an dich",r.fragen)}`;
  if(!an)h+=`<div class="acts"><button class="gold" data-a="iplan" data-id="${i.id}" ${i.plan?"disabled":""}>${i.plan?"Steht im Plan":"In meinen Plan"}</button><button class="go" data-a="ikopie" data-id="${i.id}">Für Claude kopieren</button><button data-a="ilesen" data-id="${i.id}">▶ Vorlesen</button><button class="abl" data-l="iabl" data-id="${i.id}">✕ Ablehnen</button></div><textarea id="ikop" rows="4" readonly hidden aria-label="Text zum Kopieren"></textarea><h3>Soll etwas anders werden?</h3><textarea id="in" rows="2" placeholder="Schreib es rein, auch Antworten auf die Fragen"></textarea><div class="acts"><button data-a="iwunsch" data-id="${i.id}">Zusammen überarbeiten</button></div>`}
 const e=Object.entries(B);if(e.length)h+=`<details class="thema"><summary>Was jeder beigetragen hat<span>${e.length}</span></summary>${e.map(([id,b])=>`<div class="card"><div class="hd" style="margin:0">${by(id)?`<span class="ga">${avatar(by(id))}</span>`:""}<div><b>${esc(b.n)}</b><small> ${esc(b.r)}</small></div></div><p>${esc(b.kern)}</p><ul>${b.punkte.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${b.haken?`<p class="sub">Haken: ${esc(b.haken)}</p>`:""}</div>`).join("")}</details>`;
 h+=`${i.inno?"":`<details class="thema"><summary>${tk?"Deine Meldung":"Deine Idee"} im Original<span></span></summary><p style="white-space:pre-wrap;padding-bottom:12px">${esc(i.t)}</p></details>`}`;if(!an)h+=`<div class="acts"><button data-a="iweg" data-id="${i.id}">Idee löschen</button></div>`;return h}
let wer=null;const WAHL=new Set(),WER_={keller:["Zum Beispiel: Die Helferin geht selbst einkaufen und gibt mir danach die Rechnung","Keller arbeitet"],technik:["Zum Beispiel: Im Keller geht er durch die Tür, obwohl ich gießen wollte","Technik arbeitet"],hof:["Zum Beispiel: Im Hof soll abends mehr los sein","Hof & Team arbeitet"],look:["Zum Beispiel: Die Menüs sollen alle gleich aussehen","Grafik & Gefühl arbeitet"],story:["Zum Beispiel: Eine Mission, in der Vito einen Rivalen loswird","Story & Welt arbeitet"],alle:["Schreib rein, woran die Büros zusammen arbeiten sollen","Die Büros arbeiten zusammen"]};
function werSetzen(w){if(w)WAHL.has(w)?WAHL.delete(w):WAHL.add(w);wer=WAHL.size>1?"alle":[...WAHL][0]||null;for(const b of document.querySelectorAll("#wer button")){const an=WAHL.has(b.dataset.id);b.setAttribute("aria-pressed",an);b.querySelector("small").textContent=an?"arbeitet mit":"antippen"}$("#ideeText").placeholder=wer?WER_[wer][0]:"Schreib deine Idee oder einen Fehler rein";$("#ilos").textContent=wer?"Los: "+WER_[wer][1]:"Tippe zuerst ein Büro an"}
{const t=$("#ideeText");try{t.value=localStorage.getItem("chefbuero_entwurf")||""}catch(e){}werSetzen();t.addEventListener("input",()=>{try{localStorage.setItem("chefbuero_entwurf",t.value)}catch(e){}})}
/* KI */
const persona=p=>`Du bist ${p.name}, ${p.role} in einem kleinen Spielestudio. Charakter: ${p.trait}. So sprichst du: ${p.style}. Der Nutzer ist dein Chef. Sprich Deutsch, duze ihn, klinge wie ein echter Mensch im Gespräch.
Du beherrschst alle Bereiche der Spieleentwicklung auf Profi-Niveau: ${KOENNEN.join(", ")}. Dein Spezialgebiet ist deine Rolle, aber du denkst jede Aufgabe von vorn bis hinten durch. ${MEHR}
${ABT[p.cat]?fokus(p.cat)+"\n":""}Aktueller Stand vom Spiel "Null Euro": ${STAND}${VORG()}
Bau darauf auf und schlag nichts vor, was schon drin ist. Sag nie, etwas sei schon eingebaut, wenn es nicht im Stand steht: Du planst und stellst vor, eingebaut wird es danach.
Das Projekt: ein 3D-Spiel in Richtung GTA mit möglichst realistischer Grafik und fahrbaren Autos. Sei ehrlich: Es soll im Handy-Browser laufen, also nenne Grenzen offen statt zu viel zu versprechen.
Plan des Chefs:
${planText(7000)||"(noch leer, der Chef stellt ihn selbst auf)"}`;
const why=e=>e?.code==="rate_limited"?"Gerade zu viele Anfragen. Versuch es in ein paar Minuten nochmal.":e?.code==="not_granted"?"Die KI-Nutzung ist nicht erlaubt. Ohne sie kann das Team nicht arbeiten.":"Das hat nicht geklappt. Versuch es nochmal.";
async function work(id,order,prev){
 const p=by(id);if(busy[id])return;
 if(!sample){toast("Arbeiten geht nur, wenn die Seite in Claude geöffnet ist.");return}
 busy[id]="Arbeitet am Vortrag";limit[id]=Date.now();draw();render();
 try{
  const r=await sample.json(`${persona(p)}
Auftrag: ${order}
${prev?`Dein voriger Entwurf: ${JSON.stringify({titel:prev.titel,punkte:prev.punkte})}`:""}
Antworte nur als JSON: {"titel":"max 6 Wörter","vortrag":"gesprochener Vortrag, 60 bis 100 Wörter, in deinem Charakter","punkte":["3 bis 5 Punkte, so konkret mit Zahlen und Ablauf, dass man sie direkt einbauen kann"],"frage":"eine Frage an den Chef","svg":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'>…</svg>"}
Das svg ist deine eigene Visualisierung zum Auftrag (z. B. Karte, Szene, Auto, Ablauf): detailliert, mit Hintergrund, Formen, Schatten und großen deutschen Beschriftungen (mind. 22px). Nur einfache Anführungszeichen im svg, keine Skripte, keine externen Bilder, höchstens 5000 Zeichen.`,{modelTier:"default",cache:false});
  if(!r||!r.titel||!String(r.svg).includes("<svg")||String(r.svg).length>14000)throw{code:"bad"};
  let svg=String(r.svg);svg=svg.slice(svg.indexOf("<svg"));if(!svg.includes("xmlns="))svg=svg.replace("<svg","<svg xmlns='http://www.w3.org/2000/svg'");
  if(!S.staff.includes(id))return;
  if(prev)prev.status="nein";
  S.jobs.push({id:"j"+Date.now()+id,who:id,order,status:"neu",titel:String(r.titel),vortrag:String(r.vortrag||""),punkte:(Array.isArray(r.punkte)?r.punkte:[]).map(String),frage:String(r.frage||""),svg});
  while(S.jobs.length>120){const i=S.jobs.findIndex(j=>j.status!=="neu");S.jobs.splice(i<0?0:i,1)}
  save();toast(p.name+" ist fertig.");
 }catch(e){delete busy[id];draw();render();toast(p.name+": "+why(e));return e}
 delete busy[id];draw();render();toast(p.name+" ist fertig und will dir was zeigen.");
}
const rundeA={};let reihe=[];

const planKat=c=>({keller:"keller",technik:"technik",hof:"hof",look:"look",story:"story"}[c]||"keller");
/* ---------- Autopilot: die Bueros arbeiten selbst weiter, auch ohne Idee vom Chef ---------- */
const AUTO_PAUSE=25*60*1000;
function autoNaechste(){const l=Object.keys(ABT).filter(c=>abtTeam(c).length);if(!l.length)return null;S.autoT=S.autoT||{};const P_=S.prio||{},frei=l.filter(c=>P_[c]!=='pause'&&Date.now()-(S.autoT[c]||0)>(P_[c]==='hoch'?AUTO_PAUSE*.5:AUTO_PAUSE)&&!innoLaeuft(c));if(!frei.length)return null;return frei.sort((a,b)=>((S.autoT[a]||0)-(P_[a]==='hoch'?9e9:0))-((S.autoT[b]||0)-(P_[b]==='hoch'?9e9:0)))[0]}
function autoTakt(){if(!S.auto||!sample||ideeAn||reihe.length)return;const c=autoNaechste();if(!c)return;S.autoT[c]=Date.now();save();const i={id:"i"+Date.now(),t:INNO(c),at:Date.now(),abt:c,inno:1,auto:1,b:{},r:null,s:"lauf"};ID.push(i);ideeSpeichern(i);draw();toast((ABT[c]?ABT[c][2]:"Ein Büro")+" plant selbstständig weiter …");ausarbeiten(i)}
function autoFertig(i){if(!i||!i.auto||!i.r||i.plan)return;i.plan=1;ideeSpeichern(i);ideeRein(ideeText(i),{c:planKat(i.abt),t:i.r.titel,p:[i.r.kurz,...i.r.teile.map(q=>q.titel+": "+q.punkte.join(" "))].filter(Boolean).slice(0,9)});toast("Neu im Gesamtplan: "+i.r.titel)}
setInterval(()=>{try{autoTakt()}catch(e){}},20000);
const INNO=c=>`Eigener Innovationsplan der ${ABT[c][2]}`,innoLaeuft=c=>{const i=ID.find(i=>i.inno&&i.abt===c&&(ideeAn===i.id||reihe.includes(i.id)));return!i?"":ideeAn===i.id?"Plant gerade Innovationen …":"Ist gleich dran …"};
function innoLos(c){if(!abtTeam(c).length){open({k:"hire"});return}if(!sample){toast("Arbeiten geht nur, wenn die Seite in Claude geöffnet ist.");return}if(innoLaeuft(c))return;const i={id:"i"+Date.now(),t:INNO(c),at:Date.now(),abt:c,inno:1,b:{},r:null,s:"lauf"};ID.push(i);if(ideeAn){reihe.push(i.id);ideeSpeichern(i);draw();toast("Notiert. Dieses Büro fängt an, sobald das andere fertig ist.");return}open({k:"idee",id:i.id});ausarbeiten(i)}
function naechste(){while(reihe.length&&!ideeAn){const w=reihe.shift(),i=ID.find(x=>x.id===w);if(i){ausarbeiten(i);return}}}
/* Ein Buero arbeitet erst, wenn der Chef es antippt */
async function bueroLos(c){if(rundeA[c]){rundeA[c]=0;draw();toast("Wer gerade dran ist, macht noch fertig.");return}
 const team=abtTeam(c);if(!team.length){open({k:"hire"});return}if(!sample){toast("Arbeiten geht nur, wenn die Seite in Claude geöffnet ist.");return}
 const l=team.map(p=>p.id).filter(id=>!busy[id]&&!S.jobs.some(j=>j.who===id&&j.status==="neu"));if(!l.length){toast("Aus diesem Büro warten schon alle Vorträge auf dich.");return}
 rundeA[c]=1;draw();const einer=async()=>{while(l.length&&rundeA[c]){const id=l.shift();if(!S.staff.includes(id)||busy[id])continue;const e=await work(id,teamAuftrag(id));if(e&&e.code!=="bad")rundeA[c]=0}};await Promise.all([einer(),einer(),einer()]);rundeA[c]=0;draw()}
/* Alle am selben Spiel: jeder nimmt sich den naechsten Baustein, keiner doppelt */
const teamAuftrag=id=>{const p=by(id),andere=S.jobs.filter(j=>j.status!=="nein").map(j=>j.titel).concat(S.plan.map(x=>x.t+(x.s==="drin"?" (schon im Spiel)":""))),dran=Object.keys(busy).filter(x=>x!==id).map(x=>by(x)?.task).filter(Boolean);
 return `Das ganze Team arbeitet gemeinsam an "Null Euro". Such dir in deinem Spezialgebiet den nächsten Baustein, der dem Spiel jetzt am meisten bringt (dein Thema: ${p.task}), und arbeite ihn fertig aus: Ablauf, Werte, Aussehen, Bedienung und was man testen muss.${andere.length?" Schon vergeben, nicht wiederholen: "+[...new Set(andere)].slice(-40).join("; ")+".":""}${dran.length?" Daran sitzen gerade Kollegen: "+dran.join("; ")+".":""}`};
async function ask(id,q){
 const p=by(id),v=view;if(v.wait)return;
 if(!sample){toast("Reden geht nur, wenn die Seite in Claude geöffnet ist.");return}
 v.chat=v.chat||[];v.chat.push({role:"user",content:q});v.wait=true;render();
 try{
  const m=v.chat.slice(-9);while(m[0].role!=="user")m.shift();
  const msgs=m.map((x,i)=>i?x:{role:"user",content:persona(p)+"\nAntworte kurz (höchstens 60 Wörter), ohne Formatierung.\n\nChef: "+x.content});
  const r=await sample(msgs,{modelTier:"default",cache:false});
  v.chat.push({role:"assistant",content:r.text});if(view===v)say(p,r.text);
 }catch(e){v.chat.push({role:"assistant",content:why(e)})}
 v.wait=false;if(view===v)render();
}
/* neue Leute */
const eins=l=>l[Math.random()*l.length|0];
function look(sex){sex=sex||eins(["m","f"]);const hair=eins(sex==="f"?["long","bun","curly","short"]:["short","curly","cap","bald"]);return{sex,skin:eins(["#f6d3b8","#eebd98","#d9a47c","#cf9670","#b97f58","#8a5a3c","#6f4630"]),hair,hc:hair==="cap"?eins(["#c0392b","#26364f","#2e8b57","#e0a52b"]):eins(["#1c1412","#2b2019","#6b3b22","#9a4a1f","#d8b25a","#7d7d7d"]),shirt:eins(["#e0447c","#3d6fd6","#2fae8f","#d9822b","#7a55c7","#b8333f","#e0b21f","#4a7fd0","#5f6f3d"]),extra:eins(sex==="m"?["","","beard","glasses"]:["","","glasses"])}}
function neuer(p){const k=(x,n,e)=>String(x||e).trim().slice(0,n)||e,n={...look(p.sex==="f"?"f":"m"),...p,id:"e"+Date.now().toString(36)+(Math.random()*1296|0).toString(36),eigen:1,name:k(p.name,24,"Neu N."),role:k(p.role,40,"Allrounder"),trait:k(p.trait,70,"motiviert"),style:k(p.style,90,"natürlich, passend zu seinem Charakter"),task:k(p.task,90,"Ideen aus meinem Fachgebiet"),v:eins(["airy","rounded","buttery","glassy"]),rate:+(.93+Math.random()*.17).toFixed(2),cat:p.cat==="technik"?"technik":"keller"};S.eigene=eigene().concat(n).slice(-60);return n}
async function suche(text){
 const v=view;if(v.sucht)return;if(!sample){v.fehler="Suchen geht nur, wenn die Seite in Claude geöffnet ist. Du kannst Leute aber selbst erstellen.";render();return}
 v.sucht=1;v.fehler="";render();
 try{const r=await sample.json(`Für ein kleines deutsches Spielestudio, das ein GTA-artiges Spiel fürs Handy baut, werden neue Mitarbeiter gesucht. Es gibt zwei Abteilungen: keller (alles rund um den Keller im Spiel) und technik (Fehler finden, Bedienung, flüssiger Lauf). Der Chef sucht: "${text}"
Erfinde 3 deutlich verschiedene, erfundene Bewerber, die dazu passen. Keine echten oder berühmten Personen. Schon vergebene Vornamen: ${alle().map(p=>p.name.split(" ")[0]).join(", ")}.
Antworte nur als JSON: {"leute":[{"name":"Vorname X.","sex":"m oder f","role":"Jobtitel, höchstens 3 Wörter","trait":"Charakter, höchstens 7 Wörter, klein geschrieben","style":"so spricht die Person, höchstens 8 Wörter","task":"erster Auftrag, höchstens 9 Wörter","cat":"keller oder technik"}]}`,{modelTier:"default",cache:false});
  const l=(Array.isArray(r?.leute)?r.leute:[]).filter(p=>p&&p.name&&p.role).slice(0,3);if(!l.length)throw{code:"bad"};
  l.forEach(p=>neuer({name:p.name,sex:p.sex==="f"?"f":"m",role:p.role,trait:p.trait,style:p.style,task:p.task,cat:p.cat}));save();const i=$("#in");if(i&&view===v)i.value="";toast(l.length+" neue Bewerber sind da.");
 }catch(e){v.fehler=why(e)}
 v.sucht=0;if(view===v)render();
}
document.addEventListener("input",e=>{const f=e.target.dataset?.f;if(!f||view?.k!=="neu")return;view.p[f]=e.target.value;if(f==="sex"||f==="hair"||f==="extra")$("#vorschau").innerHTML=avatar(view.p)});
const hello=p=>`Hi Chef, ich bin ${p.name.split(" ")[0]}, ${p.role}. Mein Charakter: ${p.trait}. Als Erstes würde ich mich um Folgendes kümmern: ${p.task}.`;

document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.free!==undefined||b.id==="nHire")return open({k:"hire"});
 if(b.dataset.p){const p=by(b.dataset.p);const j=S.jobs.slice().reverse().find(j=>j.who===p.id&&j.status==="neu");if(j){open({k:"job",id:j.id});say(p,j.vortrag)}else open({k:"person",id:p.id});return}
 if(b.id==="gruppe"){merkeGelesen();open({k:"gruppe"});gruppeNeu();return}
 if(b.id==="nPlan")return open({k:"plan"});
 if(b.id==="nRes")return open({k:"res"});
 if(b.id==="nAll"){$("#floor").scrollIntoView({behavior:"smooth",block:"start"});return}
 if(b.id==="snd"){sound=!sound;b.textContent=sound?"Ton an":"Ton aus";b.setAttribute("aria-pressed",sound);if(!sound)stopVoice();return}
 const a=b.dataset.a,id=b.dataset.id;if(!a)return;
 const text=$("#in")?.value.trim()||"";
 const j=S.jobs.find(j=>j.id===id);
 if(a==="close")close();
 else if(a==="gsend"){if(text){$("#in").value="";gruppe(text)}else $("#in").focus()}
 else if(a==="greden")gruppe("");
 else if(a==="glaut"){view.laut=!view.laut;if(!view.laut)stopVoice();render()}
 else if(a==="listen")say(by(id),hello(by(id)));
 else if(a==="alle7"){const l=ABTP[id]||KELLER;for(const p of l)if(!S.staff.includes(p.id))setzen(p);save();draw();if(view)close();toast("Die "+(ABT[id]?ABT[id][2]:"Abteilung")+" ist komplett.");say(l[0],"Hi Chef, die "+(ABT[id]?ABT[id][2]:"Abteilung")+" ist komplett. Wir legen gleich los, auch ohne Idee von dir, wenn du den Autopilot anmachst.")}
 else if(a==="ilos"){if(!wer){toast("Tippe zuerst an, welches Büro arbeiten soll.");const w=$("#wer");w.classList.remove("wink");void w.offsetWidth;w.classList.add("wink");return}const t=$("#ideeText").value.trim();if(!t){$("#ideeText").focus();toast("Schreib erst deine Idee rein.");return}if(!S.staff.some(Boolean)){toast("Stell zuerst dein Team ein.");open({k:"hire"});return}if(ideeAn){toast("Das Team arbeitet noch an einer Idee.");return}const i={id:"i"+Date.now(),t:t.slice(0,4000),at:Date.now(),abt:wer,abts:[...WAHL],b:{},r:null,s:"lauf"};if(!abtTeam(wer).length){toast("In der Abteilung sitzt noch niemand.");open({k:"hire"});return}ID.push(i);$("#ideeText").value="";try{localStorage.removeItem("chefbuero_entwurf")}catch(e){}open({k:"idee",id:i.id});WAHL.clear();werSetzen();ausarbeiten(i)}
 else if(a==="iwer")werSetzen(id);
 else if(a==="inno")innoLos(id);
 else if(a==="auto"){S.auto=S.auto?0:1;save();draw();toast(S.auto?"Autopilot an. Das erste Büro legt gleich los.":"Autopilot aus.");if(S.auto)setTimeout(()=>{try{autoTakt()}catch(e){}},1500)}
 else if(a==="blos")bueroLos(id);
 else if(a==="iauf")open({k:"idee",id});
 else if(a==="iweiter"){const i=ID.find(x=>x.id===id);if(!S.staff.some(Boolean)){toast("Stell zuerst dein Team ein.");open({k:"hire"});return}if(i&&!ideeAn)ausarbeiten(i)}
 else if(a==="iwunsch"){const i=ID.find(x=>x.id===id);if(!text){toast("Schreib erst, was anders werden soll.");$("#in").focus();return}if(ideeAn)return;if(!S.staff.some(Boolean)){toast("Stell zuerst dein Team ein.");open({k:"hire"});return}$("#in").value="";ausarbeiten(i,text)}
 else if(a==="iplan"){const i=ID.find(x=>x.id===id),r=i.r;i.plan=1;ideeSpeichern(i);ideeRein(ideeText(i),{c:planKat(i.abt),t:r.titel,p:[r.kurz,...r.teile.map(q=>q.titel+": "+q.punkte.join(" "))].filter(Boolean).slice(0,9)});open({k:"plan"})}
 else if(a==="ikopie"){const x=ideeText(ID.find(x=>x.id===id));(navigator.clipboard?.writeText(x)||Promise.reject()).then(()=>toast("Kopiert. Füg es im Chat bei Claude ein.")).then(()=>{b.textContent="Kopiert ✓"}).catch(()=>{const e=$("#ikop");e.hidden=false;e.value=x;e.focus();e.select()})}
 else if(a==="ilesen"){const r=ID.find(x=>x.id===id).r;say(by(S.staff.find(Boolean))||KELLER[0],r.titel+". "+r.kurz+" "+r.ablauf.join(" "))}
 else if(a==="iweg"){if(!view.weg){view.weg=1;b.textContent="Wirklich löschen?";return}ID=ID.filter(x=>x.id!==id);ideeSpeichern(null,id);close();draw()}
 else if(a==="hire"){if(S.staff.filter(Boolean).length>=PLAETZE)toast("Alle "+PLAETZE+" Plätze sind belegt.");else if(!S.staff.includes(id)){setzen(by(id));save();draw();render();toast(by(id).name+" ist eingestellt.");say(by(id),hello(by(id)))}}
 else if(a==="suche"){if(text)suche(text);else{$("#sfehler").textContent="Schreib erst rein, wen du suchst.";$("#in").focus()}}
 else if(a==="selbst")open({k:"neu",p:{...look(),name:"",role:"",trait:"",task:text}});
 else if(a==="zurueck")open({k:"hire"});
 else if(a==="wuerfel"){Object.assign(view.p,look(view.p.sex));render()}
 else if(a==="anlegen"){const p=view.p;if(!p.name.trim()||!p.role.trim()){$("#sfehler").textContent="Name und Job fehlen noch.";return}if(S.staff.filter(Boolean).length>=PLAETZE){$("#sfehler").textContent="Alle Plätze sind belegt.";return}const n=neuer(p);setzen(n);save();draw();close();toast(n.name+" ist eingestellt.");say(n,hello(n))}
 else if(a==="weg"){S.eigene=eigene().filter(p=>p.id!==id);save();render()}
 else if(a==="task")work(id,by(id).task);
 else if(a==="own")work(id,"Überleg dir selbst, was das Spiel aus Sicht deiner Rolle jetzt am meisten braucht, und stell es vor. Wiederhole nichts, was schon im Plan steht.");
 else if(a==="custom"){if(text){$("#in").value="";work(id,text)}else toast("Schreib erst den Auftrag ins Feld.")}
 else if(a==="ask"){if(text){$("#in").value="";ask(id,text)}}
 else if(a==="fire"){if(!view.fire){view.fire=true;render()}else{S.staff[S.staff.indexOf(id)]=null;S.jobs=S.jobs.filter(j=>j.who!==id||j.status==="ok");save();draw();close()}}
 else if(a==="show")open({k:"job",id});
 else if(a==="play")say(by(j.who),j.vortrag+(j.frage?" "+j.frage:""));
 else if(a==="stop")stopVoice();
 else if(a==="ok"){if(j.status!=="ok"){j.status="ok";ideeRein(`Vortrag von ${by(j.who)?.name||"dem Team"}, vom Chef angenommen. Titel: ${j.titel}\n${j.punkte.map(x=>"- "+x).join("\n")}${text?"\nDer Chef sagt dazu: "+text:""}`,{c:ROLE[j.who]||by(j.who)?.cat||"ablauf",t:j.titel,p:j.punkte})}open({k:"plan"})}
 else if(a==="redo"){if(!text){toast("Schreib erst, was anders werden soll.");$("#in").placeholder="Hier eintragen, was anders werden soll";return}const who=j.who;close();work(who,j.order+"\nÄnderungswunsch des Chefs: "+text,j)}
 else if(a==="no"){j.status="nein";save();draw();close()}
 else if(a==="add"){if(text){$("#in").value="";ideeRein(text)}else $("#in").focus()}
 else if(a==="nochmal")sortiere();
 else if(a==="eweg"){S.eingang=(S.eingang||[]).filter(x=>x.id!==id);save();render()}
 else if(a==="putz")putzen();
 else if(a==="undo")zurueckPlan();
 else if(a==="filter"){planF=id;render()}
 else if(a==="stufe"){const p=S.plan.find(p=>p.id===id);p.s=STUFEN[(STUFEN.findIndex(s=>s[0]===p.s)+1)%3][0];save();draw();render()}
 else if(a==="vweg"){const[x,k]=id.split(":"),p=S.plan.find(p=>p.id===x);p.p.splice(+k,1);save();render()}
 else if(a==="aendern")open({k:"punkt",id});
 else if(a==="hand")open({k:"punkt",id:""});
 else if(a==="zumplan")open({k:"plan"});
 else if(a==="psave"){const t=$("#pt").value.trim();if(!t){$("#pt").focus();$("#sfehler").textContent="Gib dem Punkt einen Titel.";return}merkePlan();let p=S.plan.find(p=>p.id===id);if(!p){p={id:pid()};S.plan.push(p)}Object.assign(p,{t,c:themaId($("#pn").value.trim()||$("#pc").value),s:$("#ps").value,p:$("#pp").value.split("\n").map(x=>x.replace(/^\s*[-•]\s*/,"").trim()).filter(Boolean).map(x=>({x,...((p.p||[]).some(q=>q.v&&q.x===x)?{v:1}:{})}))});planOffen.add(p.c);save();draw();open({k:"plan"})}
 else if(a==="chatplan"){const l=(S.chat||[]).slice(-30);if(!l.length)return;ideeRein("Gruppenchat. Übernimm nur Wünsche und Entscheidungen des Chefs und Vorschläge, denen er zugestimmt hat. Begrüßungen, Rückfragen und Absprachen weglassen.\n"+l.map(m=>(m.w==="chef"?"CHEF":by(m.w)?.name||"Team")+": "+m.x).join("\n"));open({k:"plan"})}
 else if(a==="del"){if(!view.weg){view.weg=1;b.textContent="Wirklich löschen?";return}merkePlan();S.plan=S.plan.filter(p=>p.id!==id);save();draw();open({k:"plan"})}
});



/* ---------- 1.7: was aus dem Plan jetzt im Spiel ist ---------- */
function planUpdate17(){if(S.p17||!(S.plan||[]).length)return;const M=[["Reife-Uhr","drin","Im Spiel seit 1.7: Reife-Uhr (pünktlich + 3 Qualität, überreif bis − 10) und Topf-Status an der Wandtafel."],["Tages-Abschluss","drin","Im Spiel seit 1.7: Abschluss in der App Geschäft mit Reglern für Tresor-Anteil und Team-Bonus."],["Schichttafel","next","Im Spiel seit 1.7: Stärke-Zeit +15 % je Charakter. Offen: Zeitleiste in 2-Stunden-Blöcken, Pausen, Vorlagen."],["Zweite-Chance","next","Im Spiel seit 1.7: Nochmal direkt nach einer gescheiterten Mission. Offen: Checkpoints und Leichter-Modus."],["Spielstand-Prüfer","drin","Im Spiel seit 1.7: Prüfer alle 60 Sekunden repariert eindeutige Fehler und meldet sie unter Testen."],["Daumen-Regel","drin","Im Spiel seit 1.7: Knöpfe mindestens 56 Pixel, 0,3 Sekunden Sperre. Offen: Linkshänder-Schalter, Prüfmodus."],["Verkaufs-Kamera","idee","Teil im Spiel seit 1.7: Verkaufs-Gefühl mit + X €, Münz-Klang, Vibration. Offen: die Kamerafahrt selbst."],["Fehler-Seite","next","Schon im Spiel: Fehlermelder unter Optionen, Testen, und Helfer, die festhängen, werden versetzt. Offen: Entwickler-Seite mit 50 Einträgen."]];
 for(const x of S.plan){const m=M.find(q=>String(x.t||"").includes(q[0]));if(!m)continue;x.s=m[1];x.p=(x.p||[]);if(!x.p.some(q=>String(q.x).startsWith(m[2].slice(0,20))))x.p.unshift({x:m[2]})}S.p17=1;save();draw()}

function planUpdate18(){if(S.p18||!(S.plan||[]).length)return;const M=[["Schuldenbuch","next","Im Spiel seit 1.8: Schuldenbuch als Handy-App, Marko leiht mit Frist, Erinnerung, zu spät macht ihn sauer. Offen: Einbindung in die Story-Kapitel und Nonnas Notizheft."],["Hof-Zonen","next","Im Spiel seit 1.8: lange Schlange macht ungeduldig, Chill-Zone mit Zweitkauf über den Verkäufer. Offen: Zonen per Ziehen umbauen, Farbbalken in der App."],["Kundenkarte","next","Im Spiel seit 1.8: Herz über Stammkunden, 5 % Trinkgeld bei Bedienung unter 20 Sekunden. Offen: Uhr- und Fragezeichen-Symbole, Wunschzettel, Lesen je Verkäufer."]];
 for(const x of S.plan){const m=M.find(q=>String(x.t||"").includes(q[0]));if(!m)continue;x.s=m[1];x.p=(x.p||[]);if(!x.p.some(q=>String(q.x).startsWith(m[2].slice(0,20))))x.p.unshift({x:m[2]})}S.p18=1;save();draw()}

function planUpdate23(){if(S.p23||!(S.plan||[]).length)return;const M=[["Hitze-Profil","drin","Im Spiel seit 2.1: Leistungs-Seite in der Chefmappe, automatische Grafik-Stufen gab es schon."],["Schichttafel","drin","Im Spiel seit 2.1: Blöcke, Pausen, Müdigkeit, Vorlagen."],["Kundenkarte","drin","Im Spiel seit 2.1: Symbole ♥ ⏱ ❓, Treffer, Wunschzettel."],["Zweite-Chance","drin","Im Spiel seit 2.1: Checkpoints und Leichter-Modus."],["Fehler-Seite","drin","Im Spiel seit 2.1: Entwickler-Seite, Hänger-Uhr, Spielcode-Kopie."],["Buchungsstelle","drin","Im Spiel seit 2.1: Buchungen mit Nummer in der Chefmappe."],["Kostenzettel","drin","Im Spiel seit 2.1."],["Lohn-Kasse","drin","Im Spiel seit 2.1."],["Hof-Tafel","drin","Im Spiel seit 2.1."],["Läufer-Lehre","drin","Im Spiel seit 2.1."],["Geräte-Wartung","drin","Im Spiel seit 2.1."],["Schuldenbuch","drin","Seit 2.1: Aufschieben, Falk kauft Schulden."],["Licht-Glimmen","drin","Im Spiel seit 2.2."],["Schnitt-Moment","drin","Im Spiel seit 2.2 (ohne Zeitlupe)."],["Verkaufs-Kamera","drin","Im Spiel seit 2.2 (ohne Tütchen-Wisch)."],["Tageslicht","drin","Seit 2.2 als Färbung der Stadt, Party-Rand."],["Schwung-Kette","drin","Im Spiel seit 2.2."],["Jana lernt","drin","Im Spiel seit 2.2 (eine Routine)."],["Hof-Zonen","next","Seit 2.2 Anzeige mit Farbbalken. Offen: Zonen per Ziehen (Hof-Neubau nötig)."],["Halle 5","drin","Seit 2.3: Die Nacht an Halle 5 mit 3 Takten."],["Hände-Sprache","next","Offen: Überblendung braucht Umbau des Animationssystems."],["Nebenraum","next","Offen: braucht neue Raum-Geometrie."],["Billboard","next","Offen: zuerst auf dem iPhone messen."]];
 for(const x of S.plan){const m=M.find(q=>String(x.t||"").includes(q[0]));if(!m)continue;x.s=m[1];x.p=(x.p||[]);if(!x.p.some(q=>String(q.x).startsWith(m[2].slice(0,18))))x.p.unshift({x:m[2]})}S.p23=1;save();draw()}
/* ---------- Neustart 27.12.: heutiger Stand ist der Startpunkt ---------- */
async function neustart(){if(S.neu1227)return;try{if(db)await db.doc("studio/archiv").set(JSON.parse(JSON.stringify({at:Date.now(),plan:S.plan||[],eingang:S.eingang||[],themen:S.themen||[],chat:S.chat||[],ideen:ID.map(i=>({t:i.t,abt:i.abt,r:i.r?{titel:i.r.titel,kurz:i.r.kurz}:null}))})))}catch(e){}
 for(const i of ID.slice())ideeSpeichern(i,i.id);ID=[];try{localStorage.setItem("chefbuero_ideen","[]")}catch(e){}
 S.plan=[];S.eingang=[];S.themen=[];S.chat=[];S.jobs=[];S.autoT={};for(const l of[HOF,LOOK,STORY])for(const p of l)if(!S.staff.includes(p.id))setzen(p);S.auto=1;S.neu1227=1;save();draw();toast("Neustart: 5 Abteilungen, frischer Plan, Autopilot ist an.")}
draw();
(async()=>{
 const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
 use("sample").then(x=>sample=x);
 use("tts").then(x=>{tts=x;x?.soundButton?.($("#slot")).catch(()=>{})});
 db=await use("db");if(!db){neustart();try{planUpdate17();planUpdate18();planUpdate23()}catch(e){}return}
 const annehmen=d=>{const alt=S.jobs||[],mit=d.jobs||[];S={...d,jobs:mit.length?mit.concat(alt.filter(x=>!mit.some(m=>m.id===x.id))):alt};planFit()};
 try{const s=await db.doc("studio/state").get();
  if(!s.exists&&s.metadata?.fromCache)return;
  const d=s.exists?JSON.parse(JSON.stringify(s.data())):null;if(d&&(d.at||0)>=localAt){annehmen(d);if(view)close()}
  const V=db.collection("vortraege"),q=await V.get();if(!q.metadata?.fromCache){const neu=q.docs.length>0;if(neu)S.jobs=S.jobs.filter(j=>q.docs.some(x=>x.id===j.id)||(d?.jobs||[]).some(x=>x.id===j.id)||jobZeit(j)>(d?.at||0));jobsRein(q.docs);jobsDa=true}
  const U=db.collection("ideen");try{const u=await U.get();if(!u.metadata?.fromCache)ID=ID.filter(x=>ideeAn===x.id||u.docs.some(q=>q.id===x.id)||x.at>Date.now()-6e4);ideenRein(u.docs);U.onSnapshot(n=>{if(n.metadata?.fromCache)return;ID=ID.filter(x=>ideeAn===x.id||n.docs.some(q=>q.id===x.id)||x.at>Date.now()-6e4);ideenRein(n.docs);ideenListe()},()=>{})}catch(e){}
  loaded=true;planFit();await neustart();try{planUpdate17();planUpdate18();planUpdate23()}catch(e){}if((S.at||0)>(d?.at||0)||(d?.jobs||[]).length)push();draw();render();
  V.onSnapshot(n=>{if(n.metadata?.fromCache||!jobsDa)return;jobsRein(n.docs);draw();if(view?.k==="res")render()},()=>{});
  db.doc("studio/state").onSnapshot(n=>{if(!n.exists||n.metadata?.fromCache)return;const x=JSON.parse(JSON.stringify(n.data()));if((x.at||0)<=(S.at||0))return;annehmen(x);try{localStorage.setItem("chefbuero",JSON.stringify(S))}catch(e){}draw();if(!["punkt","neu"].includes(view?.k))render()},()=>{});
  if((S.eingang||[]).length&&view?.k==="plan")render();
 }catch(e){toast("Gespeicherter Stand nicht erreichbar.")}
})();

/* Umkleide: der Charakter aus dem Spiel laeuft live in einem eigenen Fenster */
let umk=null;$("#umkauf").onclick=async()=>{const d=$("#umk");if(!d.open)d.showModal();if(umk)return;umk=1;const e=await window.claude?.use?.("embed")?.catch?.(()=>null),r=await e?.render?.($("#figur"),{server:"Artifacts",tool:"render_artifact",input:{slug:FIGUR},theme:"dark"});if(!r)umk=null;else umk=r};
$("#umkzu").onclick=()=>$("#umk").close();$("#umk").addEventListener("close",()=>{try{umk?.remove?.()}catch(e){}umk=null;$("#figur").innerHTML=`<a href="${FIGUR}" target="_blank" rel="noopener">Charakter öffnen</a>`});

/* Tafel: Neu im Spiel */
const SPIEL="https://claude.ai/artifact/GrzutGRHziPHxr9wZYrq5r",NEUES={"stand": "31.12.2026, Version 4.3", "drin": ["Großer Keller 16 × 10 m mit Nebenraum, Geräte-Lager", "Bau-Modus: 3D von oben, antippen und hinstellen", "Wegfinder: alle laufen um Hindernisse herum", "Handy-Wisch, Leisten unter der Karte, Waffenauswahl, Emotes, bessere Karte", "Einführung und Neuigkeiten, Vollbild-App"], "offen": ["Billboard-Kulisse", "Geld waschen und Immobilien", "Begehbarer Laden, Hof-Zonen ziehen"]};
{const e=$("#neues");e.innerHTML=`<div class="nk"><h2>Neu im Spiel</h2><small>Stand ${esc(NEUES.stand)}</small></div><ul>${NEUES.drin.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3>Wartet auf dein Go</h3><ul class="go_">${NEUES.offen.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><a class="spielen" href="${SPIEL}" target="_blank" rel="noopener">Null Euro spielen</a>`}

/* ================= Leitstelle: Kommunikation zwischen Chef und Büros ================= */
var ABK={keller:"Keller",hof:"Hof & Team",look:"Grafik",story:"Story",technik:"Technik"};
var leitLauf="",leitFehler="",leitBrief="",leitOffen={brief:1,fokus:0,frage:1,abst:1};
var seit0=S.seen||0,planN0=S.seenPlan??(S.plan||[]).length;
setTimeout(()=>{S.seen=Date.now();S.seenPlan=(S.plan||[]).length;save()},15000);
function VORG(){const o=[],P_=S.prio||{};if(S.fokus)o.push("Fokus des Chefs gerade: "+S.fokus);if((S.abgelehnt||[]).length)o.push("Vom Chef abgelehnt, nicht wieder vorschlagen: "+S.abgelehnt.slice(-15).join("; "));const h=Object.keys(ABK).filter(c=>P_[c]==="hoch"),pz=Object.keys(ABK).filter(c=>P_[c]==="pause");if(h.length)o.push("Hohe Priorität: "+h.map(c=>ABK[c]).join(", "));if(pz.length)o.push("Pausiert (nichts Neues planen): "+pz.map(c=>ABK[c]).join(", "));
 const an=(S.antw||[]).slice(-10);if(an.length)o.push("Antworten des Chefs auf eure Rückfragen (unbedingt beachten): "+an.map(x=>"["+(ABK[x.abt]||x.von||"Team")+"] "+x.f+" → "+x.a).join(" | "));
 const A=S.abst;if(A&&A.naechste)o.push("Letzte Abstimmung der Büros: "+A.zus+" Nächste Schritte: "+Object.entries(A.naechste).map(([c,x])=>(ABK[c]||c)+": "+x).join("; ")+(A.ueber&&A.ueber.length?" Übergaben: "+A.ueber.map(u=>(ABK[u.von]||u.von)+" → "+(ABK[u.an]||u.an)+": "+u.was).join("; "):""));
 return o.length?"\nVORGABEN UND ABSPRACHEN: "+o.join("\n"):""}
var ljZeit=j=>+(String(j.id).match(/\d{12,13}/)||[0])[0];
function offeneFragen(){const l=[];for(const j of S.jobs||[]){if(!j.frage||j.fa||j.status==="nein")continue;const p=by(j.who);l.push({k:"j",id:j.id,von:p?p.name:"Team",abt:p?p.cat:"",f:j.frage,t:ljZeit(j)})}for(const q of (S.abst&&S.abst.fragen)||[])if(!q.fa)l.push({k:"a",id:q.id,von:"Aus der Abstimmung",abt:q.abt,f:q.frage,t:S.abst.at});return l.sort((x,y)=>y.t-x.t).slice(0,12)}
function antworten(k,id,txt){txt=String(txt||"").trim();const q=k==="j"?(S.jobs||[]).find(j=>j.id===id):((S.abst&&S.abst.fragen)||[]).find(x=>x.id===id);if(!q)return;const p=k==="j"?by(q.who):null;q.fa=txt?"ja":"weg";if(txt){S.antw=(S.antw||[]).concat({von:p?p.name:"",abt:p?p.cat:q.abt,f:q.frage,a:txt.slice(0,400),t:Date.now()}).slice(-20);toast("Antwort geht an "+(p?p.name:ABK[q.abt]||"die Büros"));if(p)say(p,"Alles klar, Chef. Danke!")}save();draw()}
var vorZeit=t=>{if(!t)return"deinem ersten Besuch";const m=(Date.now()-t)/6e4;return m<60?Math.max(1,Math.round(m))+" Min.":m<1440?Math.round(m/60)+" Std.":Math.round(m/1440)+" Tagen"};
function leitDraw(){if(typeof vorZeit!=="function")return;let el=$("#leit");{const f=document.activeElement;if(el&&f&&el.contains(f)&&/TEXTAREA|INPUT/.test(f.tagName)&&Date.now()-(window._klickT||0)>700){window._leitNach=1;return}}if(!el){el=document.createElement("section");el.id="leit";el.className="card";const r=$("#idee");r.parentNode.insertBefore(el,r)}
 const neuJ=(S.jobs||[]).filter(j=>ljZeit(j)>seit0),neuP=Math.max(0,(S.plan||[]).length-planN0),neuI=(typeof ID!=="undefined"?ID:[]).filter(i=>i.r&&(i.at||0)>seit0),F=offeneFragen(),P_=S.prio||{},A=S.abst,ab=k=>leitOffen[k]?"auf":"";
 const box=(k,t,badge,inner)=>`<div class="lbox ${ab(k)}"><button class="lkopf" data-l="tog" data-id="${k}"><b>${t}</b>${badge?`<span class="lbad">${badge}</span>`:""}<i>${leitOffen[k]?"▾":"▸"}</i></button>${leitOffen[k]?`<div class="lin">${inner}</div>`:""}</div>`;
 let h=`<div class="lhd"><div><h2>📡 Leitstelle</h2><small>Hier sprichst du mit allen Büros gleichzeitig</small></div>${leitLauf?`<span class="lrun">${esc(leitLauf)}</span>`:""}</div>`;
 if(leitFehler)h+=`<p class="lfehl">${esc(leitFehler)}</p>`;
 h+=box("brief","☀️ Briefing",neuJ.length+neuP+neuI.length?"neu":"",`<p class="sub">Seit ${vorZeit(seit0)}:</p><div class="lzahl"><span><b>${neuP}</b>neue Plan-Punkte</span><span><b>${neuI.length}</b>fertige Pläne</span><span><b>${neuJ.length}</b>neue Vorträge</span><span><b>${F.length}</b>offene Fragen</span></div>${(S.plan||[]).slice(-3).reverse().map(x=>`<p class="lli">• ${esc(x.t)}</p>`).join("")}${leitBrief?`<div class="lbrief">${esc(leitBrief)}</div>`:""}<button class="go" data-l="brief" ${leitLauf?"disabled":""}>🎙️ Team-Briefing anhören</button>`);
 h+=box("fokus","🎯 Fokus & Prioritäten",S.fokus?"aktiv":"",`<p class="sub">Was ist dir gerade am wichtigsten? Alle Büros richten sich danach.</p><textarea id="lfok" rows="2" maxlength="300" placeholder="Zum Beispiel: Erst den Laden in die Stadt bringen, dann Sounds">${esc(S.fokus||"")}</textarea><button class="gold lsm" data-l="fok">Fokus speichern</button><p class="sub">Priorität je Büro antippen: normal → hoch → Pause</p><div class="lprio">${Object.keys(ABK).map(c=>{const v=P_[c]||"normal";return`<button class="lp ${v}" data-l="prio" data-id="${c}"><b>${ABK[c]}</b><small>${v==="hoch"?"🔥 hoch":v==="pause"?"⏸ Pause":"normal"}</small></button>`}).join("")}</div>`);
 h+=box("frage","📨 Rückfragen an dich",F.length||"",(F.length?F.map(q=>`<div class="lq"><small>${esc(q.von)}${q.abt&&ABK[q.abt]?" · "+ABK[q.abt]:""}</small><p>${esc(q.f)}</p><textarea rows="2" data-q="${q.k}:${esc(q.id)}" placeholder="Deine Antwort"></textarea><div class="lrow"><button class="go" data-l="antw" data-id="${q.k}:${esc(q.id)}">Antworten</button><button data-l="weg" data-id="${q.k}:${esc(q.id)}">Erledigt</button><button class="abl" data-l="qabl" data-id="${q.k}:${esc(q.id)}">✕ Ablehnen</button></div></div>`).join(""):`<p class="sub">Keine offenen Fragen. Die Büros fragen hier nach, wenn sie etwas von dir brauchen.</p>`)+((S.antw||[]).length?`<p class="sub">Deine letzten Antworten (die Büros kennen sie):</p>${S.antw.slice(-3).reverse().map(x=>`<p class="lli">✔ ${esc(x.a)}</p>`).join("")}`:""));
 h+=box("abst","🤝 Abstimmung der Büros",A?"":"",`<p class="sub">Alle Büros gleichen ihre Pläne ab: wer was als Nächstes macht, wer wem zuarbeitet und wo es hakt.</p>${A?`<div class="lbrief">${esc(A.zus)}</div>${Object.entries(A.naechste||{}).map(([c,x])=>`<div class="lab"><span class="ltag">${esc(ABK[c]||c)}</span><p>${esc(x)}</p><button class="lsm2" data-l="umsetz" data-id="${esc(c)}">Ausarbeiten</button></div>`).join("")}${(A.ueber||[]).length?`<h3>Übergaben</h3>${A.ueber.map(u=>`<p class="lli">🔁 <b>${esc(ABK[u.von]||u.von)} → ${esc(ABK[u.an]||u.an)}:</b> ${esc(u.was)}</p>`).join("")}`:""}${(A.konf||[]).length?`<h3>Was noch hakt</h3>${A.konf.map(k=>`<p class="lli">⚠️ ${esc(k)}</p>`).join("")}`:""}<p class="sub">Stand: vor ${vorZeit(A.at)}</p>`:""}<button class="gold" data-l="abst" ${leitLauf?"disabled":""}>${A?"Neu abstimmen":"Büros jetzt abstimmen"}</button>`);
 h+=`<div class="lchips"><small>Direkt an ein Büro schreiben:</small>${Object.keys(ABK).map(c=>`<button data-l="an" data-id="${c}">@${ABK[c]}</button>`).join("")}</div>`;
 const fo=document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#leit")?document.activeElement:null,keep={};el.querySelectorAll("textarea").forEach(t=>{keep[t.id||t.dataset.q]=t.value});
 el.innerHTML=h;el.querySelectorAll("textarea").forEach(t=>{const k=t.id||t.dataset.q;if(keep[k]!==undefined&&t.id!=="lfok")t.value=keep[k];else if(t.id==="lfok"&&keep.lfok!==undefined&&keep.lfok!==(S.fokus||""))t.value=keep.lfok})}
async function leitBriefing(){if(!sample){leitFehler="Das Briefing geht nur, wenn die Seite in Claude geöffnet ist.";draw();return}const team=S.staff.map(by).filter(Boolean);if(!team.length){toast("Stell zuerst jemanden ein.");return}const p=team[0];leitLauf="Briefing wird vorbereitet …";leitFehler="";draw();
 try{const neu=(S.plan||[]).slice(-Math.max(3,Math.min(8,(S.plan||[]).length-planN0))).map(x=>x.t).join("; "),F=offeneFragen().map(q=>q.von+": "+q.f).join(" | ");
  const r=await sample([{role:"user",content:persona(p)+`\nDu bist heute Sprecher aller Büros. Gib dem Chef ein kurzes gesprochenes Briefing (70 bis 110 Wörter, ohne Formatierung): was die Büros zuletzt geplant haben (${neu||"noch nichts Neues"}), was als Nächstes ansteht${S.abst?" laut Abstimmung":""}, und welche Fragen offen sind (${F||"keine"}). Schließe mit einer klaren Empfehlung, was der Chef jetzt entscheiden oder bauen lassen sollte.`}],{modelTier:"default",cache:false});
  leitBrief=String(r.text||"").trim();say(p,leitBrief)}catch(e){leitFehler=why(e)}leitLauf="";draw()}
async function leitAbstimmen(){if(!sample){leitFehler="Die Abstimmung geht nur, wenn die Seite in Claude geöffnet ist.";draw();return}const da=Object.keys(ABK).filter(c=>abtTeam(c).length);if(!da.length){toast("Stell zuerst Leute in den Büros ein.");return}leitLauf="Büros stimmen sich ab …";leitFehler="";draw();
 try{const team=da.map(c=>ABK[c]+": "+abtTeam(c).slice(0,4).map(p=>p.name+" ("+p.role+")").join(", ")).join("\n"),ideen=(typeof ID!=="undefined"?ID:[]).filter(i=>i.r).slice(-8).map(i=>(ABK[i.abt]||"")+": "+i.r.titel).join("; ");
  const r=await sample.json(`Du leitest die wöchentliche Abstimmungsrunde eines kleinen Spielestudios für das Handy-Browserspiel "Null Euro" (3D, GTA-artig, Keller-Anbau, Hof-Verkauf, Team, eigener Laden). Sprache Deutsch, konkret, kurz.
Büros und Leute:
${team}
Stand vom Spiel: ${STAND}${VORG()}
Gesamtplan: ${(typeof planText==="function"?planText(9000):S.plan.map(x=>x.t).join("; ")).slice(0,9000)}
Letzte Pläne der Büros: ${ideen||"keine"}
Aufgabe: Stimmt die Büros aufeinander ab, sodass sie nicht doppelt arbeiten und einander zuarbeiten. Beachte Fokus, Prioritäten und Antworten des Chefs. Pausierte Büros bekommen keinen neuen Schritt.
Antworte nur als JSON: {"zus":"2 Sätze: worauf sich alle einigen","naechste":{${da.map(c=>'"'+c+'":"nächster konkreter Schritt, 1 Satz"').join(",")}},"ueber":[{"von":"büro-id","an":"büro-id","was":"was übergeben wird"}],"konf":["was hakt oder doppelt ist, höchstens 3"],"fragen":[{"abt":"büro-id","frage":"was der Chef entscheiden muss"}]}
Büro-ids: ${da.join(", ")}. Höchstens 4 Übergaben und 3 Fragen.`,{modelTier:"default",cache:false});
  if(!r||!r.naechste)throw{code:"bad"};const P_=S.prio||{},nx={};for(const c of da)if(r.naechste[c]&&P_[c]!=="pause")nx[c]=String(r.naechste[c]).slice(0,300);
  S.abst={at:Date.now(),zus:String(r.zus||"").slice(0,400),naechste:nx,ueber:(Array.isArray(r.ueber)?r.ueber:[]).slice(0,4).map(u=>({von:String(u.von||""),an:String(u.an||""),was:String(u.was||"").slice(0,200)})),konf:(Array.isArray(r.konf)?r.konf:[]).slice(0,3).map(x=>String(x).slice(0,200)),fragen:(Array.isArray(r.fragen)?r.fragen:[]).slice(0,3).map((q,i)=>({id:"a"+Date.now()+i,abt:String(q.abt||""),frage:String(q.frage||"").slice(0,300)}))};
  save();leitOffen.abst=1;toast("Abstimmung fertig");const p=abtTeam(da[0])[0];if(p)say(p,S.abst.zus)}catch(e){leitFehler=e&&e.code==="bad"?"Die Abstimmung hat nicht geklappt. Versuch es nochmal.":why(e)}leitLauf="";draw()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-l]");if(!b)return;const a=b.dataset.l,id=b.dataset.id;
 if(a==="tog"){leitOffen[id]=!leitOffen[id];draw();return}
 if(a==="brief")return leitBriefing();
 if(a==="abst")return leitAbstimmen();
 if(a==="fok"){S.fokus=($("#lfok").value||"").trim().slice(0,300);save();toast(S.fokus?"Fokus gespeichert. Alle Büros richten sich danach.":"Fokus gelöscht");draw();return}
 if(a==="prio"){S.prio=S.prio||{};const v=S.prio[id]||"normal";S.prio[id]=v==="normal"?"hoch":v==="hoch"?"pause":"normal";save();toast(ABK[id]+": "+(S.prio[id]==="hoch"?"hohe Priorität":S.prio[id]==="pause"?"pausiert":"normal"));draw();return}
 if(a==="qabl"){if(!b.dataset.sicher){b.dataset.sicher=1;b.textContent="Wirklich?";return}const[k,...r]=id.split(":"),qid=r.join(":"),q=k==="j"?(S.jobs||[]).find(j=>j.id===qid):((S.abst&&S.abst.fragen)||[]).find(x=>x.id===qid);if(q){S.abgelehnt=(S.abgelehnt||[]).concat(String(q.frage).slice(0,120)).slice(-30)}antworten(k,qid,"Nein, abgelehnt. Das bitte nicht umsetzen und nicht wieder vorschlagen.");toast("Abgelehnt. Die Büros lassen das sein.");return}
 if(a==="antw"||a==="weg"){const[k,...r]=id.split(":"),qid=r.join(":"),t=document.querySelector(`#leit textarea[data-q="${CSS.escape(id)}"]`);if(a==="antw"&&!(t&&t.value.trim())){toast("Schreib zuerst eine Antwort.");return}antworten(k,qid,a==="antw"?t.value:"");return}
 if(a==="umsetz"){const x=S.abst&&S.abst.naechste&&S.abst.naechste[id];if(!x)return;const box=$("#ideeText");if(box){box.value=x;try{WAHL.clear();werSetzen(id)}catch(_){}box.scrollIntoView({behavior:"smooth",block:"center"});toast("Steht im Ideenfeld. Tippe auf „Gemeinsam ausarbeiten“.")}return}
 if(a==="an"){merkeGelesen&&merkeGelesen();open({k:"gruppe"});setTimeout(()=>{const i=$("#in");if(i){i.value="@"+ABK[id]+" ";i.focus()}},150);return}
});
try{leitDraw()}catch(e){}

/* Eingabe nicht mehr verlieren: Hintergrund-Updates warten, bis du fertig getippt hast */
document.addEventListener("pointerdown",()=>{window._klickT=Date.now()},true);document.addEventListener("click",()=>{window._klickT=Date.now()},true);
document.addEventListener("focusout",e=>{setTimeout(()=>{const f=document.activeElement;if(f&&/TEXTAREA|INPUT/.test(f.tagName))return;if(window._renderNach){window._renderNach=0;try{render()}catch(_){}}if(window._leitNach){window._leitNach=0;try{draw()}catch(_){}}},120)},true);
/* Ideen ablehnen: kommt weg, auch aus dem Plan, und wird nicht wieder vorgeschlagen */
document.addEventListener("click",e=>{const b=e.target.closest('[data-l="iabl"]');if(!b)return;const id=b.dataset.id,i=ID.find(x=>x.id===id);if(!i)return;if(!b.dataset.sicher){b.dataset.sicher=1;b.textContent="Wirklich ablehnen?";return}const t=i.r?i.r.titel:String(i.t).slice(0,80);S.abgelehnt=(S.abgelehnt||[]).concat(t).slice(-30);if(i.r)S.plan=(S.plan||[]).filter(x=>x.t!==i.r.titel);ID=ID.filter(x=>x.id!==id);try{ideeSpeichern(null,id)}catch(_){}save();close();draw();toast("Abgelehnt. Die Büros schlagen das nicht wieder vor.")},true);

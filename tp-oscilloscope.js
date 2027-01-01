/* TP « Lire un oscilloscope », SEITZ FORMATION. © Thomas Seitz. Reproduction interdite sans autorisation. */
(()=>{
const TPS={}, TP={E:null};
const SITE=document.documentElement.dataset.tp||'', dit=m=>parent.postMessage({tp:SITE,...m},'*');
const monter=x=>SITE?dit({haut:x?x.getBoundingClientRect().top:0}):x?x.scrollIntoView({block:'start'}):$('tp').scrollIntoView({block:'start'});
const $=k=>document.getElementById(k), n=(x,d=0)=>{const[a,b]=x.toFixed(d).split('.');return a.replace('-','−').replace(/\B(?=(\d{3})+$)/g,'\u202f')+(b?','+b:'')}, CU='J·kg<sup>−1</sup>·K<sup>−1</sup>';
const i=(a,b)=>b?`<msub><mi>${a}</mi><mi>${b}</mi></msub>`:`<mi>${a}</mi>`, o=x=>`<mo>${x}</mo>`, nb=x=>`<mn>${x}</mn>`, fr=(a,b)=>`<mfrac><mrow>${a}</mrow><mrow>${b}</mrow></mfrac>`, e='<mspace width=".18em"></mspace>', th=k=>i('θ',k);
const F=x=>`<div class="formule"><math display="block">${x}</math></div>`, D=s=>`<div class="dessin">${s}</div>`;
const tx=(x,y,t,p='')=>`<text x="${x}" y="${y}" font-size="14" fill="#1c2230" ${p}>${t}</text>`;
const svg=(h,alt,s)=>`<svg viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${s}</svg>`;
const score=()=>`<div class="bilan"><div><b>${TP.E.ind.length}</b>indice${TP.E.ind.length>1?'s':''} ouvert${TP.E.ind.length>1?'s':''}</div><div><b>${TP.E.faux.length}</b>fausse${TP.E.faux.length>1?'s':''} piste${TP.E.faux.length>1?'s':''} suivie${TP.E.faux.length>1?'s':''}</div></div>`;
const EXEMPLE='<p class="note">Prenez une feuille et une calculatrice. Les mesures de ce TP sont des valeurs d’exemple, calculées et non relevées en salle.</p>';
const loupe=(t,u='°C')=>{const a=Math.floor(t)-1,y=v=>196-(v-a)*62;let s='';for(let k=0;k<=30;k++){const v=a+k/10,g=k%10===0,m=k%5===0;s+=`<path d="M196 ${y(v).toFixed(1)}h${g?34:m?24:15}" stroke="#1c2230" stroke-width="${g?2.4:1.3}"/>`;if(g)s+=`<text x="238" y="${y(v)+6}" font-size="18" font-weight="600" fill="#1c2230">${Math.round(v)}</text>`}
return svg(212,'Thermomètre vu de près, gradué tous les 0,1 °C : lisez le niveau',`<rect x="140" y="-10" width="136" height="240" fill="#fff" stroke="#1B3353" stroke-width="2.5"/><rect x="164" y="-10" width="26" height="240" fill="#eef3fb"/><rect x="164" y="${y(t).toFixed(1)}" width="26" height="240" fill="#a8321f"/>${s}`+tx(22,40,'En '+u)+tx(22,104,'1 petit trait')+tx(22,124,'= 0,1 '+u))};
const droite=(X,Y)=>{const N=X.length,mx=X.reduce((a,b)=>a+b)/N,my=Y.reduce((a,b)=>a+b)/N;let a=0,b=0;X.forEach((x,k)=>{a+=(x-mx)*(Y[k]-my);b+=(x-mx)**2});return[a/b,my-a/b*mx]};
const tracer=(g,f,c='#1B3353',a=g.x[0],b=g.x[1],N=80)=>`<path d="M${[...Array(N+1).keys()].map(k=>{const v=a+(b-a)*k/N;return (48+(v-g.x[0])*292/(g.x[1]-g.x[0])).toFixed(1)+' '+(168-(f(v)-g.y[0])*146/(g.y[1]-g.y[0])).toFixed(1)}).join('L')}" fill="none" stroke="${c}" stroke-width="3"/>`;
const graphe=(g,pts,plus='')=>{const x=v=>48+(v-g.x[0])*292/(g.x[1]-g.x[0]),y=v=>168-(v-g.y[0])*146/(g.y[1]-g.y[0]);return `<path d="M48 12V168H350" fill="none" stroke="#1c2230" stroke-width="2"/>`+g.yt.map(v=>`<path d="M48 ${y(v)}H350" stroke="#c6d2e2"/>`+tx(42,y(v)+5,n(v,g.yd||0),'text-anchor="end" style="font-size:13px"')).join('')+g.xt.map(v=>tx(x(v),186,n(v,g.xd||0),'text-anchor="middle" style="font-size:13px"')).join('')+tx(56,20,g.yn,'style="font-size:13px"')+tx(350,204,g.xn,'text-anchor="end" style="font-size:13px"')+(g.traits||[]).map(([a,b,c,t])=>`<path d="M${x(g.x[0])} ${y(a*g.x[0]+b)}L${x(g.x[1])} ${y(a*g.x[1]+b)}" stroke="${c}" stroke-width="2.5"/>`+(t?tx(x(g.x[1])-4,y(a*g.x[1]+b)+(t[1]||-8),t[0],`text-anchor="end" font-weight="600"`):'')).join('')+pts.map(([a,b,c='#a8321f'])=>`<circle cx="${x(a).toFixed(1)}" cy="${y(b).toFixed(1)}" r="5.5" fill="${c}"/>`).join('')+plus};
const jeuOk=()=>TP.E.lu['j-'+TP.E.ou], jeuFini=()=>{TP.E.lu['j-'+TP.E.ou]=1};
const dire=(net,t,bon)=>{$('mot').className='mot'+(bon?' bon':'');$('mot').innerHTML=t;net($('mot'))};
const MOT='<div class="mot" id="mot" role="status"></div>', GO=(t='Continuer')=>`<button class="plein" id="go">${t}</button>`;
const essais=(l,fin,attente)=>{const j=(z,fini,net)=>{const E=TP.E,k='e-'+E.ou,vus=E.lu[k]||(E.lu[k]=[]);
 z.innerHTML=D(`<div id="scene">${attente()}</div>`)+`<div class="cases">${l.map((x,a)=>`<button data-e="${a}">${x.n}</button>`).join('')}</div>`+MOT+GO();
 const voir=()=>{l.forEach((_,a)=>z.querySelector(`[data-e="${a}"]`).classList.toggle('vu',vus.includes(a)));$('go').hidden=vus.length<l.length};voir();
 z.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const a=+b.dataset.e;if(!vus.includes(a))vus.push(a);$('scene').innerHTML=l[a].s();net($('scene'));const tout=vus.length===l.length;dire(net,`<p>${l[a].r}</p>`+(tout&&fin?`<p>${fin}</p>`:''),tout);if(!tout)$('mot').className='mot info';if(tout)jeuFini();voir()});
 $('go').onclick=fini};j.essai={type:'essais'};return j};
const classer=(l,cases,fin)=>{const j=(z,fini,net)=>{const E=TP.E,k='c-'+E.ou;let a=E.lu[k]||0;
 z.innerHTML='<div id="objet"></div>'+`<div class="cases">${cases.map((c,b)=>`<button data-c="${b}">${c}</button>`).join('')}</div>`+MOT+GO();
 const voir=()=>{const f=a>=l.length;$('objet').innerHTML=f?'':(l[a][3]?D(l[a][3]()):'')+`<p class="objet"><small>${a+1} sur ${l.length}</small>${l[a][0]}</p>`;net($('objet'));z.querySelector('.cases').hidden=f;$('go').hidden=!f};voir();if(a>=l.length)dire(net,`<p>${fin}</p>`,1);
 z.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const o=l[a];if(+b.dataset.c!==o[1])return dire(net,`<p><b>Pas là.</b> ${o[2]}</p>`);a++;E.lu[k]=a;const f=a>=l.length;dire(net,`<p><b>Oui.</b> ${o[2]}</p>`+(f?`<p>${fin}</p>`:''),1);if(f)jeuFini();voir()});
 $('go').onclick=fini};j.essai={type:'classer',bons:l.map(x=>x[1])};return j};
const regler=c=>{const j=(z,fini,net)=>{let v=jeuOk()?c.cible:c.de;
 z.innerHTML=D('<div id="scene"></div>')+`<div class="ecran"><span id="aff"></span></div><label for="cur">${c.geste}</label><input class="curseur" type="range" id="cur" min="${c.min}" max="${c.max}" step="${c.pas}" value="${v}">`+MOT+GO(c.but||'Valider ce réglage');
 const voir=()=>{$('scene').innerHTML=c.svg(v);$('aff').innerHTML=c.aff(v);net($('aff'));net($('scene'));$('cur').setAttribute('aria-valuetext',$('aff').textContent)},bien=()=>{$('cur').disabled=true;dire(net,`<p>${c.ok}</p>`,1);$('go').textContent='Continuer'};voir();if(jeuOk())bien();
 $('cur').oninput=()=>{v=+$('cur').value;$('mot').innerHTML='';voir()};
 $('go').onclick=()=>{if(jeuOk())return fini();const m=c.juste(v);if(m!==true)return dire(net,`<p>${m}</p>`);jeuFini();bien()}};j.essai={type:'regler',cible:c.cible};return j};
const chrono=c=>{const j=(z,fini,net)=>{let etat=0,t0=performance.now(),d=0,bloc=0;const h=x=>n(x,2)+' s',G=[c.de,c.vers],but=c.b-c.a,T=()=>(performance.now()-t0)/1000;
 z.innerHTML=`<ol class="gestes" id="gestes">${G.map(x=>`<li>${x}</li>`).join('')}</ol>`+D(`<div id="scene">${c.svg(0,0,0)}</div>`)+`<div class="ecran"><small>Votre chronomètre</small><span id="aff">0,00 s</span></div>`+GO('')+MOT;
 const pas=()=>{[...$('gestes').children].forEach((l,k)=>l.className=k<etat?'fait':k===etat?'ici':'');$('go').textContent=etat===9?'Continuer':etat?'Arrêter':'Démarrer'};
 const bien=()=>{etat=9;dire(net,`<p>${c.ok}</p>`,1);pas()},rate=x=>{etat=0;pas();dire(net,`<p>${x}</p>`)};
 const tour=()=>{if(!$('scene')||etat===9)return;let t=T();if(!c.libre&&t>c.fin){t0=performance.now();t=0;if(etat)rate(c.rate)}if(etat&&t-d>but*2.6)rate(c.rate);$('scene').innerHTML=c.svg(t,etat,d);if(etat)$('aff').textContent=h(t-d);requestAnimationFrame(tour)};
 if(jeuOk())bien();else{pas();requestAnimationFrame(tour)}
 $('go').onclick=()=>{if(etat===9)return performance.now()>bloc&&fini();const t=T();
  if(!etat){if(!c.libre&&t<c.a-c.tol*2)return rate(c.tot);if(!c.libre&&t>c.a+c.tol*2)return rate(c.tard);d=t;etat=1;$('mot').innerHTML='';return pas()}
  const m=t-d;$('aff').textContent=h(m);if(Math.abs(m-but)>c.tol)return rate(`Vous trouvez ${h(m)}. ${c.mal?.(m)||(m<but?'Arrêt trop tôt':'Arrêt trop tard')+', recommencez.'}`);
  bloc=performance.now()+700;jeuFini();bien();dire(net,`<p>Vous trouvez ${h(m)}. ${c.ok}</p>`,1)}};j.essai={type:'chrono',a:c.a,b:c.b};return j};
const film=c=>{const j=(z,fini,net)=>{const N=c.X.length;let k=jeuOk()?N:0,h=0;
 z.innerHTML=(c.svg?D('<div id="scene"></div>'):'')+D('<svg id="courbe" viewBox="0 0 360 210" role="img" aria-label="Courbe enregistrée"></svg>')+MOT+GO(c.go);
 const voir=()=>{if(c.svg)$('scene').innerHTML=c.svg(Math.max(k-1,0));const g=c.g,x=v=>48+(v-g.x[0])*292/(g.x[1]-g.x[0]),y=v=>168-(v-g.y[0])*146/(g.y[1]-g.y[0]);
  $('courbe').innerHTML=graphe(g,c.relie==='seul'?[]:c.Y.flatMap(([Y,col])=>c.X.slice(0,k).map((v,a)=>[v,Y[a],col])),c.Y.map(([Y,col,nom,pos])=>(k>1&&c.relie?`<path d="M${c.X.slice(0,k).map((v,a)=>x(v).toFixed(1)+' '+y(Y[a]).toFixed(1)).join('L')}" fill="none" stroke="${col}" stroke-width="2.5"/>`:'')+(k===N&&nom?tx(...pos,nom,`fill="${col}" style="fill:${col}" font-weight="700"`):'')).join(''))},
 bien=()=>{dire(net,`<p>${c.ok}</p>`,1);$('go').disabled=false;$('go').textContent='Continuer'};voir();if(k===N)bien();
 $('go').onclick=()=>{if(jeuOk())return fini();if(h)return;$('go').disabled=true;h=setInterval(()=>{if(!$('courbe'))return clearInterval(h);k++;voir();if(k>=N){clearInterval(h);jeuFini();bien()}},c.dt||220)}};j.essai={type:'film'};return j};
const table=(tete,l)=>`<div class="tab"><table><tr>${tete.map(x=>`<th>${x}</th>`).join('')}</tr>${l.map(r=>`<tr>${r.map((x,k)=>k?`<td>${x}</td>`:`<th>${x}</th>`).join('')}</tr>`).join('')}</table></div>`;
const RET='Reprendre l’enquête', FINI=['Refaire l’enquête','zero'];

const VO={jaune:'#ffd23f',bleu:'#6fd3ff'}, uV=x=>x<1?n(x*1000)+' mV':n(x)+' V', uS=x=>x<1e-3?n(x*1e6)+' µs':n(x*1e3,x*1e3%1?1:0)+' ms';
const ecran=o=>{const g=34,X=10,Y=8,W=340,H=272;let s=`<rect x="${X-4}" y="${Y-4}" width="${W+8}" height="${H+8}" rx="8" fill="#0c1a14"/>`;
 for(let a=0;a<=10;a++)s+=`<path d="M${X+a*g} ${Y}v${H}" stroke="${a===5?'#7d9a8b':'#2f4a3e'}"/>`;for(let a=0;a<=8;a++)s+=`<path d="M${X} ${Y+a*g}h${W}" stroke="${a===4?'#7d9a8b':'#2f4a3e'}"/>`;
 let p='';for(let a=0;a<=50;a++)p+=`M${(X+a*g/5).toFixed(1)} ${Y+H/2-4}v8`;for(let a=0;a<=40;a++)p+=`M${X+W/2-4} ${(Y+a*g/5).toFixed(1)}h8`;s+=`<path d="${p}" stroke="#7d9a8b"/>`;
 s+=`<svg x="${X}" y="${Y}" width="${W}" height="${H}">`+o.v.map(v=>`<path d="M${[...Array(681)].map((_,a)=>(a/2)+' '+Math.max(-20,Math.min(H+20,H/2-(v.z||0)*g-v.f(a/68*o.b)/v.c*g)).toFixed(1)).join('L')}" fill="none" stroke="${v.k||VO.jaune}" stroke-width="3" stroke-linejoin="round"/>`).join('')
 +(o.h||[]).map(v=>`<path d="M0 ${H/2-v*g}H${W}" stroke="#ff8a7a" stroke-width="2" stroke-dasharray="8 5"/>`).join('')+(o.t||[]).map(v=>`<path d="M${v*g} 0V${H}" stroke="#ff8a7a" stroke-width="2" stroke-dasharray="8 5"/>`).join('')+'</svg>';
 return svg(o.nu?288:314,o.alt||'Écran d’oscilloscope',s+(o.nu?'':tx(12,304,o.bas||o.v.map((v,a)=>`${o.v.length>1?'Voie '+(a+1)+' : ':''}${uV(v.c)}/div`).join('   '),'font-weight="600"')+(o.sansTemps?'':tx(348,304,uS(o.b)+'/div','text-anchor="end" font-weight="600"'))))};
const quiz=(l,fin)=>{const j=(z,fini,net)=>{const E=TP.E,k='q-'+E.ou,e=E.lu[k]||(E.lu[k]={a:0,p:0,n:l.length,r:0});
 const voir=()=>{const f=e.a>=l.length;if(f){z.innerHTML=MOT+GO();dire(net,`<p><b>${e.p} sur ${l.length} du premier coup.</b> ${fin}</p>`,1);$('go').onclick=fini;return}
  const c=l[e.a];let ok=0;z.innerHTML=`<p class="objet"><small>Question ${e.a+1} sur ${l.length}</small>${c.q}</p>`+(c.s?D(c.s()):'')+`<div class="qcm">${c.r.map(([t],a)=>`<button data-q="${a}" class="${typeof t==='function'?'fig':''}" ${typeof t==='function'?`aria-label="Montage ${'ABCD'[a]}"`:''}><b>${'ABCD'[a]}</b>${typeof t==='function'?D(t()):`<span>${t}</span>`}</button>`).join('')}</div>`+MOT+GO(e.a+1<l.length?'Question suivante':'Voir mon résultat');net(z);$('go').hidden=true;
  z.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(ok)return;const a=+b.dataset.q;if(a!==c.b){e.r=1;b.classList.add('non');b.disabled=true;TP.garder();return dire(net,`<p><b>Pas ${'ABCD'[a]}.</b> ${c.r[a][1]}</p>`)}
   ok=1;if(!e.r)e.p++;e.r=0;e.a++;if(e.a>=l.length)jeuFini();TP.garder();b.classList.add('oui');dire(net,`<p><b>Oui, ${'ABCD'[a]}.</b> ${c.r[a][1]}</p>`,1);$('go').hidden=false;$('go').onclick=()=>{voir();const h=z.querySelector('.objet')||$('mot');monter(h)}})};
 voir()};j.essai={type:'quiz',bons:l.map(x=>x.b)};return j};
const reglage=c=>{const j=(z,fini,net)=>{let [a,b,m]=jeuOk()?c.cible:c.de;const rang=(t,k,id)=>`<div class="bouton"><span>${t}</span><button data-o="${k}-" aria-label="${t} : plus petit">−</button><output id="${id}"></output><button data-o="${k}+" aria-label="${t} : plus grand">+</button></div>`;
 z.innerHTML=D('<div id="scene"></div>')+rang('Calibre','c','oc')+rang('Balayage','b','ob')+(c.modes?`<div class="cases">${c.modes.map((x,k)=>`<button data-m="${k}">Couplage ${x}</button>`).join('')}</div>`:'')+MOT+GO('Valider mes réglages');
 const voir=()=>{$('scene').innerHTML=ecran({v:[{f:m&&c.modes?t=>c.f(t)-c.moy:c.f,c:c.cals[a]}],b:c.bases[b],alt:'Signal à l’écran'});$('oc').textContent=uV(c.cals[a])+'/div';$('ob').textContent=uS(c.bases[b])+'/div';net(z);z.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('vu',+x.dataset.m===m))},
 bien=()=>{z.querySelectorAll('[data-o],[data-m]').forEach(x=>x.disabled=true);dire(net,`<p>${c.ok}</p>`,1);$('go').textContent='Continuer'};voir();if(jeuOk())bien();
 z.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{const d=x.dataset.o[1]==='+'?1:-1;if(x.dataset.o[0]==='c')a=Math.max(0,Math.min(c.cals.length-1,a+d));else b=Math.max(0,Math.min(c.bases.length-1,b+d));$('mot').innerHTML='';voir()});
 z.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{m=+x.dataset.m;$('mot').innerHTML='';voir()});
 $('go').onclick=()=>{if(jeuOk())return fini();const r=c.juste(c.cals[a],c.bases[b],m);if(r!==true)return dire(net,`<p>${r}</p>`);jeuFini();bien()}};j.essai={type:'reglage',de:c.de,cible:c.cible};return j};
const bilanQ=()=>{const q=Object.entries(TP.E.lu).filter(([k])=>k.startsWith('q-')).map(x=>x[1]),p=q.reduce((a,x)=>a+x.p,0),t=q.reduce((a,x)=>a+x.n,0);return`<div class="bilan"><div><b>${p} sur ${t}</b>questions justes du premier coup</div><div><b>${TP.E.ind.length}</b>indice${TP.E.ind.length>1?'s':''} ouvert${TP.E.ind.length>1?'s':''}</div></div>`};
const REFAIRE=['Refaire ce TP','zero'];
const PLANS={"30": ["Régler l’écran pour bien voir le signal", "Lire sa valeur crête et sa période", "Calculer la valeur efficace et la fréquence"]};

{
const U=17,sin=t=>U*Math.sin(100*Math.PI*t),cr=t=>(t+1e-9)%1e-3<.8e-3?12:0,Sin=(plus={})=>ecran({v:[{f:sin,c:5}],b:5e-3,alt:'Sinusoïde : 3,4 divisions de haut, une période sur 4 divisions',...plus}),Cr=(plus={})=>ecran({v:[{f:cr,c:5}],b:.2e-3,alt:'Créneau de 2,4 divisions de haut, haut pendant 4 divisions sur 5',...plus});
TPS[30]={direct:1,notion:'Oscilloscope : crête, période, valeur efficace, valeur moyenne',titre:'Lire un oscilloscope',bts:'',etapes:['Les réglages','La hauteur','La durée','Le calcul','Le créneau'],
carnet:E=>[...(E.lu['j-regle']?[['Calibre','5 V/div'],['Balayage','5 ms/div']]:[]),...(E.lu['j-hauteur']?[['Valeur crête','17,0 V'],['Crête à crête','34,0 V']]:[]),...(E.lu['j-duree']?[['Période','20 ms'],['Fréquence','50 Hz']]:[]),...(E.ok.calcul?[['Valeur efficace','12,0 V']]:[])],
S:{
debut:{p:0,h:'Le but',x:()=>D(Sin())+`<p>Un oscilloscope dessine une tension au cours du temps. Ici, seulement les gestes et les lectures demandés à l’examen.</p><p>En BTS ATI, les sujets de 2020, 2021 et 2023 demandaient de lire une période, un calibre ou une tension sur un écran comme celui-ci.</p>`,suite:['Commencer','regle'],bas:EXEMPLE},
regle:{p:1,h:'Réglez l’image',x:()=>`<p>La sonde est sur la sortie d’un transformateur 12 V~, à 50 Hz. L’image est illisible. Réglez les deux boutons pour voir le signal <b>en grand</b>, sans qu’il sorte de l’écran, avec <b>une à trois périodes</b>.</p>`,jeu:reglage({f:sin,cals:[1,2,5,10,20],bases:[1e-3,2e-3,5e-3,1e-2,2e-2],de:[0,4],cible:[2,2],juste:(c,b)=>U/c>4?'Le signal sort de l’écran. Il faut plus de volts par division.':U/c<2.5?'Il est trop petit : la lecture serait imprécise. Diminuez le nombre de volts par division.':b*10/.02<1?'On ne voit pas une période entière. Augmentez le temps par division.':b*10/.02>3?'Trop de périodes : elles sont serrées. Diminuez le temps par division.':true,ok:'<b>Bon réglage.</b> Le signal occupe presque toute la hauteur : c’est ainsi que la lecture est la plus précise.'}),va:'hauteur',ind:['Le calibre agit sur la hauteur, le balayage sur la largeur. Occupez-vous d’abord de la hauteur.']},
hauteur:{p:2,h:'La valeur crête',x:()=>`<p>La valeur crête, ou valeur maximale, se compte <b>depuis le zéro</b>, au milieu de l’écran. Posez le curseur rouge sur le sommet. Un petit trait vaut 0,2 division.</p>`,jeu:regler({min:0,max:4,pas:.2,de:1,cible:3.4,geste:'Hauteur du curseur',svg:v=>Sin({h:[v]}),aff:v=>n(v,1)+' divisions',juste:v=>Math.abs(v-3.4)<.05||(v<3.4?'Le curseur est sous le sommet.':'Le curseur est au-dessus du sommet.'),ok:'<b>3,4 divisions.</b> Il reste à les convertir en volts.'}),va:'volts'},
volts:{p:2,h:'Des divisions aux volts',jeu:quiz([
 {q:'Quelle est la valeur crête ?',s:()=>Sin({h:[3.4]}),b:1,r:[['3,4 V','C’est le nombre de divisions. Chacune vaut 5 V.'],['17 V','3,4 divisions × 5 V par division = 17 V.'],['34 V','C’est la hauteur totale, du bas jusqu’en haut.']]},
 {q:'Et la valeur crête à crête ?',s:()=>Sin({h:[3.4,-3.4]}),b:2,r:[['17 V','C’est la valeur crête, depuis le zéro.'],['6,8 V','Ce sont des divisions, pas des volts.'],['34 V','Du creux au sommet : 6,8 divisions × 5 V = 34 V.']]},
 {q:'On passe à 10 V/div. Que devient la valeur crête de la tension ?',b:0,r:[['Elle reste à 17 V','L’image est deux fois plus petite, la tension n’a pas changé.'],['Elle est divisée par deux','C’est l’image qui rapetisse, pas la tension.'],['Elle est doublée','Le calibre change l’échelle du dessin, pas la tension.']]}],'Hauteur en divisions × calibre = tension.'),va:'duree'},
duree:{p:3,h:'La période',x:()=>`<p>La période est la durée d’un motif complet. Le premier curseur est posé sur un passage par zéro <b>en montant</b>. Posez le second sur le suivant, en montant aussi.</p>`,jeu:regler({min:.4,max:9,pas:.2,de:1,cible:4,geste:'Position du second curseur',svg:v=>Sin({t:[0.05,v]}),aff:v=>n(v,1)+' divisions',juste:v=>Math.abs(v-4)<.05||(Math.abs(v-2)<.15?'Ici la courbe repasse par zéro, mais en descendant : c’est une demi-période.':Math.abs(v-8)<.15?'Vous avez compté deux périodes.':'Cherchez l’endroit où le motif recommence à l’identique.'),ok:'<b>4,0 divisions pour une période.</b>'}),va:'temps'},
temps:{p:3,h:'De la période à la fréquence',jeu:quiz([
 {q:'Combien vaut la période T ?',s:()=>Sin({t:[.05,4]}),b:2,r:[['4 ms','C’est le nombre de divisions. Chacune vaut 5 ms.'],['50 ms','C’est la largeur de tout l’écran.'],['20 ms','4,0 divisions × 5 ms par division = 20 ms.']]},
 {q:'Et la fréquence f ?',b:0,r:[['50 Hz','f = 1/T, avec T = 0,020 s. C’est la fréquence du réseau.'],['0,05 Hz','La période doit être en secondes : 20 ms = 0,020 s.'],['20 Hz','20, c’est la période en millisecondes. La fréquence est son inverse.']]},
 {q:'Pour mieux mesurer une période, on compte…',b:1,r:[['une demi-période, puis on double','L’erreur de lecture serait doublée aussi.'],['plusieurs périodes, puis on divise','L’erreur de lecture est partagée entre toutes les périodes.'],['une seule, au jugé','Avec un curseur ou sur plusieurs périodes, c’est bien plus précis.']]}],'Largeur en divisions × balayage = durée. Puis f = 1/T, avec T en secondes.'),va:'calcul'},
calcul:{p:4,h:'La valeur efficace',x:()=>`<p>Un multimètre en mode alternatif n’affiche pas la valeur crête, 17,0 V. Il affiche la valeur <b>efficace</b>. Combien, pour cette sinusoïde ?</p>`,calc:{nom:'U',bon:U/Math.SQRT2,dec:1,unite:'V',ok:'U ≈ 12,0 V, c’est juste.</b> C’est la valeur écrite sur le transformateur.',faux:[[U*Math.SQRT2,'La valeur efficace est plus petite que la valeur crête. Divisez 17,0 par racine de 2.'],[8.5,'Divisez par racine de 2, pas par 2.']]},va:'creneau',ind:['<p>Pour une sinusoïde, la valeur efficace est environ 0,7 fois la valeur crête.</p>','<p>La formule, pour une sinusoïde seulement :</p>'+F(i('U')+o('=')+fr(i('U','max'),'<msqrt><mn>2</mn></msqrt>')),'<p>Avec les nombres :</p>'+F(i('U')+o('=')+fr(nb('17,0'),'<msqrt><mn>2</mn></msqrt>'))]},
creneau:{p:5,h:'Un créneau de variateur',x:()=>`<p>La sonde est maintenant sur un moteur commandé par un variateur. Même écran, autre signal.</p>`,jeu:quiz([
 {q:'Quelle est la période ?',s:()=>Cr(),b:0,r:[['1,0 ms','5 divisions × 0,2 ms = 1,0 ms, soit 1 000 Hz.'],['0,8 ms','C’est la durée de l’état haut. La période va jusqu’au front montant suivant.'],['5 ms','5 divisions, oui, mais chacune vaut 200 µs, donc 0,2 ms.']]},
 {q:'Quel est le rapport cyclique α ?',s:()=>Cr(),b:2,r:[['0,20','C’est la part du temps passée à zéro.'],['4','On divise la durée haute par la période : le résultat est entre 0 et 1.'],['0,80','4 divisions à l’état haut sur 5 : α = 4/5 = 0,80.']]},
 {q:'Quelle est la valeur moyenne ?',s:()=>Cr(),b:1,r:[['12 V','Le signal vaut 12 V seulement 80 % du temps.'],['9,6 V','0,80 × 12 V = 9,6 V.'],['6 V','Ce serait vrai avec un rapport cyclique de 0,50.']]},
 {q:'Quel appareil donne cette valeur moyenne ?',b:0,r:[['Un multimètre en continu (DC, ⎓)','En continu, il affiche la moyenne.'],['Un multimètre en alternatif (AC, ~)','En AC, il retire la moyenne : il mesure seulement ce qui varie.'],['Un ohmmètre','Il mesure une résistance, et jamais sous tension.']]},
 {q:'Avant de mesurer, on veut placer la ligne du zéro. Quel couplage choisir ?',b:2,r:[['AC','Il retire la valeur moyenne, le zéro ne se voit pas.'],['DC','Il montre le signal complet, pas la ligne de zéro seule.'],['GND','L’entrée est mise à la masse : la trace plate montre le zéro. On repasse ensuite en DC.']]}],'Vous savez lire les deux signaux qui tombent le plus souvent.'),va:'fin'},
fin:{p:6,h:'Ce qu’il faut savoir faire',x:()=>D(Sin({h:[3.4],t:[.05,4]}))+bilanQ()+table(['On cherche','On fait'],[['Valeur crête','divisions depuis le zéro × V/div'],['Crête à crête','du creux au sommet × V/div'],['Période','divisions d’un motif × ms/div'],['Fréquence','1/T, T en secondes'],['Valeur efficace (sinusoïde)','valeur crête ÷ √2'],['Valeur moyenne (créneau 0 à E)','α × E']])+`<p><b>À retenir.</b> On compte les divisions, puis on multiplie par le calibre. L’écran donne la crête, le multimètre en alternatif donne l’efficace.</p>`,suite:REFAIRE}
}};
}

{
const neuf=()=>({ou:'debut',max:0,ind:[],faux:[],lu:{},ok:{}}); let E=null, T=null, num=0, horloge=0;
const cle=k=>'tp-interactif-'+({12:'c2',6:'n6',7:'n7'}[k]||k), lire=k=>{try{return JSON.parse(sessionStorage.getItem(cle(k)))}catch{return null}}, garder=()=>{if(SITE)return dit({garde:JSON.stringify(E)});try{sessionStorage.setItem(cle(num),JSON.stringify(E))}catch{}};
const tourner=(l,k)=>{const d=[...k+num].reduce((a,c)=>a+c.charCodeAt(0),0)%l.length;return[...l.slice(d),...l.slice(0,d)]};
TP.garder=()=>garder();
const net=z=>{const w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);while(w.nextNode()){const x=w.currentNode,t=x.data.replace(/ (?=°C|%|[:;?!»±]|(?:g|div|J|ms|mV|µs|mol|var|VA|kg|kJ|W|V|A|L|m|s|cm|bar|mm|mL|mA|Ω|Hz|kHz|hPa|kPa|MPa|min|h|K|N|dB|nm|µm|µF|µH|⎓|~)(?![\p{L}’]))/gu,'\u00a0').replace(/([«±]) /g,'$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f');if(t!==x.data)x.data=t}};
const mot=(t,bon)=>{$('mot').className='mot'+(bon?' bon':'');$('mot').innerHTML=t;net($('mot'))};
const carnet=()=>{const l=T.carnet(E);return l.length?`<details class="carnet"${T.S[E.ou].calc?' open':''}><summary>Mon carnet de mesures</summary><dl>${l.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>`:''};
function ouvrir(k,g=lire(k)){num=k;T=TPS[k];E=TP.E=g&&T.S[g.ou]&&g.ok?{...neuf(),...g}:neuf();dessine()}
function aller(k){if(k==='zero'){E=TP.E=neuf();k='debut'}E.ou=k;const s=T.S[k];E.max=Math.max(E.max,s.p);if(s.f&&s.f!==2&&!E.faux.includes(k))E.faux.push(k);garder();dessine();monter();if(k==='fin'&&SITE)dit({fini:1});$('h').focus({preventScroll:true})}
function dessine(){
  cancelAnimationFrame(horloge);const k=E.ou,s=T.S[k],d=k==='debut';
  $('haut').className='bord'+(d?'':' court');$('haut').hidden=!!SITE&&d;$('pas').hidden=false;$('fil').textContent=d?`TP gratuit · ${T.notion}`:T.titre;$('titre').textContent=d?T.titre:s.p>5?(T.direct?'TP terminé':'Enquête terminée'):`${T.etapes[s.p-1]} · ${s.p} sur 5`;
  $('pas').innerHTML=[1,2,3,4,5].map(x=>`<i class="${x<=s.p?'fait':''}"></i>`).join('');$('pas').setAttribute('aria-label',`Étape ${Math.min(s.p,5)} sur 5`);
  let h=(s.f?'<span class="piste">Fausse piste</span>':'')+`<h2 id="h" tabindex="-1">${s.h}</h2>`+(s.x?s.x():'')+(d&&PLANS[num]?`<div class="plan"><h3>Ce que vous allez faire</h3><ol>${PLANS[num].map(x=>`<li>${x}</li>`).join('')}</ol></div>`:'');
  const M='<div class="mot" id="mot" role="status"></div>';
  if(s.sim)h+=D(s.sim.svg())+D('<svg id="courbe" viewBox="0 0 360 190" role="img" aria-label="Courbe de la température en fonction du temps"></svg>')+M+`<button class="plein" id="go">${s.sim.go}</button>`;
  if(s.lire)h+=D(loupe(s.lire.t))+`<div class="pasapas"><button data-d="-10" aria-label="Moins 1 degré">−1</button><button data-d="-1" aria-label="Moins un dixième">−0,1</button><output id="val"></output><button data-d="1" aria-label="Plus un dixième">+0,1</button><button data-d="10" aria-label="Plus 1 degré">+1</button></div>${M}<button class="plein" id="go">Vérifier ma lecture</button>`;
  if(s.pts)h+=D(`<div id="appareil"></div>`)+`<div class="ecran"><span id="aff"></span><small id="pos"></small></div><label for="cur">${s.pts.geste}</label><input class="curseur" type="range" id="cur" min="0" max="${s.pts.X.length-1}" step="1" value="0">`+D('<svg id="courbe" viewBox="0 0 360 210" role="img" aria-label="Graphique des points relevés"></svg>')+M+`<button class="plein" id="go">Relever ce point</button>`;
  if(s.calc)h+=`<div class="saisie"><label for="rep"><b>${s.calc.nom||'c'} =</b></label><input id="rep" inputmode="decimal" autocomplete="off"><span>${s.calc.unite}</span></div>${M}<button class="plein" id="go">Vérifier</button>`;
  if(s.jeu)h+=`<div id="jeu"></div>`;
  if(s.choix)h+=`<div class="choix">${tourner(s.choix,k).map(([t,v],j)=>`<button data-va="${v}"><b>${'ABCD'[j]}</b><span>${t}</span></button>`).join('')}</div>`;
  if(s.suite)h+=`<button class="${k==='fin'?'lien':'plein'}" data-va="${s.suite[1]}">${s.suite[0]}</button>`;
  if(k==='fin')h+='<a class="plein" href="https://cours.seitzformation.fr/acheter">Voir l’accès avec les 76 TP</a>';h+=(s.bas||'')+(s.ind?`<div class="indices" id="ind"></div>`:'')+(k==='fin'||s.f?'':carnet())+`<p style="margin-top:18px;display:flex;gap:4px 24px;flex-wrap:wrap">${d||k==='fin'?'':'<button class="lien" data-va="zero">Recommencer depuis le début</button>'}</p>`;
  $('vue').innerHTML=h;if(s.ind)indices(s,k);net($('vue'));
  if(s.sim)simuler(s);if(s.lire)lecture(s,k);if(s.pts)points(s,k);if(s.calc)calcul(s,k);if(s.jeu)s.jeu($('jeu'),()=>aller(s.va),net);
}
function indices(s,k){const vus=s.ind.filter((_,j)=>E.ind.includes(k+j)).length;
  $('ind').innerHTML=s.ind.slice(0,vus).map(t=>`<div class="indice">${t}</div>`).join('')+(vus<s.ind.length?`<button class="lien" id="plus">${vus?'Encore un indice':'Un indice ?'}</button>`:'');
  net($('ind'));if($('plus'))$('plus').onclick=()=>{E.ind.push(k+vus);garder();indices(s,k)}}
function simuler(s){
  const c=s.sim,bas=c.f(6)<c.f(0),y0=c.y0||18,y1=c.y1||38,x=t=>42+t*15,y=v=>160-(v-y0)*148/(y1-y0),q=bas?'minimum':'maximum';let t0=0,dt=0,en=false;
  const ticks=[];for(let v=Math.ceil(y0/5)*5;v<=y1;v+=5)ticks.push(v);
  const trace=()=>{let p='';for(let t=0;t<=dt;t+=.2)p+=`${p?'L':'M'}${x(t).toFixed(1)} ${y(c.f(t)).toFixed(1)}`;
    $('courbe').innerHTML=`<path d="M42 12V160H348" fill="none" stroke="#1c2230" stroke-width="2"/>${ticks.map(v=>`<path d="M42 ${y(v)}H348" stroke="#c6d2e2"/><text x="36" y="${y(v)+5}" text-anchor="end" font-size="13" fill="#1c2230">${v}</text>`).join('')}<text x="50" y="20" font-size="13" fill="#1c2230">θ (°C)</text><text x="348" y="180" text-anchor="end" font-size="13" fill="#1c2230">temps</text><path d="${p}" fill="none" stroke="#a8321f" stroke-width="3.5" stroke-linecap="round"/>`;
    const hh=30+(c.f(dt)-y0)*70/(y1-y0);$('fil-th').setAttribute('height',hh);$('fil-th').setAttribute('y',154-hh)};
  const tour=a=>{if(!t0)t0=a;dt=Math.min((a-t0)/1000,20);trace();if(dt<20)horloge=requestAnimationFrame(tour);else{en=false;$('go').textContent='Recommencer l’essai';mot(`<p>Le ${q} est passé. Recommencez, et appuyez quand la courbe devient plate.</p>`)}};
  trace();
  $('go').onclick=()=>{
    if(!en){en=true;t0=dt=0;mot('');$('go').textContent='Relever le '+q;c.debut?.();horloge=requestAnimationFrame(tour);return}
    if(dt<5.4)return mot(`<p>Trop tôt : la température ${bas?'descend':'monte'} encore.</p>`);
    if(dt>12.5)return mot(`<p>Trop tard : elle ${bas?'remonte':'redescend'}. Laissez finir l’essai, puis recommencez.</p>`);
    cancelAnimationFrame(horloge);aller(s.va)}
}
function lecture(s,k){let v=E.lu[k]??s.lire.de*10;const bon=Math.round(s.lire.t*10),fini=()=>{mot(`<p><b>${n(s.lire.t,1)} °C, c’est ça.</b> ${s.lire.ok}</p>`,1);document.querySelectorAll('[data-d]').forEach(b=>b.disabled=true);$('go').textContent='Continuer'};
  const voir=()=>$('val').textContent=n(v/10,1)+' °C';voir();if(E.ok[k])fini();
  document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{v+=+b.dataset.d;E.lu[k]=v;mot('');voir();garder()});
  $('go').onclick=()=>{if(E.ok[k])return aller(s.va);if(v===bon){E.ok[k]=1;garder();return fini()}const q=Math.abs(v-bon);mot(q===10?'<p>Les dixièmes sont bons. Regardez de nouveau le nombre entier, juste sous le niveau.</p>':q===1?'<p>Presque. Comptez les petits traits un par un depuis le nombre entier.</p>':'<p>Pas encore. Trouvez le nombre entier juste sous le niveau, puis comptez les petits traits au-dessus.</p>')}}
function points(s,k){const c=s.pts,pris=E.lu[k]||(E.lu[k]=[]);let j=0;
  const voir=()=>{$('appareil').innerHTML=c.svg(c.X[j]);$('aff').textContent=c.aff(c.Y[j]);$('pos').textContent=c.pos(c.X[j]);net($('pos'));$('cur').setAttribute('aria-valuetext',c.pos(c.X[j]))},
  tracer=()=>{const g={...c.g};if(E.ok[k])g.traits=[...(g.traits||[]),[...droite(c.X,c.Y),'#a8321f']];$('courbe').innerHTML=graphe(g,pris.map(q=>[c.X[q],c.Y[q]]))},
  fini=()=>{$('cur').disabled=true;mot(`<p>${c.ok}</p>`,1);$('go').textContent='Continuer'};
  voir();tracer();if(E.ok[k])fini();
  $('cur').oninput=()=>{j=+$('cur').value;voir();if(pris.length<4)$('go').textContent='Relever ce point'};
  $('go').onclick=()=>{if(E.ok[k])return aller(s.va);
    if(pris.length>=4&&(pris.includes(j)||pris.length===c.X.length)){E.ok[k]=1;garder();tracer();return fini()}
    if(pris.includes(j))return mot('<p>Ce point est déjà relevé. Déplacez le curseur.</p>');
    pris.push(j);garder();tracer();mot(pris.length<4?`<p>${pris.length} point${pris.length>1?'s':''}. Il en faut au moins 4, bien répartis.</p>`:'<p>Vous pouvez tracer la droite, ou déplacer le curseur pour relever d’autres points.</p>',1);if(pris.length>=4)$('go').textContent='Tracer la droite'};
  $('cur').addEventListener('input',()=>{if(pris.length>=4&&!E.ok[k])$('go').textContent=pris.includes(j)?'Tracer la droite':'Relever ce point'});
}
function calcul(s,k){let essais=0;const c=s.calc,z=$('rep'),pres=(a,b)=>Math.abs(a-b)<=(c.tol||.01)*Math.abs(b),fini=()=>{z.value=n(c.bon,c.dec||0);z.readOnly=true;mot(`<p><b>${c.ok}</p>`,1);$('go').textContent='Continuer'};
  if(E.ok[k])fini();else z.value=E.lu[k]||'';z.oninput=()=>{E.lu[k]=z.value;garder()};z.onkeydown=e=>{if(e.key==='Enter')$('go').click()};
  $('go').onclick=()=>{if(E.ok[k])return aller(s.va);const v=parseFloat(z.value.replace(/[\s\u00a0\u202f]/g,'').replace(',','.'));
    if(!(v>0))return mot('<p>Écrivez un nombre, par exemple 385.</p>');if(pres(v,c.bon)){E.ok[k]=1;garder();return fini()}
    essais++;const f=c.faux.find(([b])=>pres(v,b));mot(`<p>${f?f[1]:essais>1?'Pas encore. Ouvrez l’indice suivant, il donne une étape de plus.':'Pas encore. Vérifiez les unités et refaites le calcul.'}</p>`)}}
$('vue').addEventListener('click',e=>{const b=e.target.closest('[data-va]');if(!b)return;aller(b.dataset.va)});
ouvrir('30');
}

})();

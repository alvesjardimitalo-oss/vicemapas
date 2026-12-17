// Aba Meu jogo: painel ao vivo com o que o save diz, o que fazer agora e os avisos. Sem save ligado, usa o que você marcou à mão.
const AV_MAX=60,AV_N={m:['circle-check','Missão concluída'],a:['trophy','Conquista desbloqueada'],x:['hourglass','Última chance'],p:['clock','Some depois'],n:['flag','Próxima missão'],c:['gem','Colecionáveis'],f:['banknote','Feito no mapa'],s:['star','História paralela'],j:['map-pin','Marcado no jogo']};
const avL=()=>ST.av||(ST.av=[]),avNovos=()=>avL().filter(a=>!a.l).length;
const DESTINO={m:i=>openM(i),s:i=>openS(i),a:i=>{irPara('a');setTimeout(()=>$list.querySelector(`[data-ai="${i}"]`)?.scrollIntoView({block:'center'}),60);},z:k=>abrePz(k),c:()=>irPara('c','Collectibles'),i:id=>openItem(id)};
const vai=g=>{if(!g)return;const k=g.indexOf(':'),q=g.slice(k+1);DESTINO[g.slice(0,k)]?.(/^\d+$/.test(q)?+q:q);};

// ---------- avisos ----------
const avPilha=document.createElement('div');avPilha.id='avisos';avPilha.setAttribute('role','status');document.body.append(avPilha);
const avSino=document.createElement('button');avSino.id='sino';document.querySelector('#top .acoes').prepend(avSino);avSino.onclick=()=>irPara('n');
function avPinta(){const n=avNovos();avSino.innerHTML=`${ic('bell')}<span class="rot">Avisos</span>${n?`<b>${n}</b>`:''}`;avSino.setAttribute('aria-label',n?`Avisos, ${n} sem ler`:'Avisos');document.body.classList.toggle('temaviso',n>0);}
function avisa(lista){if(!lista.length)return;const t=Date.now();lista.forEach(([tp,x,g])=>avL().unshift({t,tp,x,g}));ST.av=avL().slice(0,AV_MAX);persist();avPinta();
  const q=CEL.matches?2:4;lista.slice(0,q).forEach(([tp,x,g],i)=>setTimeout(()=>avMostra(tp,x,g),i*450));if(lista.length>q)setTimeout(()=>svAviso(`Mais ${lista.length-q} em Avisos`),q*450);
  if(ST.avsom)avToca();avWindows(lista);if(body.classList.contains('lista')&&(tab==='j'||tab==='n'))render();}
function avMostra(tp,x,g){const b=document.createElement('button');b.className='avi t-'+tp;b.innerHTML=`<span class="avc">${ic(AV_N[tp][0])}</span><span><small>${AV_N[tp][1]}</small><b>${escK(x)}</b></span>`;
  const sai=()=>{b.classList.remove('on');setTimeout(()=>b.remove(),300);};b.onclick=()=>{sai();vai(g);};avPilha.append(b);requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('on')));setTimeout(sai,9000);}
// recados curtos usam a mesma pilha, para nunca cobrir o painel
svAviso=t=>{const e=document.createElement('div');e.className='avi recado';e.textContent=t;avPilha.append(e);requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')));setTimeout(()=>{e.classList.remove('on');setTimeout(()=>e.remove(),300);},6000);};
let avAudio=null;
function avToca(){try{avAudio=avAudio||new AudioContext();const a=avAudio,t=a.currentTime;[[659,0],[988,.13]].forEach(([f,d])=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.16,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.5);o.connect(g).connect(a.destination);o.start(t+d);o.stop(t+d+.55);});}catch(e){}}
const avPode=()=>'Notification'in window&&Notification.permission==='granted'&&!!ST.avwin;
function avWindows(l){if(!avPode()||document.hasFocus())return;try{const[tp,x,g]=l[0],n=new Notification(AV_N[tp][1]+': '+x,{body:l.slice(1,4).map(([p,y])=>AV_N[p][1]+': '+y).join('\n'),tag:'vicemapas',icon:ICONES&&Object.values(ICONES)[0]});n.onclick=()=>{window.focus();vai(g);n.close();};}catch(e){ST.avwin=false;persist();}}
// prazos: avisa uma vez quando abre e uma vez na última chance
function avPrazos(quieto){const n=nextIdx(),ja=ST.avpz||{},o=[];pzAbertos(n).forEach(x=>{const e=pzEm(x,n);if(ja[x.k]===e||ja[x.k]==='corre')return;ja[x.k]=e;o.push([e==='corre'?'x':'p',txPT(x.t),'z:'+x.k]);});ST.avpz=ja;persist();return quieto?[]:o.sort((a,b)=>(b[0]==='x')-(a[0]==='x'));}
// chamado pelo lesave.js quando o jogo salva e algo mudou
function avisaSave(novos,antes){const de=g=>novos.filter(x=>x[0]===g).map(x=>x[1]),o=[],nx=nextIdx(),f=de('f');
  de('m').forEach(i=>o.push(['m',tituloM(+i),'m:'+i]));de('a').forEach(i=>o.push(['a',A[i][0],'a:'+i]));de('s').forEach(i=>o.push(['s',S[i].n,'s:'+i]));
  if(f.length){const q=LOC.find(y=>y.id===f[0]);o.push(['f',f.length===1&&q?nomeItem(q):`${f.length} pontos marcados`,f.length===1?'i:'+f[0]:'']);}
  const dif=Object.entries(ST.svCol||{}).filter(([k,c])=>antes.col&&antes.col[k]&&c[0]>antes.col[k][0]);
  dif.slice(0,3).forEach(([k,c])=>o.push(['c',`${KPT[k]||k.replace(/ card$/,'')}: ${c[0]} de ${c[1]}`,'c:']));
  if(nx!==antes.nx&&nx>=0)o.push(['n',tituloM(nx),'m:'+nx]);avisa([...o,...avPrazos()]);}
{const tg=window.toggleM;window.toggleM=i=>{const n=nextIdx();tg(i);if(nextIdx()>n)avisa(avPrazos());};}
async function avLiga(){if(!('Notification'in window)){svAviso('Este navegador não tem notificações');return;}
  if(ST.avwin&&Notification.permission==='granted')ST.avwin=false;else{const p=await Notification.requestPermission();ST.avwin=p==='granted';if(!ST.avwin)svAviso('O navegador bloqueou. Libere as notificações nas permissões do site');}persist();render();}

// ---------- tela de avisos ----------
const avQuando=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'agora':m<60?`há ${m} min`:m<1440?`há ${Math.round(m/60)} h`:svHora(t);};
const avLinha=a=>`<button class="avl t-${a.tp} ${a.l?'':'nova'}" data-jv="${escK(a.g||'')}"><span class="avc">${ic(AV_N[a.tp]?.[0]||'bell')}</span><span><small>${AV_N[a.tp]?.[1]||''}</small><b>${escK(a.x)}</b></span><time>${avQuando(a.t)}</time></button>`;
function avisosHTML(){const l=avL(),h=`<div class="jgop"><label><input type="checkbox" data-jo="som" ${ST.avsom?'checked':''}> Tocar um som</label>${'Notification'in window?`<label><input type="checkbox" data-jo="win" ${avPode()?'checked':''}> Notificação do sistema</label>`:''}${l.length?'<button data-jg="limpaav">Limpar avisos</button>':''}</div>${l.length?l.map(avLinha).join(''):'<div class="note">Nenhum aviso ainda. Quando o jogo salvar, aparece aqui o que você concluiu, a próxima missão e o que está para sumir.</div>'}`;
  if(avNovos())setTimeout(()=>{if(tab!=='n')return;l.forEach(a=>a.l=1);persist();avPinta();},1200);return h;}

// ---------- painel ----------
const jgBarra=(n,v,t,go)=>`<button class="jgb" data-jv="${go}"><span>${n}</span><b>${v} de ${t}</b><i><u style="width:${t?100*v/t:0}%"></u></i></button>`;
function painelJogo(){const n=nextIdx(),r=SV.ult,lig=!!SV.raiz&&!!r,md=Object.keys(ST.m).length,ad=Object.keys(ST.a).length,sd=Object.keys(ST.s).length,eu=r&&r.eu;
  const m=n>=0&&M[n],p=m?posM(m)||P[HUB[m.c]]:null,bg=m&&(fotoM(n)||heroFor(p)),tot=r?Math.floor(r.total):null;
  let h=`<div class="jg"><section class="jgt ${lig?'on':''}"><div><span class="jgs">${lig?(SV.solto?'Lido de um arquivo':'Ligado ao jogo'):'Sem ligação com o jogo'}</span><h3>${lig?`${svNome(SV.alvo.slot)}, ${svHora(SV.alvo.t)}`:'Ligue o seu save e o guia se marca sozinho'}</h3></div><button class="jgp" data-jg="save">${lig?'Ver o save':SV.guardada?'Religar meu save':'Ligar meu save'}</button>${tot!==null?`<div class="jgn"><b>${tot}%</b><span>do jogo completo</span></div>`:''}</section>`;
  h+=m?`<section class="jgm" style="${bg?`background-image:linear-gradient(90deg,#1d1a2cf2 25%,#1d1a2c66),${bg.replace(/"/g,"'")}`:''}"><small>Próxima missão, ${n+1} de ${M.length}</small><h2>${escK(tituloM(n))}</h2><p>${esc(m.r)}</p><div class="jga"><button class="jgp" data-jv="m:${n}">Passo a passo</button><button data-jg="marcam">${mjAcha(p.map(v=>+(+v).toFixed(3)))>=0?'Na lista do jogo':'Marcar no jogo'}</button></div></section>`
    :'<section class="jgm"><small>História</small><h2>Concluída</h2><p>Agora falta o 100%.</p></section>';
  h+=`<section><h4>Seu progresso</h4>${jgBarra('Missões',md,M.length,'m:'+Math.max(0,n))}${jgBarra('Histórias paralelas',sd,S.length,'s:0')}${jgBarra('Conquistas',ad,A.length,'a:0')}</section>`;
  const pz=n>=0?pzAbertos(n):[],cor=pz.filter(x=>pzEm(x,n)==='corre'),ou=pz.filter(x=>pzEm(x,n)!=='corre');
  h+=`<section><h4>Faça antes que suma</h4>${pz.length?[...cor,...ou].slice(0,4).map(x=>`<button class="jgl ${pzEm(x,n)}" data-jv="z:${x.k}">${ic('hourglass')}<span><b>${esc(x.t)}</b><small>${esc(x.q)}</small></span></button>`).join('')+(pz.length>4?`<button class="jgv" data-jv="z:">Ver os ${pz.length}</button>`:''):'<p class="jgz">Nada com prazo agora.</p>'}</section>`;
  const base=eu||p,per=base&&LOC.length?LOC.filter(o=>[...GRANA,'weapon'].includes(o.kind)&&!ST.f[o.id]&&visivel(o)&&!MISS.test(o.description||'')).map(o=>({o,d:Math.hypot(o.x-base[0],o.y-base[1])*32})).sort((a,b)=>a.d-b.d).slice(0,5):[];
  h+=`<section><h4>${eu?'Perto de onde você salvou':'Perto da próxima missão'}</h4>${per.length?per.map(({o,d})=>`<button class="jgl" data-jv="i:${escK(o.id)}">${badge(o,'sm')}<span><b>${escK(nomeItem(o))}</b><small>${d<1000?Math.round(d/10)*10+' m':(d/1000).toFixed(1).replace('.',',')+' km'}</small></span></button>`).join(''):'<p class="jgz">Nada pendente por perto.</p>'}${eu?'<button class="jgv" data-jg="eu">Ver onde estou no mapa</button>':''}</section>`;
  const l=mjL();h+=`<section><h4>Mapa do jogo</h4>${l.length?l.slice(0,4).map(o=>`<p class="jgi">${ic('map-pin')}${escK(o.n)}</p>`).join('')+(l.length>4?`<p class="jgz">E mais ${l.length-4}.</p>`:''):'<p class="jgz">Escolha missões, itens ou qualquer lugar do mapa e mande para o GTA.</p>'}<button class="jgv" data-jg="marcar">${l.length?`Enviar ${l.length===1?'o ponto':'os '+l.length+' pontos'} para o jogo`:'Como marcar no jogo'}</button></section>`;
  const a=avL();h+=`<section class="jgw"><h4>Últimos avisos</h4>${a.length?a.slice(0,4).map(avLinha).join('')+'<button class="jgv" data-jg="avisos">Ver todos</button>':'<p class="jgz">Os avisos aparecem quando o jogo salva.</p>'}</section>`;
  return h+`<div class="jgr"><button data-jg="exp">Salvar backup</button><button data-jg="imp">Restaurar backup</button></div></div>`;}
$list.addEventListener('click',e=>{const t=e.target.closest('[data-jv],[data-jg]');if(!t)return;if(t.dataset.jv!==undefined)return vai(t.dataset.jv);
  ({save:()=>svBt.click(),marcar:()=>mjBt.click(),avisos:()=>irPara('n'),exp:()=>document.getElementById('exp').click(),imp:()=>document.getElementById('imp').click(),
    eu:()=>{fechaTudo();map.flyTo(ll(...SV.ult.eu),5);},marcam:()=>{const n=nextIdx(),m=M[n],p=posM(m)||P[HUB[m.c]];mjTroca(+(+p[0]).toFixed(3),+(+p[1]).toFixed(3),tituloM(n));render();},
    limpaav:()=>{ST.av=[];persist();avPinta();render();}})[t.dataset.jg]?.();});
$list.addEventListener('change',e=>{const o=e.target.dataset.jo;if(o==='som'){ST.avsom=e.target.checked;persist();if(ST.avsom)avToca();}else if(o==='win')avLiga();});
if(!ST.avpz)avPrazos(true);
avPinta();

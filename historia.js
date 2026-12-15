// O mapa acompanha a história: mostra o que já abriu, avisa o que some e guarda o resto para depois.
// abre(o) = número da missão que libera o item (aparece depois que ela é concluída)
const NMISS=n=>mI(n),FIMCAP=c=>c<=1?0:c===5?NMISS('Operation Savage Glory'):M.findIndex(m=>m.c===c)-1;
const COMPRA={'fence-005':'Lab Fees','fence-006':'Clean Up After Donnie','fence-008':'Slam Dunk','fence-009':'Car Service','fence-012':'Here, Kitty Kitty','fence-013':'Boobie Time'};
function abre(o){if(o._ab!==undefined)return o._ab;const d=o.description||'',k=o.kind,f=FIX[o.id];let a;
  if(f&&(f.a||f.d))a=f.d?NMISS(f.d)-1:NMISS(f.a);
  else if(COMPRA[o.id])a=NMISS(COMPRA[o.id]);
  else if(k==='scoop'||(k==='vehicle'&&/container/i.test(d)))a=NMISS('Meet the Heders');
  else if(k==='vehicle'&&/key cloner/i.test(d))a=NMISS("Clonin' Keys, Makin' GS");
  else if(k==='bank')a=NMISS(GRANDE(o)?'VCIA Takedown':'Credit Check');
  else if(k==='payday')a=NMISS('Credit Check');
  else if(k==='package'&&/\bRaul\b/i.test(o.name+' '+d))a=FIMCAP(3);
  else if(k==='treasure'||k==='doubloon')a=NMISS('Island Dreams');
  else if(k==='kittylab')a=NMISS('Here, Kitty Kitty');
  else a=FIMCAP(quandoLibera(o).c);
  return o._ab=a;}
const depoisDe=i=>{const n=nextIdx();return n<0||n>i;};
const venceu=o=>{const f=FIX[o.id],n=nextIdx();return !!f&&n>=0&&(f.d?n>NMISS(f.d):!!f.ate&&n>NMISS(f.ate));};
const naHistoria=()=>!ST.tudo;
const visivel=o=>!naHistoria()||!!ST.f[o.id]||(depoisDe(abre(o))&&!venceu(o));
// histórias paralelas: abrem na missão citada ou no começo do capítulo
const SABRE={'Shirley':'Pipework','Dunk — dicas de roubo':'Welcome to Vice City','Shayna':'Party Hard'},SFIM={'Shirley':'Recalibration','Shayna':'VCIA Takedown'};
function abreS(s){if(SABRE[s.n])return NMISS(SABRE[s.n]);const m=s.cap.match(/\(([^)]+)\)/);if(m){const i=M.findIndex(x=>x.n.startsWith(m[1]));if(i>=0)return i;}const c=s.cap.match(/Cap\. (\d)/);return c?FIMCAP(+c[1]):0;}
const visivelS=(s,i)=>!naHistoria()||(!ST.s[i]&&depoisDe(abreS(s))&&!(SFIM[s.n]&&depoisDe(NMISS(SFIM[s.n]))));
// missão aberta: a próxima da lista e as que uma missão já feita liberou pelo nome
function visivelM(i){if(!naHistoria()||(sel&&sel.t==='m'&&sel.i===i))return true;if(ST.m[i])return false;const n=nextIdx();
  return i===n||(M[i].c===M[n].c&&M.some((m,j)=>ST.m[j]&&m.lib&&m.lib.includes(M[i].n)));}

// ---------- prazos contados a partir de uma missão qualquer ----------
function pzEm(x,n){const a=mI(x.passou||x.de)+(x.passou?1:0),b=mI(x.fim||x.ate);return n<a?'cedo':n>b?'passou':n===b?'corre':'agora';}
const TODOSPZ=Object.values(PRAZOS).flat(),soNela=x=>x.de===x.ate&&!x.passou&&!x.fim;
const pzAbertos=n=>n<0?[]:TODOSPZ.filter(x=>!pzFeito(x)&&['agora','corre'].includes(pzEm(x,n))).sort((a,b)=>mI(a.fim||a.ate)-mI(b.fim||b.ate));

// ---------- o que aparece sozinho no mapa ----------
const someLayer=new Mapa.Grupo(),PERTO1=31.25; // 1 km
const AUTO={loot:['caixa amarela','caixas amarelas'],safe:['cofre','cofres'],weapon:['arma','armas']};
let AGORA=[];
const tiraAgora=()=>{Mapa.tiraCategoria('_agora');Mapa.tiraCategoria('_agora2');someLayer.clearLayers();};
function agora(){tiraAgora();AGORA=[];if(!LOC.length||!naHistoria()||CATON)return;const n=nextIdx();if(n<0)return;
  const p=posM(M[n])||P[HUB[M[n].c]],ids=new Set(),pz=pzAbertos(n);
  pz.forEach(x=>(x.i||[]).forEach(id=>{const o=LOC.find(y=>y.id===id);if(!o||ids.has(id)||ST.f[id])return;ids.add(id);poeSome(o,pzEm(x,n)==='corre',x.q);}));
  LOC.forEach(o=>{if(!FIX[o.id]||ids.has(o.id)||ST.f[o.id]||!fixOpen(FIX[o.id],n))return;ids.add(o.id);poeSome(o,!!FIX[o.id].d,fixWhen(FIX[o.id]));});
  AGORA=LOC.filter(o=>AUTO[o.kind]&&!ids.has(o.id)&&!ST.f[o.id]&&visivel(o)&&!MISS.test(o.description||'')&&Math.hypot(o.x-p[0],o.y-p[1])<=PERTO1);
  // de longe só o que está a 400 m; aproximando, o resto até 1 km
  const poe=(k,its,min)=>{if(its.length)Mapa.categoria(k,its.map(o=>({id:o.id,p:ll(o.x,o.y),n:nomeItem(o),ic:icoDe(o)})),abreItem,min);},ver=AGORA.filter(o=>!layers[o.kind]),junto=o=>Math.hypot(o.x-p[0],o.y-p[1])<=12.5;
  poe('_agora',ver.filter(junto),2.9);poe('_agora2',ver.filter(o=>!junto(o)),4.3);}
function poeSome(o,corre,q){L.marker(ll(o.x,o.y),{icon:L.divIcon({className:'',iconSize:[34,34],iconAnchor:[17,17],html:`<div class="smi ${corre?'corre':''}">${badge(o)}<span class="amp">${ic('hourglass')}</span></div>`}),zIndexOffset:4,title:`${nomeItem(o)}. ${corre?'Última chance':'Some depois'}: ${txPT(q)}`}).addTo(someLayer).on('click',()=>openItem(o.id,false));}
function atualizaMapa(){drawMissions();Object.keys(layers).forEach(k=>setKind(k,true));agora();}
function trocaModo(){ST.tudo=!ST.tudo;persist();atualizaMapa();render();comandos();}
// resumo no cartaz da próxima missão
function cartazAgora(n){if(!LOC.length||!naHistoria())return '';const c={};AGORA.forEach(o=>c[o.kind]=(c[o.kind]||0)+1);const t=Object.keys(AUTO).filter(k=>c[k]).map(k=>`${c[k]} ${AUTO[k][c[k]>1?1:0]}`);
  const pz=pzAbertos(n),u=[...pz.filter(x=>pzEm(x,n)==='corre'),...pz.filter(x=>pzEm(x,n)!=='corre')];
  return `<div class="ag">${t.length?`<p class="px">Até 1 km daqui: ${t.join(', ')}.</p>`:''}${u.length?`<div class="agt">${ic('hourglass')}Some depois</div>${u.slice(0,3).map(x=>`<button class="pzl" data-pz="${x.k}"><span>${esc(x.t)}</span><small>${esc(x.q)}</small></button>`).join('')}${u.length>3?`<button class="pzl" data-pz=""><span>Ver os ${u.length}</span></button>`:''}`:''}</div>`;}
function abrePz(k){const x=TODOSPZ.find(y=>y.k===k),o=x&&(x.i||[]).find(id=>LOC.some(y=>y.id===id));if(o)openItem(o);else{irPara('r');setTimeout(()=>{const e=$list.querySelector(k?`[data-pk="${k}"]`:'.pz.corre:not(.done),.pz.agora:not(.done)');if(e)e.scrollIntoView({block:'center'});},60);}}

// ---------- o que a missão libera ----------
const NPL={scoop:'contêineres SCOOP',bank:'bancos',payday:'agiotas',treasure:'tesouros no mar',doubloon:'dobrões',kittylab:'laboratórios Kitty Litter',vehicle:'veículos',clothing:'roupas',magazine:'revistas',weapon:'armas',gang:'bases de gangue',safe:'cofres',event:'eventos',loot:'caixas amarelas',package:'pacotes',card:'cartas'};
function liberaHTML(i){const m=M[i],g={};if(i>0)LOC.forEach(o=>{if(abre(o)!==i||(FIX[o.id]&&FIX[o.id].d))return;(g[o.kind]=g[o.kind]||[]).push(o);});
  const ss=S.map((s,j)=>[s,j]).filter(([s])=>i>0&&abreS(s)===i),ks=Object.keys(g),ja=depoisDe(i);if(!m.lib&&!ss.length&&!ks.length)return '';
  let h=`<div class="lib"><div class="libt">${ic(ja?'lock-open':'lock')}${ja?'Você liberou':'Ao concluir, libera'}</div>${m.lib?`<p>${esc(m.lib)}</p>`:''}`;
  ks.forEach(k=>{const a=g[k],n=NPL[k]||(KPT[k]||k).toLowerCase(),t=a.length===1?nomeItem(a[0]):`${a.length} ${n}`;h+=`<button class="libi" data-lk="${k}" data-li="${i}" ${ja?'':'disabled'}>${badge(a[0],'sm')}<span>${escK(t)}</span><small>${ja?'Ver no mapa':'Entra no mapa depois'}</small></button>`;});
  ss.forEach(([s,j])=>h+=`<button class="libi" data-ls="${j}"><span class="badge sm st">${ic('star')}</span><span>${esc(s.n)}</span><small>${esc(s.quem)}</small></button>`);
  return h+'</div>';}
function verLiberado(k,i){const a=LOC.filter(o=>o.kind===k&&abre(o)===i);if(a.length===1){openItem(a[0].id);return;}setKind(k,true);map.flyToBounds(L.latLngBounds(a.map(o=>ll(o.x,o.y))).pad(.1));}
// avisos da própria missão e os que fecham nela
const avisoMissao=i=>{const l=TODOSPZ.filter(x=>soNela(x)&&mI(x.de)===i&&!pzFeito(x));return l.length?`<div class="nela"><div class="agt">${ic('hourglass')}Só dá para pegar nesta missão</div>${l.map(prazoHTML).join('')}</div>`:'';};
const prazosAntes=i=>pzAbertos(i).filter(x=>!soNela(x));
const temPz=id=>TODOSPZ.some(x=>(x.i||[]).includes(id));

// ---------- caixa amarela ----------
// contado em 269 das 982 caixas do mapa, onde algum jogador disse o que achou
const CAIXA=[['Carta colecionável',138,'Às vezes uma que ainda falta'],['Dinheiro',72,'Quase sempre de US$ 30 a 549. O maior contado foi US$ 1.338'],['Droga',20,'Um pacote de cocaína vendido por US$ 2.400 (1 fonte)'],['Cigarro ou vape',10],['Roupa ou óculos',9],['Carteira',9],['Joia',9,'Venda a quem compra joia'],['Adrenalina ou kit médico',7],['Granada, molotov ou explosivo',4,'Raro']];
const caixaHTML=()=>`<div class="cx"><div class="libt">O que pode vir</div>${CAIXA.map(([n,q,t])=>`<div class="cxi"><span>${n}</span><i><b style="width:${Math.max(3,q/138*100)}%"></b></i>${t?`<small>${t}</small>`:''}</div>`).join('')}<p>O conteúdo é sorteado. A barra compara o que jogadores contaram em 269 caixas.</p></div>`;

// ---------- rota de dinheiro ----------
const RG={t:30,ini:'missao',assalto:false};let ROTA=null;
const PARA={loot:.8,package:1.5,safe:3,watch:2.5,towatm:4,smash:5,store:3,payday:6,bank:10},minutos=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*32*1.35/1000;
function inicioRota(){const n=nextIdx(),c=n<0?5:M[n].c;return RG.ini==='base'?P[HUB[c]]:RG.ini==='tela'?Mapa.inv(Mapa.gl.getCenter()):ondeEstou();}
function fazRota(tempo,ini){const ks=['loot','package','safe','watch','towatm',...(RG.assalto?['smash','store','payday','bank']:[])],n=nextIdx();
  const aberto=o=>depoisDe(abre(o))&&!venceu(o);
  const compra=LOC.filter(o=>COMPRA[o.id]&&aberto(o)&&!(o.id==='fence-005'&&(n>22||n<0))&&!(o.id==='fence-006'&&depoisDe(mI('Swamped')))&&o.id!=='fence-009').map(o=>({o,d:minutos(ini,[o.x,o.y])})).sort((a,b)=>a.d-b.d)[0];
  const C=LOC.filter(o=>ks.includes(o.kind)&&!ST.f[o.id]&&!ehCorreio(o)&&aberto(o)&&!MISS.test(o.description||'')&&minutos(ini,[o.x,o.y])<tempo*.5).map(o=>{const x=TEMSENHA.includes(o.kind)&&senhaDe(o),falta=x&&!x.c.length&&x.t!=='sem';return {o,p:[o.x,o.y],v:Math.min(prio(o),25000)*(falta?.5:1),s:PARA[o.kind]};});
  const R=[],us=new Set(),fim=compra&&compra.d<tempo*.35?[compra.o.x,compra.o.y]:null;let usado=fim?minutos(ini,fim)+1:0;
  while(R.length<40){let m=null;for(const c of C){if(us.has(c))continue;for(let k=0;k<=R.length;k++){const a=k?R[k-1].p:ini,b=k<R.length?R[k].p:fim,dt=minutos(a,c.p)+(b?minutos(c.p,b)-minutos(a,b):0)+c.s;if(usado+dt>tempo)continue;const q=c.v/(dt+.4);if(!m||q>m.q)m={q,c,k,dt};}}if(!m)break;R.splice(m.k,0,m.c);us.add(m.c);usado+=m.dt;}
  // desfaz cruzamentos
  const tot=r=>{let t=0,a=ini;for(const c of r){t+=minutos(a,c.p);a=c.p;}return t+(fim?minutos(a,fim):0);};
  for(let v=0,bom=true;bom&&v<8;v++){bom=false;for(let i=0;i<R.length-1;i++)for(let j=i+1;j<R.length;j++){const r=[...R.slice(0,i),...R.slice(i,j+1).reverse(),...R.slice(j+1)];if(tot(r)<tot(R)-.01){R.splice(0,R.length,...r);bom=true;}}}
  const contado=R.filter(c=>valor(c.o)>0);return {ini,R,fim:fim&&compra.o,min:tot(R)+R.reduce((a,c)=>a+c.s,0)+(fim?1:0),soma:contado.reduce((a,c)=>a+valor(c.o),0),sem:R.length-contado.length};}
function pintaRota(){if(tab!=='g'||sel)return;routeLayer.clearLayers();nearLayer.clearLayers();if(!ROTA||!ROTA.R.length)return;const ps=[ROTA.ini,...ROTA.R.map(c=>c.p),...(ROTA.fim?[[ROTA.fim.x,ROTA.fim.y]]:[])].map(p=>ll(...p));L.polyline(ps,{color:'#ff3f9f',weight:5}).addTo(routeLayer);
  [...ROTA.R.map(c=>c.o),...(ROTA.fim?[ROTA.fim]:[])].forEach((o,i)=>L.marker(ll(o.x,o.y),{icon:L.divIcon({className:'',iconSize:[32,32],iconAnchor:[16,16],html:`<div class="rmk">${badge(o)}<span class="rnum">${i+1}</span></div>`}),zIndexOffset:500,title:`${i+1}. ${nomeItem(o)}`}).addTo(routeLayer).on('click',()=>openItem(o.id)));
  map.flyToBounds(L.latLngBounds(ps).pad(.15),{maxZoom:5});}
const opc=(nome,[chave,atual],l)=>`<div class="fl1"><span>${nome}</span><div class="chs">${l.map(([k,t])=>`<button class="ch ${String(atual)===String(k)?'on':''}" aria-pressed="${String(atual)===String(k)}" data-rg="${chave}" data-rv="${k}">${t}</button>`).join('')}</div></div>`;
let ultRota='';
function rotaHTML(){if(!LOC.length)return '<div class="note">Carregando locais…</div>';const chave=JSON.stringify([RG,nextIdx(),Object.keys(ST.f).length]),nova=chave!==ultRota||!ROTA;if(nova){ultRota=chave;ROTA=fazRota(RG.t,inicioRota());}if(nova||!routeLayer.i.length)setTimeout(pintaRota,0);const r=ROTA;
  let h=`<div class="fil">${opc('Tempo',['t',RG.t],[[15,'15 min'],[30,'30 min'],[60,'1 hora']])}${opc('Sair de',['ini',RG.ini],[['missao','Próxima missão'],['base','Sua base'],['tela','Centro do mapa']])}${opc('Assaltos',['assalto',RG.assalto],[[false,'Não'],[true,'Incluir, com polícia']])}</div>`;
  if(!r.R.length)return h+'<div class="note">Não achei nada aberto e pendente nesse tempo. Aumente o tempo ou saia de outro lugar.</div>';
  h+=`<div class="rot"><b>${r.soma?brl(r.soma):`${r.R.length} paradas`}</b><span>${r.soma?`contados por jogadores em ${r.R.length-r.sem} de ${r.R.length} paradas. ${r.sem?`As outras ${r.sem} não têm valor contado.`:''}`:'Nenhuma tem valor contado.'} Cerca de ${Math.round(r.min)} min, estimados pela distância.</span></div><div class="nis">`;
  r.R.forEach((c,i)=>{const o=c.o,s=shot(o),a=i?r.R[i-1].p:r.ini;h+=`<div class="ni" data-id="${o.id}"><div class="thumb" style="${s?`background-image:url('${s}')`:''}">${badge(o)}</div><div><div class="nn"><span class="ord">${i+1}</span>${escK(nomeItem(o))}</div><div class="nt">${valor(o)?`<b>${brl(valor(o))}</b> `:''}${esc(nota(o))}</div>${desc(o)?`<div class="nt">${escK(curto(desc(o)))}</div>`:''}<div class="nt">A ${metros(Math.hypot(c.p[0]-a[0],c.p[1]-a[1]))} ${i?'da parada anterior':'da saída'}</div></div></div>`;});
  if(r.fim)h+=`<div class="ni" data-id="${r.fim.id}"><div class="thumb">${badge(r.fim)}</div><div><div class="nn"><span class="ord">${r.R.length+1}</span>Vender: ${escK(nomeItem(r.fim))}</div><div class="nt">Deixe aqui o que não for dinheiro vivo.</div></div></div>`;
  return h+'</div><div class="note">Só entra o que já abriu na sua história e você não marcou. A linha liga as paradas; siga o GPS do jogo. No fim, deposite na Poupança pelo BuckMe.</div>';}

// ---------- plano da sessão ----------
const PL={t:60},TM=20,TP=8;
function planoHTML(){const n=nextIdx();if(n<0)return '<div class="note">História concluída. Use a Rota de dinheiro e a lista do 100%.</div>';
  let t=0;const usa=new Set(),miss=[],antes=[],fora=[];
  for(let j=n;j<M.length;j++){const c=pzAbertos(j).filter(x=>pzEm(x,j)==='corre'&&!usa.has(x.k)),fazer=c.filter(x=>!soNela(x)),dt=fazer.length*TP+TM;if(miss.length&&t+dt>PL.t)break;c.forEach(x=>usa.add(x.k));t+=dt;miss.push({j,fazer});if(t>=PL.t)break;}
  pzAbertos(n).forEach(x=>{if(usa.has(x.k)||soNela(x))return;if(t+TP<=PL.t){usa.add(x.k);t+=TP;antes.push(x);}else fora.push(x);});
  const sobra=PL.t-t;let k=0;const num=()=>`<span class="pn">${++k}</span>`;
  let h=`<div class="fil">${opc('Tempo para jogar',['pl',PL.t],[[30,'30 min'],[60,'1 hora'],[120,'2 horas'],[180,'3 horas']])}</div><div class="plano">`;
  antes.forEach(x=>h+=`<div class="pi">${num()}<div class="pc">${prazoHTML(x)}</div></div>`);
  miss.forEach(({j,fazer})=>{fazer.forEach(x=>h+=`<div class="pi">${num()}<div class="pc">${prazoHTML(x)}</div></div>`);const m=M[j],nl=TODOSPZ.filter(x=>soNela(x)&&mI(x.de)===j&&!pzFeito(x));
    h+=`<div class="pi">${num()}<div class="pc"><div class="pzt">Missão: ${escK(tituloM(j))}</div><div class="pzq">${esc(m.r)}</div>${nl.length?`<div class="pzq al">${ic('hourglass')}Nela, pegue: ${nl.map(x=>esc(x.t)).join('; ')}.</div>`:''}<button class="lk" data-mi="${j}">${ic('flag')}Passo a passo</button></div></div>`;});
  if(sobra>=10)h+=`<div class="pi">${num()}<div class="pc"><div class="pzt">Rota de dinheiro com o tempo que sobra</div><div class="pzq">Uns ${sobra} minutos livres.</div><button class="lk" data-ro="${sobra>=45?60:sobra>=22?30:15}">${ic('route')}Abrir a rota</button></div></div>`;
  h+=`<div class="pi">${num()}<div class="pc"><div class="pzt">Guardar e salvar</div><div class="pzq">Passe o dinheiro para a Poupança no BuckMe. Depois: Opções, Jogo, Salvar.</div></div></div></div>`;
  if(fora.length)h+=`<div class="note">Não coube nesta sessão, mas ainda tem prazo: ${fora.slice(0,6).map(x=>esc(x.t)).join('; ')}${fora.length>6?` e mais ${fora.length-6}`:''}.</div>`;
  return h+`<div class="note">Tempo é estimativa do guia: ${TM} min por missão e ${TP} min por tarefa. O seu ritmo pode ser outro.</div>`;}

// ---------- minha garagem ----------
const ABERTA=new Set();
function garagemHTML(has,pend){if(!LOC.length)return '<div class="note">Carregando locais…</div>';const C=preparaCat().carro;FX.carro=FX.carro||{};const p=ondeEstou();C.forEach(g=>g.d=distG(g,p));
  const meus=C.filter(feitoG),ser={};C.forEach(g=>{if(g.serie)(ser[g.serie]=ser[g.serie]||[]).push(g);});const sl=Object.entries(ser),comp=sl.filter(([,a])=>a.every(feitoG)).length,un=C.filter(g=>g.serie);
  let h=`<div class="gar"><div><b>${meus.length}</b>modelos seus</div><div><b>${un.filter(feitoG).length}/${un.length}</b>únicos</div><div><b>${comp}/${sl.length}</b>séries completas</div></div><div class="note">Abra uma série, clique no veículo e marque quando pegar. Para não perder o carro, registre num Pay ’n’ Spray.</div>`;
  const bloco=(k,n,a)=>{const d=a.filter(feitoG).length,l=a.filter(g=>(!pend||!feitoG(g))&&has(n,g.n,g.busca));if(!l.length)return '';const ab=ABERTA.has(k)||!!document.getElementById('q').value;
    return `<div class="ser ${d===a.length?'full':''}"><button class="serh" data-sr="${escK(k)}" aria-expanded="${ab}"><span>${escK(n)}</span><span class="pb"><i style="width:${100*d/a.length}%"></i></span><span class="sq">${d}/${a.length}</span>${ic(ab?'chevron-up':'chevron-down')}</button>${ab?`<div class="cvs">${l.sort((x,y)=>feitoG(x)-feitoG(y)||x.d-y.d).map(g=>cartaoG(g,'carro')).join('')}</div>`:''}</div>`;};
  if(meus.length)h+=bloco('_meus','Meus veículos',meus);
  const fr=a=>a.filter(feitoG).length/a.length;
  h+='<div class="grp">Séries de veículos únicos</div>'+sl.sort((a,b)=>fr(b[1])-fr(a[1])||a[0].localeCompare(b[0])).map(([n,a])=>bloco('s:'+n,n,a)).join('');
  return h+'<div class="grp">Encomendas</div>'+bloco('_moses','Pedidos do Moses',C.filter(g=>g.quem.includes('moses')))+bloco('_randy','Pedidos do Randy',C.filter(g=>g.quem.includes('randy')));}

// ---------- nomes e limites de longe ----------
function poeDistritos(){const gl=Mapa.gl,mk=[];const poe=(n,x,y,c,t)=>{const e=document.createElement('div'),s=document.createElement('span');e.className='dst '+c;s.textContent=n;e.appendChild(s);new maplibregl.Marker({element:e,anchor:'center'}).setLngLat(ll(x,y)).addTo(gl);mk.push([e,c,t]);};
  DISTRITOS.d.forEach(([n,x,y,t])=>poe(n,x,y,'dd',t));DISTRITOS.b.forEach(([n,x,y])=>poe(n,x,y,'bb',0));
  Mapa.quando(()=>{if(gl.getSource('limites'))return;gl.addSource('limites',{type:'geojson',data:{type:'MultiLineString',coordinates:DISTRITOS.l.map(l=>l.map(([x,y])=>{const q=maplibregl.LngLat.convert(ll(x,y));return [q.lng,q.lat];}))}});
    const Z=Mapa.Z0;gl.addLayer({id:'limites',type:'line',source:'limites',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':['interpolate',['linear'],['zoom'],Z,1.2,Z+3,2.6],'line-opacity':['interpolate',['linear'],['zoom'],Z+2.6,.8,Z+3.5,0]}},gl.getLayer('cena3d')?'cena3d':undefined);});
  const ve=()=>{const z=Mapa.zoom(),b=document.body;b.classList.toggle('vd',z<3.1);b.classList.toggle('vb',z>=3.1&&z<4.9);b.style.setProperty('--dz',Math.max(19,Math.min(46,29*2**((z-1)*.5)))+'px');mk.forEach(([e,c,t])=>{if(c==='dd')e.classList.toggle('mini',z<1.5&&t<900);});};ve();gl.on('zoom',ve);}

addEventListener('DOMContentLoaded',()=>{
$list.addEventListener('click',e=>{const t=e.target.closest('[data-rg],[data-ro],[data-mi],[data-sr]');if(!t)return;const d=t.dataset;
  if(d.sr){ABERTA.has(d.sr)?ABERTA.delete(d.sr):ABERTA.add(d.sr);render();return;}if(d.mi){ROLAR=$list.scrollTop;openM(+d.mi);return;}if(d.ro){RG.t=+d.ro;irPara('g');return;}
  if(d.rg==='pl')PL.t=+d.rv;else{RG[d.rg]=d.rg==='t'?+d.rv:d.rg==='assalto'?d.rv==='true':d.rv;ultRota='';}render();});
$list.addEventListener('click',e=>{if(tab!=='z')return;const c=e.target.closest('.cv');if(c){ROLAR=$list.scrollTop;openG(c.dataset.g);}});
$db.addEventListener('click',e=>{const t=e.target.closest('[data-lk],[data-ls],[data-pi],[data-pm]');if(!t)return;const d=t.dataset;if(d.lk)verLiberado(d.lk,+d.li);else if(d.ls)openS(+d.ls);else if(d.pi)openItem(d.pi);else openM(mI(d.pm));});
$db.addEventListener('change',e=>{const d=e.target.dataset,k=d.sg||d.cr;if(!k)return;const o=d.sg?ST.p:ST.r;o[k]=e.target.checked;if(!e.target.checked)delete o[k];save();agora();refreshDrawer();render();});
$list.addEventListener('change',e=>{if(e.target.dataset.sg||e.target.dataset.cr)setTimeout(agora,0);});
document.getElementById('cartaz').addEventListener('click',e=>{const b=e.target.closest('[data-pz]');if(b)abrePz(b.dataset.pz);});
poeDistritos();});

// Aba Catálogo: veículos, cartas, dinheiro, drogas e armas, com filtros que também valem no mapa.
const SECOES={carro:{n:'Veículos',i:'car'},carta:{n:'Cartas',i:'gem'},grana:{n:'Dinheiro',i:'banknote'},droga:{n:'Drogas',i:'pill'},arma:{n:'Armas',i:'crosshair'}};
const REGIAO={vice:'Vice City',keys:'Leonida Keys',hamlet:'Hamlet',gellhorn:'Port Gellhorn',ambrosia:'Ambrosia',capri:'Capri',watson:'Watson Bay',grassrivers:'Grassrivers',kalaga:'Interior',redhill:'Interior',lummox:'Interior',kelly:'Interior',leonard:'Interior',mariana:'Interior'};
const FX={};let PAGINA=60,CATOK=null,CATON=false,ROLAR=0;

// ---------- quando libera ----------
// c = capítulo a partir do qual dá para pegar; t = por quê
function quandoLibera(o){const d=o.description||'';let m;
  if(/final chapter/i.test(d)&&/unlocked/i.test(d))return {c:5,t:'Só no capítulo final'};
  if(o.kind==='vehicle'&&/container/i.test(d))return {c:3,t:'Capítulo 3: precisa da serra de corte para abrir o contêiner'};
  if(o.kind==='vehicle'&&/key cloner/i.test(d))return {c:3,t:'Capítulo 3: precisa do Key Cloner, o app do Randy'};
  if(m=(d.match(/Unlocked: Chapter (\d)/i)||d.match(/(?:after|complet\w*|from|in|during) (?:the )?chapter (\d)/i)||d.match(/\(Chapter (\d)\)/i)))return {c:+m[1],t:`Capítulo ${m[1]}`};
  if(o.kind==='scoop')return {c:3,t:'Capítulo 3: serra de corte, na missão Conheça os Heders'};
  if(o.kind==='bank')return GRANDE(o)?{c:4,t:'Capítulo 4: cofre grande, depois de That’s Where the Money Is'}:{c:3,t:'Capítulo 3: bloqueador de tinta, na missão Análise de Crédito'};
  if(o.kind==='payday')return {c:3,t:'Capítulo 3: bloqueador de tinta, na missão Análise de Crédito'};
  if(o.kind==='treasure'||o.kind==='doubloon')return {c:1,t:'Capítulo 1: depois de Sonhos da Ilha, com o detector do Kenton'};
  if(o.kind==='smash')return {c:1,t:'Aberta desde o capítulo 1. Sem barulho só no 3, com a Snap Gun'};
  return {c:1,t:'Sem trava conhecida: o mapa abre depois do prólogo'};}

// ---------- veículos ----------
// nomes incompletos ou digitados errado nos dados, levados ao modelo certo
const MARCAS={'akane':'Declasse Akane','sea sparrow':'Nagasaki Sea Sparrow','gagasaki sea sparrow':'Nagasaki Sea Sparrow','hvy waste lander':'HVY Wastelander','bmx':'Tuff BMX','riata':'Vapid Riata','rumpo':'Vapid Rumpo','cavalcade xl':'Albany Cavalcade XL','dodo seaplane':'Mammoth Dodo','dodo seaplanes':'Mammoth Dodo','infernus 1996':"Pegassi Infernus '96","devanity '59":"Albany DeVanity '59",'albany devanity':"Albany DeVanity '59",'coquette 1964':"Invetero Coquette '64",'airboat':'Airgator Airboat 09','seashark sedena':'Seashark Sedna','vapid stainer g2':'Vapid Stanier G2',"'55 stainer":"Vapid Stanier '55",'sungrazer':"Sirius Sungrazer '61",'maverick':'Buckingham Maverick','benefactor spritz':'Benefactor Spiritz','pfister pink-licorice-astron':'Pfister Pink Licorice Astron','grotti rsx':'Grotti Itali RSX','camus black moth kamacho':'Canis Black Moth Kamacho','mammatus':'Lapwing Mammatus','bravado bison 900':"Bravado Bison 900 '95","'95 bison 900":"Bravado Bison 900 '95",'albany emperor':"Albany Emperor '85",'dundreary chino':"Dundreary Chino '65",'nagasaki sfb1000':'Nagasaki SFB 1000','s23 ccs':'Bombora S23 CCS','kit car':'Reynolds Kit Car','blazing mallard':'Lapwing Mallard','pfister growler':'Pfister Growler',"'67 transgressor":"Sirius Transgressor '67",'annis elegy':"Annis Elegy '90",'imponte phoenix':"Imponte Phoenix '77",'stallion':"Classique Stallion '68",'bravado driveshaft banshee':'Bravado DriveShaft Banshee','enus jubilee':'Buckingham Jubilee','donk verus':'Dinka Donk Verus',"kyle's mallard":"Lapwing Kyle's Mallard"};
const modeloBase=o=>{const c=(o.name||'').trim();let n=c.replace(/\s*\([^)]*\)\s*$/,'');if(/^Driveshaft Legends/i.test(n))return 'Vapid DriveShaft Marshall';n=n.replace(/\s*:.*$/,'').trim();return MARCAS[n.toLowerCase()]||n;};
const chaveMod=n=>n.toLowerCase().replace(/übermacht/g,'ubermacht').replace(/['"’]/g,'').split(/\s+/).sort().join(' ');
const TIPOV=[['aereo','Aviões e helicópteros',/mammatus|sparrow|crake|maverick|volatus|swift|valkyrie|buzzard|supervolito|helicopter|shamal|nimbus|mallard|millard|dodo|seaplane|plane\b|fighter|duster|300-h|iron mule|seacab/i],
 ['agua','Barcos e jet skis',/airboat|seashark|jet ski|squalo|bombora|s23|predator|dibnah|cb69|torlan|\btao\b|kayak|speedboat|clarion|blade 500|cargo ship|boat/i],
 ['bike','Bicicletas',/scorcher|bmx|aerobike|lombike|cruiser|rare bicycle|crusher/i],
 ['moto','Motos e quadriciclos',/sanchez|manchez|enduro|double-t|verus|ragno|aphid|shifter|nightblade|cliffhanger|avarus|zombie bobber|deviant|sovereign|sfb ?1000|carbon|carbos|street blazer|trail blazer|fcr|frc 100|esskey|lectro|blast\b|boomazoom/i],
 ['servico','Trabalho e blindados',/bulldozer|excavator|telehandler|airtug|tractor|dump|truck|boxville|phantom|rubble|stockade|yankee|bus\b|tank|ridgway|brigade|journey|moocher|taxi|furrow|cement|wastelander|caddy/i],['carro','Carros e picapes',/./]];
const fotoV=g=>{const o=g.find(x=>x.screenshot);return o?shot(o):null;};

// ---------- cartas ----------
const CORES={Gold:'Ouro',Silver:'Prata',Bronze:'Bronze',Standard:'Comum',Purple:'Roxa',Pink:'Rosa','Deep Red':'Vinho',Red:'Vermelha',Blue:'Azul','Light Blue':'Azul-clara','Navy Blue':'Azul-marinho',Teal:'Verde-água',Orange:'Laranja','Bright Orange':'Laranja viva',Yellow:'Amarela',White:'Branca',Green:'Verde',Maroon:'Grená','Dusty Pink':'Rosa antigo',Signed:'Autografada',Rookie:'Novato','Hotshot Rookie':'Novato em alta',Primo:'Primo',Premium:'Premium',Underdog:'Azarão'};
const ESPECIAL=new Set(['Signed','Rookie','Hotshot Rookie','Primo','Premium','Underdog']);

// ---------- drogas ----------
// só eventos em que dá para pegar droga (ficaram de fora os que pedem droga a você)
const EVDROGA=new Set('004 009 012 015 020 025 031 099 125 152 194 220 295 316 398 467 478 482 581 605 624 653 657 664 667 696 839 860 891 892 896 926 950 1020'.split(' ').map(x=>'random-event-'+x));
const DROGAS=[['coca','Cocaína',/cocaine|\bcoke\b/i],['erva','Maconha',/weed|cannabis|marijuana|chronic/i],['comp','Comprimidos',/\bpills?\b|\boxy|prescription drugs/i],['cristal','Metanfetamina',/\bmeth\b|crystal/i],['cogu','Cogumelos',/shroom|mushroom/i],['acido','Ácido',/\bacid\b/i],['drank','Purple Drank',/purple drank/i]];
const TEMDROGA=/cocaine|\bcoke\b|weed|cannabis|marijuana|\bpills?\b|\bmeth\b|narcotic|\bdrugs?\b|shroom|crystal|\bacid\b|purple drank|\boxy/i;
function ehDroga(o){const t=(o.name||'')+' '+(o.description||'');if(o.kind==='flamingo')return 'flamingo';if(o.kind==='event')return EVDROGA.has(o.id)?'evento':null;
  if(!['package','gang','scoop','loot','safe'].includes(o.kind))return null;
  const x=t.replace(/(next (door )?to|near|of|by|behind|with|across from) (the |a )?(house with the )?cocaine flamingo( house)?/gi,'').replace(/weed stash is across from it/gi,'');if(!TEMDROGA.test(x))return null;
  if(o.kind==='gang')return 'base';if(o.kind==='scoop'||o.kind==='loot')return 'caixa';return /can hold|can contain|cash, drugs or/i.test(t)?'caixa':'fixo';}

// ---------- prepara tudo uma vez ----------
function preparaCat(){if(CATOK)return CATOK;
  const ref=LOC.filter(o=>o.region&&REGIAO[o.region]),US=new Set(['vehicle','card','safe','loot','towatm','package','watch','smash','store','payday','bank','gang','treasure','doubloon','scoop','flamingo','event','weapon']);
  // muitos pontos vêm sem região: usa a do ponto marcado mais próximo
  LOC.forEach(o=>{if(!US.has(o.kind))return;let r=o.region&&REGIAO[o.region];if(!r){let d=1e9;for(const q of ref){const e=(q.x-o.x)**2+(q.y-o.y)**2;if(e<d){d=e;r=REGIAO[q.region];}}}o._r=r;o._q=quandoLibera(o);});
  const junta=(arr,f)=>{const g=new Map();arr.forEach(o=>{const k=f(o);g.has(k)?g.get(k).push(o):g.set(k,[o]);});return g;};
  const um=(o,x)=>({k:o.id,its:[o],n:nomeItem(o),busca:(o.name+' '+nomeItem(o)+' '+desc(o)+' '+(o.area||'')).toLowerCase(),...x});
  const C={};
  C.carro=[...junta(LOC.filter(o=>o.kind==='vehicle'),o=>chaveMod(modeloBase(o)))].map(([k,its])=>{const nomes=its.map(modeloBase),q=x=>nomes.filter(y=>y===x).length,n=[...nomes].sort((a,b)=>q(b)-q(a))[0];
    const t=its.map(o=>(o.description||'')+' '+o.name).join(' '),serie=its.map(o=>((o.description||'').match(/Set: ([^;]+)/)||[])[1]).find(Boolean);
    return {k:'mod:'+k,its,n,foto:fotoV(its),tipo:TIPOV.find(([,,r])=>r.test(n))[0],serie:serie&&serie.trim(),
      quem:[serie?'unico':'comum',...(/Moses' request/.test(t)?['moses']:[]),...(/Randy's request/.test(t)?['randy']:[]),...(/container/i.test(t)?['scoop']:[])],
      busca:(n+' '+t+' '+its.map(o=>desc(o)+' '+(o.area||'')).join(' ')).toLowerCase()};});
  // a mesma carta em vários pontos vira uma só
  const cor=o=>((o.name||'').match(/\(([^)]+)\)\s*$/)||[])[1],semSet=n=>(n||'').replace(/^.*?card:\s*/i,'');
  C.carta=[...junta(LOC.filter(o=>o.kind==='card'),o=>o.type+'|'+semSet(o.name).toLowerCase())].map(([k,its])=>{const c=CORES[cor(its[0])]?cor(its[0]):null,t=its.map(o=>(o.name||'')+' '+(o.description||'')).join(' '),esp=ESPECIAL.has(c)||/rookie card/i.test(t);
    return {k:'car:'+k,its,n:semSet(its[0].name).replace(/\s*\([^)]*\)\s*$/,'').trim()||nomeItem(its[0]),foto:fotoV(its),cole:its[0].type.replace(/ card$/,''),cor:c,
      rar:[c==='Gold'?'ouro':c==='Silver'?'prata':c==='Bronze'?'bronze':esp?'esp':c==='Standard'?'comum':c?'cor':'nada',...(c==='Gold'||esp?['rara']:[])],busca:(t+' '+its.map(desc).join(' ')+' '+(CORES[c]||'')).toLowerCase()};});
  const TG={safe:'cofre',loot:'amarela',towatm:'caixa',watch:'relogio',smash:'joia',store:'loja',payday:'agiota',bank:'banco',gang:'base',treasure:'mar',doubloon:'mar',scoop:'scoop'};
  C.grana=LOC.filter(o=>TG[o.kind]||(o.kind==='package'&&!ehDroga(o))).map(o=>{let s=null;if(TEMSENHA.includes(o.kind)){const x=senhaDe(o);s=!x?null:x.c.length?'sabe':x.t==='sem'?'livre':'falta';}
    return um(o,{tipo:o.kind==='package'?(ehCorreio(o)?'correio':'pacote'):TG[o.kind],val:valor(o),senha:s,foto:shot(o)});});
  C.droga=LOC.map(o=>[o,ehDroga(o)]).filter(x=>x[1]).map(([o,como])=>{const t=o.name+' '+(o.description||''),q=o.kind==='flamingo'?['coca']:DROGAS.filter(d=>d[2].test(t)).map(d=>d[0]);return um(o,{como,qual:q.length?q:['varias'],val:valor(o),foto:shot(o)});});
  C.arma=LOC.filter(o=>o.kind==='weapon').map(o=>um(o,{tipo:/unique/i.test(o.type)?'unica':'comum',some:MISS.test(o.description||'')||FIX[o.id]?'some':'fica',val:0,foto:shot(o)}));
  for(const s in C)C[s].forEach(g=>{g.reg=[...new Set(g.its.map(o=>o._r))];g.cap=Math.min(...g.its.map(o=>o._q.c));});
  return CATOK=C;}

// ---------- filtros de cada lista ----------
const REGS=['Leonida Keys','Hamlet','Port Gellhorn','Vice City','Ambrosia','Capri','Watson Bay','Grassrivers','Interior'].map(x=>[x,x]);
const F_REG=['reg','Região',REGS],F_CAP=['cap','Dá para pegar já no capítulo',[['1','1'],['2','2'],['3','3'],['4','4'],['5','5']]];
const FILTROS={
  carro:()=>[['tipo','Tipo',[...TIPOV].reverse().map(x=>[x[0],x[1]])],['quem','O que é',[['unico','Único, com pintura própria'],['comum','Modelo comum'],['moses','Pedido do Moses'],['randy','Pedido do Randy'],['scoop','Dentro de contêiner']]],F_REG,F_CAP,['serie','Série',[...new Set(CATOK.carro.map(g=>g.serie).filter(Boolean))].sort().map(x=>[x,x]),1]],
  carta:()=>[['rar','Raridade',[['rara','Só raras'],['ouro','Ouro'],['esp','Especial'],['prata','Prata'],['bronze','Bronze'],['cor','Outras cores'],['comum','Comum'],['nada','Cor não informada']]],F_REG,['cole','Coleção',[...new Set(CATOK.carta.map(g=>g.cole))].sort().map(x=>[x,x]),1]],
  grana:()=>[['tipo','Tipo',[['cofre','Cofres'],['amarela','Caixas amarelas'],['pacote','Dinheiro escondido'],['correio','Caixas de correio'],['relogio','Relógios'],['caixa','Caixas eletrônicos'],['joia','Joalherias e penhores'],['loja','Lojas'],['agiota','Agiotas'],['banco','Bancos'],['base','Bases de gangue'],['mar','Tesouros no mar'],['scoop','Contêineres']]],['senha','Senha',[['sabe','Já está no guia'],['livre','Não precisa'],['falta','Ler no lugar']]],F_REG,F_CAP],
  droga:()=>[['qual','Droga',[...DROGAS.map(d=>[d[0],d[1]]),['varias','Não informada']]],['como','Como aparece',[['fixo','Parada no lugar'],['flamingo','Flamingo'],['base','Base de gangue'],['caixa','Pode vir na caixa'],['evento','Evento que vai e volta']]],F_REG,F_CAP],
  arma:()=>[['tipo','Tipo',[['unica','Únicas'],['comum','Comuns']]],['some','Prazo',[['some','Some depois']]],F_REG,F_CAP]};
const ORDENS={carro:[['nome','Nome'],['perto','Mais perto da sua missão'],['qtd','Mais locais']],carta:[['rara','Mais raras'],['perto','Mais perto da sua missão'],['nome','Nome']],grana:[['perto','Mais perto da sua missão'],['val','Maior valor']],droga:[['perto','Mais perto da sua missão'],['val','Maior valor']],arma:[['nome','Nome'],['perto','Mais perto da sua missão']]};
const passa=(g,k,v)=>k==='cap'?g.cap<=+v:Array.isArray(g[k])?g[k].includes(v):g[k]===v;
const pegou=g=>g.its.filter(o=>ST.f[o.id]).length;
// veículo e carta: um local achado já resolve; o resto é por lugar
const feitoG=g=>pegou(g)>0&&(/^(mod|car):/.test(g.k)||pegou(g)===g.its.length);
function ondeEstou(){const n=nextIdx();return n<0?P[HUB[5]]:posM(M[n])||P[HUB[M[n].c]];}
const distG=(g,p)=>Math.min(...g.its.map(o=>Math.hypot(o.x-p[0],o.y-p[1])));
const metros=d=>{const m=d*32;return m<1000?Math.round(m/10)*10+' m':(m/1000).toFixed(1).replace('.',',')+' km';};

function filtrados(s,q,pend){const C=preparaCat(),f=FX[s]||(FX[s]={}),qs=q?q.split(/\s+/):[];
  const r=C[s].filter(g=>(!pend||!feitoG(g))&&Object.entries(f).every(([k,v])=>k==='ord'||!v||passa(g,k,v))&&qs.every(w=>g.busca.includes(w)));
  const o=f.ord||ORDENS[s][0][0],p=ondeEstou(),pr={esp:0,ouro:1,prata:2,bronze:3,cor:4,comum:5,nada:6};
  const nome=(a,b)=>a.n.replace(/^\W+/,'').localeCompare(b.n.replace(/^\W+/,''),'pt');
  if(o==='perto'){r.forEach(g=>g.d=distG(g,p));r.sort((a,b)=>a.d-b.d);}else if(o==='val')r.sort((a,b)=>b.val-a.val);else if(o==='qtd')r.sort((a,b)=>b.its.length-a.its.length||nome(a,b));else if(o==='rara')r.sort((a,b)=>pr[a.rar[0]]-pr[b.rar[0]]||nome(a,b));else r.sort(nome);
  return r;}

const AVISO={
  carro:()=>'Clique num modelo e o mapa mostra cada ponto onde ele aparece. Os pontos foram marcados por jogadores. Se o carro não estiver lá, afaste-se e volte depois.',
  carta:()=>'Rara aqui quer dizer ouro ou especial (autografada, de novato). As lojas de penhor pagam de US$ 20 a mais de US$ 1.000 por carta. A mais cara já contada é a Leroy Rook de ouro, US$ 8.500 (1 fonte). Vender não tira a carta da coleção (1 fonte).',
  grana:()=>'O conteúdo das caixas amarelas é sorteado: abra uma para ver o que pode vir. Valor só aparece quando alguém contou.',
  droga:()=>vendaHTML(),
  arma:()=>'Arma única você pega uma vez e fica sua para sempre. As com prazo somem quando a missão acaba.'};
function vendaHTML(){const V=[['fence-005','Brian','Cap. 1, missão Taxas do Laboratório','Muito pouco','Só no capítulo 1. Porta com senha 7700, caixa amarela'],['fence-006','Donnie','Cap. 1, depois de Limpando a Sujeira do Donnie','Pouco','Fecha quando Atolado acaba. Caixa verde atrás do trailer'],['fence-008','Dunk','Cap. 2, depois de Enterrada','Pouco','Porta-malas do carro atrás do trailer'],['fence-013','Yasmani','Cap. 3, missão Hora do Boobie','Médio','Melhor para joia e nota marcada'],['fence-012','Tyrone','Cap. 3, missão Vem, Gatinho','Bem','O melhor para droga']];
  return `<b>Droga dá para pegar desde o capítulo 1. O que muda é quem compra.</b><table class="venda"><tr><th>Quem compra</th><th>Abre</th><th>Paga</th><th>Onde deixar</th></tr>${V.map(([i,n,a,p,x])=>`<tr><td><button class="lk" data-it="${i}">${n}</button></td><td>${a}</td><td>${p}</td><td>${x}</td></tr>`).join('')}</table><p>O Tyrone passa a pagar o máximo depois de 16 laboratórios destruídos e da missão Spin On This. Aí meio tijolo de cocaína vale US$ 800 (1 fonte). Sem pressa de dinheiro, guarde para ele.</p><p>Base de gangue volta depois de alguns dias do jogo. Pacote parado costuma ser de uma vez só.</p>`;}

function cartaoG(g,s){const t=g.its.length,o=g.its[0];let a,b;
  if(s==='carro'){a=g.serie?`Série ${g.serie}`:TIPOV.find(x=>x[0]===g.tipo)[1];b=t>1?`${t} locais`:g.reg[0];}
  else if(s==='carta'){a=g.cole+(g.cor?`, ${CORES[g.cor]}`:'');b=t>1?`${t} locais`:g.reg[0];}
  else{a=curto(desc(o))||tipoPT(o.type);b=`${g.val?`<b>${o.kind==='gang'?'até ':''}${brl(g.val)}</b>, `:''}${g.reg[0]}`;}
  if((FX[s].ord||ORDENS[s][0][0])==='perto')b+=`, ${metros(g.d)}`;
  return `<button class="cv ${feitoG(g)?'feito':''} ${g.rar?'r-'+g.rar[0]:''}" data-g="${escK(g.k)}"><span class="fo">${g.foto?`<img loading="lazy" src="${g.foto}" alt="">`:`<span class="sf">Sem foto</span>`}${feitoG(g)?`<span class="ok">${ic('check')}</span>`:''}${g.cap>1?`<span class="cp">Cap. ${g.cap}</span>`:''}</span><span class="tx"><span class="nn">${escK(g.n)}</span><span class="aa">${escK(a)}</span><span class="bb">${b}</span></span></button>`;}

function catalogoHTML(s,q,pend){if(!LOC.length)return '<div class="note">Carregando locais…</div>';
  const r=filtrados(s,q,pend),f=FX[s],C=CATOK[s],pts=r.reduce((a,g)=>a+g.its.length,0);
  const uso=k=>C.filter(g=>Object.entries(f).every(([x,v])=>x==='ord'||x===k||!v||passa(g,x,v)));
  let h='<div class="fil">';
  FILTROS[s]().forEach(([k,n,op,sel])=>{const b=uso(k),ops=op.map(([v,l])=>[v,l,b.filter(g=>passa(g,k,v)).length]).filter(x=>x[2]||f[k]===x[0]);
    if(sel)h+=`<label class="fl1"><span>${n}</span><select data-fs="${k}"><option value="">Todas</option>${ops.map(([v,l,c])=>`<option value="${escK(v)}" ${f[k]===v?'selected':''}>${escK(l)} (${c})</option>`).join('')}</select></label>`;
    else h+=`<div class="fl1"><span>${n}</span><div class="chs">${ops.map(([v,l,c])=>`<button class="ch ${f[k]===v?'on':''}" aria-pressed="${f[k]===v}" data-fk="${k}" data-fv="${escK(v)}">${escK(l)}${k==='cap'?'':` <i>${c}</i>`}</button>`).join('')}</div></div>`;});
  h+=`</div><div class="note cat-n">${AVISO[s]()}</div><div class="res"><div><b>${r.length}</b> ${s==='carro'?'modelos':s==='carta'?'cartas':'lugares'}${pts!==r.length?` em ${pts} pontos`:''}, já marcados no mapa</div>${Object.entries(f).some(([k,v])=>k!=='ord'&&v)?'<button class="ch" data-fz="1">Limpar filtros</button>':''}<label>Ordem <select data-fs="ord">${ORDENS[s].map(([v,l])=>`<option value="${v}" ${f.ord===v?'selected':''}>${l}</option>`).join('')}</select></label></div>`;
  if(!r.length)h+='<div class="note">Nada com esses filtros. Tire um deles ou limpe a busca.</div>';
  h+=`<div class="cvs">${r.slice(0,PAGINA).map(g=>cartaoG(g,s)).join('')}</div>`;
  if(r.length>PAGINA)h+=`<button class="btn mais" data-fm="1">Mostrar mais ${Math.min(60,r.length-PAGINA)} (faltam ${r.length-PAGINA})</button>`;
  if(!$d.classList.contains('open'))pintaCat(r.flatMap(g=>g.its));
  return h;}
function pintaCat(its){CATON=true;tiraAgora();Mapa.categoria('_cat',its.map(o=>({id:o.id,p:ll(o.x,o.y),n:nomeItem(o),ic:icoDe(o)})),abreItem);}
function tiraCat(){if(CATON){CATON=false;Mapa.tiraCategoria('_cat');agora();}}

// ---------- ficha de um modelo ou carta com todos os pontos ----------
const acheG=k=>{const C=preparaCat();for(const s in C){const g=C[s].find(x=>x.k===k);if(g)return [g,s];}return [];};
function openG(k,fly=true){const [g,s]=acheG(k);if(!g)return;if(s!=='carro'&&g.its.length===1){openItem(g.its[0].id,fly);return;}
  sel={t:'v',i:k};Mapa.fechaCartao();tiraCat();const t=g.its.length,u=g.its[0];
  setHead([u.x,u.y],s==='carro'?(g.serie?`Série ${g.serie}`:'Veículo'):`Carta: ${g.cole}`,g.n,`<span class="who">${ic('map-pin')}${t>1?`${t} locais`:g.reg[0]}</span>`,'',g.foto?`url('${g.foto}')`:'');
  const v=$dh.querySelector('.volta');if(v)v.textContent='Voltar ao catálogo';
  let h=`<div class="sec"><div class="lead">${t>1?'Os números são os mesmos do mapa.':'É só este ponto, já marcado no mapa.'}</div><div class="locs">`;
  g.its.forEach((o,i)=>{const f=ST.f[o.id],d=desc(o),q=o._q,nm=nomeItem(o);h+=`<div class="loc ${f?'feito':''}">${o.screenshot?`<img loading="lazy" src="${shot(o)}" alt="" onclick="zoomImg('${shot(o)}')">`:'<div class="sf">Sem foto deste ponto</div>'}<div><div class="nn">${t>1?`<span class="ord">${i+1}</span>`:''}${escK(o._r)}${o.area&&o.area!==o._r?`, ${escK(o.area)}`:''}</div>${/\(/.test(o.name)?`<div class="nt">${escK(nm)}</div>`:''}<p>${d?escK(d):'Ninguém descreveu este ponto. Siga o marcador no mapa.'}</p>${q.c>1?`<p class="qq">${escK(q.t)}</p>`:''}<div class="ac"><button data-ir="${o.id}">Ver no mapa</button><button data-pg="${o.id}">${f?'Já peguei. Desmarcar?':s==='carro'?'Marcar que peguei':'Marcar que achei'}</button></div></div></div>`;});
  h+='</div></div>';
  painel([['Onde aparece',t>1?t:0,h],['Como roubar',0,s==='carro'?`<div class="sec">${comoCarro(g)}</div>`:'']],'',fly);
  if(fly){nearLayer.clearLayers();g.its.forEach((o,i)=>L.marker(ll(o.x,o.y),{icon:L.divIcon({className:'',iconSize:[32,32],iconAnchor:[16,16],html:`<div class="rmk">${badge(o)}${t>1?`<span class="rnum">${i+1}</span>`:''}</div>`}),zIndexOffset:500,title:`${i+1}. ${nomeItem(o)}`}).addTo(nearLayer).on('click',()=>vaiLoc(o)));
    if(t===1)map.flyTo(ll(u.x,u.y),5.4);else map.flyToBounds(L.latLngBounds(g.its.map(o=>ll(o.x,o.y))).pad(.15),{maxZoom:5.2});}}
function vaiLoc(o){map.flyTo(ll(o.x,o.y),5.6);const b=$db.querySelector(`[data-ir="${o.id}"]`);if(b){const c=b.closest('.loc');$db.querySelectorAll('.loc.aqui').forEach(x=>x.classList.remove('aqui'));c.classList.add('aqui');c.scrollIntoView({block:'nearest',behavior:'smooth'});}}
const VEIC=['Segure {cima} para abrir o WAiNK, aponte para o carro e segure {R1}. Ele mostra alarme, rastreador e se o carro é sem chave.','Aperte {T} na porta. Se abrir, entre e saia andando.','Trancado no capítulo 1: só dá para quebrar o vidro com {Q}. Se tiver alarme, ele toca.','Do capítulo 2 em diante, use a Slim Jim que o Moses dá. Gire o analógico direito até soltar. O alarme não toca.','Carro sem chave só liga com o Key Cloner, o app que o Randy dá no capítulo 3. Antes disso, nem quebre o vidro.','Ligação direta: leve os dois analógicos aos pontos certos até encher os meios círculos.','Rastreador avançado entrega você à polícia quando anda devagar. Corra até despistar.','Para ficar com ele, registre num Pay ’n’ Spray. Modelo único perde as peças próprias se você trocar na oficina.'];
const VEIC2=['Chegue sem ninguém olhando. Dono por perto chama a polícia.','Aperte {T} para entrar ou montar.','Se estiver trancado, {Q} quebra o vidro, mas faz barulho.','Leve embora em linha reta até sair da vista de quem reclamou.'];
const comoCarro=g=>`<ol class="steps det">${(['aereo','agua','bike'].includes(g.tipo)?VEIC2:VEIC).map(x=>`<li><div>${bot(x)}</div></li>`).join('')}</ol>`;

// a lista só existe depois que a página termina de montar
addEventListener('DOMContentLoaded',()=>{
$list.addEventListener('click',e=>{if(tab!=='x')return;const t=e.target.closest('[data-fk],[data-fz],[data-fm],[data-it],.cv');if(!t)return;const s=grupo;
  if(t.dataset.fk){const f=FX[s];f[t.dataset.fk]=f[t.dataset.fk]===t.dataset.fv?'':t.dataset.fv;PAGINA=60;render();return;}
  if(t.dataset.fz){FX[s]={ord:FX[s].ord};PAGINA=60;render();return;}
  if(t.dataset.fm){PAGINA+=60;render();return;}
  ROLAR=$list.scrollTop;if(t.dataset.it)openItem(t.dataset.it);else openG(t.dataset.g);});
$list.addEventListener('change',e=>{const k=e.target.dataset.fs;if(!k)return;FX[grupo][k]=e.target.value;PAGINA=60;render();});
$db.addEventListener('click',e=>{const a=e.target.closest('[data-ir],[data-pg]');if(!a)return;
  if(a.dataset.ir){vaiLoc(LOC.find(x=>x.id===a.dataset.ir));return;}
  const i=a.dataset.pg;ST.f[i]=!ST.f[i];if(!ST.f[i])delete ST.f[i];save();refreshDrawer();render();});
});

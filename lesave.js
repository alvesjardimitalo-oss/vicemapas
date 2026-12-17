// Lê o save do jogo (LARP/VODKA) e marca missões, paralelas e conquistas. SÓ LEITURA: quem grava é só o nojogo.js, quando você manda.
// Formato do save: github.com/Aprovei/gta-vi-save-editor e github.com/0x000NULL/gta6-save-editor (MIT).
// Códigos das missões e contadores: github.com/NotHGM/gta6-hash-database (MIT).

// missão do guia -> códigos que o jogo grava em ScriptGameCompletion (basta um)
const SV_M={0:'62131f35',1:'03da4607',2:'5cb7db5c',3:'2d7d2164',4:'e48c934a d244cb70',5:'5ae70594',6:'c8513199',7:'21d03e4f',8:'617a1865',9:'2f494854',10:'e5a812fe 7e930962',11:'0094c57a',12:'07560abe',13:'3aa96629',14:'a4f1724d',15:'fe5bfe97',16:'69342474',17:'30f17e42',18:'10be4c94',19:'420623af',20:'bbbbebf6',21:'1a05c1ab',22:'f59bc26a',23:'3c9b93b4',25:'e5de4b4d',26:'145c5b23',27:'80c53aad',28:'6b92d0ba',32:'43449fd5 d5c39cb8',33:'cc9c15c2',34:'91e56ead',36:'9b42c930',37:'2c9251ad',39:'f7fabd00',40:'23bf8778',41:'44457a80',42:'d1e3e73e',43:'b68ccbec',44:'490f4e0d c90e04b5',45:'07134551',46:'02a29f45',47:'4f235ee9',48:'04914e8d',50:'2be94893',51:'ff79e6ec',52:'ce6ef82c',53:'e0b68a56',54:'5c5386eb',55:'d30cf4ae',56:'75c603d9',58:'1fb50a82',59:'5288aa0f',60:'73bfc775',61:'ee41dcf6',62:'b9f57af0',63:'2b2ca2c9',64:'b5c5cbea',65:'ef2899ea',66:'6bf5fc36',67:'e9816d77',68:'32367abd',69:'0044803f',70:'641c4974',71:'41183694',72:'f8869e20',73:'c78679a8',74:'b8033a30',75:'5184743f',76:'d39f75a7',77:'1b5b1c56',78:'6fb30a0f',79:'6f300b0f',80:'c9bb6db9',81:'87ea06e1',82:'71431e6f',83:'404ec96f',84:'766ee092',85:'125aa80e',86:'0a980553',87:'3d819159',88:'e3b184f3',89:'af46f8c6',90:'360a9f27',91:'10a6af1b',92:'34a82283',93:'5f04e6e1',94:'74367573',95:'dd0de1f0',96:'58ca4532',97:'050f6e37',98:'7acf21d1'};
// sem código próprio conhecido, mas a missão seguinte só existe depois delas
const SV_DEDUZ={24:36,31:34,38:40};
// sem código conhecido: o save não confirma (marca à mão) e não travam a "próxima missão"
const SV_SEM=new Set([29,30,35,49,57]);
// passo da paralela -> códigos (basta um; com + precisa de todos)
const SV_SM={'0-2':'8acced29','3-2':'cb69e1a3','4-1':'8037df2a','4-2':'d1d619dd','5-1':'958c542f 8eac8c4d','6-0':'03cdad54','6-1':'94e786df','6-2':'845ad609','6-3':'408331e8','6-4':'5efd1f79','7-0':'a3bc7019','10-0':'47dc640a','10-1':'3d8b5d44','10-3':'028f9e1c','11-5':'56fa677a','12-2':'e3d0f7e5','12-3':'e8e69f02','12-4':'69804b7d','13-1':'11609837','14-0':'c6a4785b+8b8f432d+900bf652','14-2':'d06a1205','14-3':'cef46b49','14-4':'b16a68e5','15-0':'e6001b17 a21f22b2','15-1':'c8f8c028','15-2':'512baeb5','15-3':'07acfa38+daf120c1','15-4':'612225c1','15-5':'45a85dea','17-0':'d4f31cf4','18-0':'64048fc1','19-0':'c14e510a','19-1':'dfdfe85f','19-2':'143ade4f','19-3':'42c1fe07','23-0':'4a4d3b03'};
const SV_FIM={0:2,3:2,4:2,5:1,6:4,10:3,12:4,13:1,14:4,15:5,17:0,18:0,19:3,23:0},SV_CADEIA=[3,4,6,14,19]; // último passo da linha; linhas em ordem fixa
const SV_LINHA={39:14,40:0,41:6,42:12,43:13}; // conquista -> paralela que precisa terminar

const LeSave=(()=>{
  const HDR=0x170,TAG=32,hex=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
  const CH=hex('76a15074d1daeea87a1d19efac61e8bab3cce5a19658c5f5cb998d2261919eb2'),IV=hex('6370edc3c58aa56eaac4550b68556e06');
  const jo=s=>{let h=0;for(const c of s){h=(h+c.charCodeAt(0))>>>0;h=(h+(h<<10))>>>0;h=(h^(h>>>6))>>>0;}h=(h+(h<<3))>>>0;h=(h^(h>>>11))>>>0;return(h+(h<<15))>>>0;};
  function lz4(s,tam){const o=new Uint8Array(tam);let i=0,p=0;
    while(i<s.length){const t=s[i++];let n=t>>4,b;if(n===15)do{b=s[i++];n+=b;}while(b===255);
      if(p+n>tam)throw Error('save incompleto');o.set(s.subarray(i,i+n),p);p+=n;i+=n;if(i>=s.length)break;
      const off=s[i]|s[i+1]<<8;i+=2;let m=t&15;if(m===15)do{b=s[i++];m+=b;}while(b===255);m+=4;
      if(!off||off>p||p+m>tam)throw Error('save incompleto');for(let k=0;k<m;k++,p++)o[p]=o[p-off];}
    if(p!==tam)throw Error('save incompleto');return o;}
  async function bruto(buf){const d=new DataView(buf),u=new Uint8Array(buf);
    if(buf.byteLength<HDR+TAG+16||d.getUint32(0,false)!==0x41534156)throw Error('não é um save da história');
    const fim=d.getUint32(0x168,true);if(fim>buf.byteLength)throw Error('save incompleto');
    const k=await crypto.subtle.importKey('raw',CH,'AES-CTR',false,['decrypt']);
    const pl=new Uint8Array(await crypto.subtle.decrypt({name:'AES-CTR',counter:IV,length:128},k,u.slice(HDR,fim-TAG)));
    const pad=pl[pl.length-1];if(pad<1||pad>16)throw Error('save incompleto');
    return lz4(pl.subarray(0,pl.length-pad),d.getUint32(0x1C,true)-HDR);}
  async function abre(buf){const tx=new TextDecoder().decode(await bruto(buf)),a=tx.indexOf('{"CodeSaveBlocks":[');
    if(a<0)throw Error('formato desconhecido');return JSON.parse(tx.slice(a).replace(/\0+$/,''));}
  const bloco=(J,sec,raiz,h)=>{for(const b of J[sec]){const x=b[raiz];if(x&&x[h])return x[h];}return null;};
  // resumo do save: códigos concluídos e contadores
  function resumo(J){
    const g=bloco(J,'ScriptSaveBlocks','$0x24d043f2','$0x5299e475'),lista=g&&g['$0x45a134ec']['$0x7ed0c5af'];if(!lista)throw Error('formato desconhecido');
    const fez=new Set(lista.filter(e=>e['$0x56a4ee91']>0).map(e=>e['$0xea0ddfb4'].$data.slice(2)));
    const s=bloco(J,'CodeSaveBlocks','$0x7a47cb05','$0x0635cbd9'),N=new Map();
    if(s){const t=k=>(s[k]&&s[k].$data)||[],nb=t('$0x50983a95'),nq=t('$0x592f1d24'),no=t('$0xe93457ea');
      for(const v of Object.values(s)){if(!v||!v['$0x92f37a48'])continue;const b=v['$0x92f37a48'].$data||[],q=v['$0x4d20ff5b'].$data||[],o=v['$0x46be9d78'].$data||[],w=v['$0x450ce2f0'],x=Array.isArray(w)?w:w.$data||[];
        b.forEach((y,i)=>N.set(nb[y]+'|'+nq[q[i]]+'|'+no[o[i]],x[i]));}}
    const it=bloco(J,'CodeSaveBlocks','$0x7a47cb05','$0xe4fcc5fa'),pegos=new Set();
    for(const k of['$0xbc515b02','$0xa474d047']){const x=it&&it[k];if(!x)continue;const ks=x['$0x2c99b768'].$data||[],fl=x['$0xcab27d5f'].$data||[];
      ks.forEach((h,i)=>{if(fl[i]&1)pegos.add((h>>>0).toString(16).padStart(8,'0'));});}
    const cont=(b,q,o)=>Number(N.get(jo(b)+'|'+(q?jo(q):0)+'|'+(o?jo(o):0x5b5eeffe))||0);
    const local=(b,h,o)=>Number(N.get(jo(b)+'|'+(h?parseInt(h,16):0)+'|'+(o?parseInt(o,16):0x5b5eeffe))||0);
    // onde o personagem estava e o que já está marcado no mapa do jogo (metros do jogo)
    const on=bloco(J,'CodeSaveBlocks','$0x7a47cb05','$0xe528fe31'),e=on&&on['$0x0c928991'],mm=bloco(J,'CodeSaveBlocks','$0x7a47cb05','$0x7dae2735'),ml=mm&&mm['$0x908e0d6f'];
    const xy=p=>p&&isFinite(p.$x)&&isFinite(p.$y)?[512+p.$x/32,512-p.$y/32]:null,dentro=q=>q&&q.every(v=>v>0&&v<1024);
    return {fez,cont,local,pegos,eu:[xy(e)].filter(dentro)[0]||null,marc:(Array.isArray(ml)?ml:[]).map(m=>xy(m['$0x01166164'])).filter(dentro)};}
  // traduz o resumo para os índices do guia
  function traduz({fez,cont,local,pegos,eu,marc}){const r={eu,marc,m:{},s:{},sm:{},a:{},f:{},prog:{},col:{},cartas:{}},tem=c=>c.includes('+')?c.split('+').every(h=>fez.has(h)):c.split(' ').some(h=>fez.has(h));
    const pct=q=>cont('totalprogressmade',q),hist=pct('story');
    for(const i in SV_M)if(tem(SV_M[i]))r.m[i]=true;
    if(hist>=99.999||fez.has('2ce5451c'))r.m[99]=true;
    for(const i in SV_DEDUZ)if(r.m[SV_DEDUZ[i]])r.m[i]=true;
    for(const k in SV_SM)if(tem(SV_SM[k]))r.sm[k]=true;
    if(pct('soldkentontreasures')>=99.999)r.sm['0-0']=true;
    if(pct('huntingsetscompleted')>=99.999)r.sm['7-1']=true;
    if(cont('successfulhits','','compoundkoltbowlingalley')>0)r.sm['9-1']=true;
    for(const j in SV_FIM)if(r.sm[j+'-'+SV_FIM[j]]){r.s[j]=true;if(SV_CADEIA.includes(+j))S[j].m.forEach((x,k)=>r.sm[j+'-'+k]=true);}
    S.forEach((s,j)=>{if(s.m.every((x,k)=>r.sm[j+'-'+k]))r.s[j]=true;});
    for(const h in SV_ROUBO)if(local('robbed',h)>0)r.f[SV_ROUBO[h]]=true;
    for(const h in SV_GANGUE)if(local('ganglocationcleared','',h)>0)r.f[SV_GANGUE[h]]=true;
    const conta=t=>{const l=t.match(/.{8}/g);return [l.filter(h=>pegos.has(h)).length,l.length];};
    for(const k in SV_COL)r.col[k]=conta(SV_COL[k]);for(const k in SV_CARTAS)r.cartas[k]=conta(SV_CARTAS[k]);
    const cheia=([a,b])=>a>=b;
    LOC.forEach(o=>{const c=o.kind==='card'?r.cartas[o.type]:r.col[o.kind];if(c&&cheia(c))r.f[o.id]=true;});
    const lojas=['clothes','weapons','weaponsmods','ammo','armor','vehiclemods','hair','makeup','nails','tattoos','piercings'].reduce((t,q)=>t+cont('lifetimemoneyspent',q),0);
    const gangues=['criminal','finalchapter','guardiabrothers','kingfishers','koltandassociates','lapolillanegra','murabuntagrandem7','pullthetriggeryoungins','san4san'].filter(q=>cont('ganglocationscleared',q)>0).length;
    const c=(i,v,alvo,tipo)=>{r.prog[i]=[v,alvo,tipo];if(v>=alvo-.001)r.a[i]=true;};
    c(1,hist>=99.999?cont('totalprogressmade'):Math.min(99,cont('totalprogressmade')),100,'%');
    c(2,cont('uniquestuntscompleted','totalstunts'),250);c(3,pct('shootingrangegoldmedals'),100,'%');c(4,cont('robbedvaultsunique'),5);
    c(5,S.filter((s,j)=>s.sf&&r.s[j]).length,8);c(6,Object.values(r.cartas).filter(cheia).length,3);c(7,r.col.waink[0],100);c(9,cont('uniqueraceswon'),20);c(12,Math.round(pct('vehiclesdiscovered')*2),100);
    c(14,gangues,9);c(15,cont('lifetimemoneyearned','soldcash'),250000,'$');c(16,pct('droneracesroutescompleted'),100,'%');c(17,lojas,100000,'$');
    c(18,cont('propertiesowned'),11);c(19,cont('numpurchased','vehicleregistration'),10);c(22,cont('uniquemeditations'),18);c(26,cont('challengescompleted'),50);
    A.forEach((a,i)=>{const m=a[5]&&a[5].m;if(!m)return;r.prog[i]=null;if(r.m[M.findIndex(x=>x.n===m)])r.a[i]=true;});
    for(const i in SV_LINHA){r.prog[i]=null;if(r.s[SV_LINHA[i]])r.a[i]=true;}
    r.total=cont('totalprogressmade');r.missoes=Object.keys(r.m).length;return r;}
  return {abre,bruto,CH,IV,resumo,traduz,jo,ler:async b=>traduz(resumo(await abre(b)))};
})();

// ---------- ligação com a pasta do save ----------
const SV={raiz:null,slots:[],chave:'',ult:null,erro:'',timer:0,lendo:false};
const svBD=(modo,f)=>new Promise(ok=>{try{const q=indexedDB.open('gta6save',1);q.onupgradeneeded=()=>q.result.createObjectStore('h');q.onerror=()=>ok(null);
  q.onsuccess=()=>{try{const t=q.result.transaction('h',modo),r=f(t.objectStore('h'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>ok(null);}catch(e){ok(null);}};}catch(e){ok(null);}});
async function svAcha(dir,prof=0,out=[]){ // pastas SARC0000..SARC0015
  if(/^SARC\d{4}~/.test(dir.name)){out.push(dir);return out;}
  if(prof>7||out.length>40)return out;const filhos=[];
  for await(const h of dir.values())if(h.kind==='directory')filhos.push(h);
  const sv=filhos.filter(h=>h.name==='saves');
  for(const h of(sv.length?sv:filhos)){if(/^(storage|logs|cache|shaders|pipelines)$/i.test(h.name))continue;await svAcha(h,prof+1,out);}
  return out;}
async function svUltimo(slot){let v=-1,d=null;for await(const h of slot.values()){const m=h.kind==='directory'&&/^v(\d+)$/.exec(h.name);if(m&&+m[1]>v){v=+m[1];d=h;}}
  if(!d)return null;const f=await(await d.getFileHandle('0')).getFile();return {slot:slot.name.slice(0,8),v,f,t:f.lastModified};}
async function svOlha(forca){
  if(!SV.raiz||SV.lendo||SV.solto)return;SV.lendo=true;
  try{
    if(!SV.slots.length||forca)SV.slots=await svAcha(SV.raiz);
    if(!SV.slots.length)throw Error('não achei save nessa pasta');
    const l=[];for(const s of SV.slots){try{const u=await svUltimo(s);if(u)l.push(u);}catch(e){}}
    if(!l.length)throw Error('o jogo está gravando, tento de novo já');
    SV.lista=l.sort((a,b)=>b.t-a.t);const alvo=l.find(x=>x.slot===ST.svSlot)||l[0],ch=alvo.slot+alvo.v+alvo.t;
    if(ch!==SV.chave||forca||SV.locais!==LOC.length){const r=await LeSave.ler(await alvo.f.arrayBuffer());SV.chave=ch;SV.alvo=alvo;SV.locais=LOC.length;svAplica(r);}
    SV.erro='';
  }catch(e){SV.erro=e.name==='NotAllowedError'?'o navegador pediu permissão de novo':e.message||'não consegui ler';if(e.name==='NotFoundError')SV.slots=[];
    if(e.name==='NotAllowedError'){SV.raiz=null;clearInterval(SV.timer);SV.timer=0;}}
  SV.lendo=false;svPinta();}
// só acrescenta marcas; o que você desmarcar à mão não volta sozinho
function svAplica(r){const primeira=!ST.sv,antes={nx:nextIdx(),col:ST.svCol},sv=ST.sv=Object.assign({m:{},s:{},sm:{},a:{},f:{}},ST.sv),novos=[];
  for(const g of['m','s','sm','a','f'])for(const i in r[g]){if(sv[g][i])continue;sv[g][i]=1;if(!ST[g][i]){ST[g][i]=true;novos.push([g,i]);}}
  if(!ST.a[0]&&A.every((a,i)=>!i||ST.a[i])){ST.a[0]=true;novos.push(['a',0]);}
  ST.svProg=r.prog;ST.svCol=Object.assign({},r.col,r.cartas);SV.ult=r;save();
  if(novos.length){if(novos.some(x=>x[0]==='f'))svRepinta();atualizaMapa();render();if($d.classList.contains('open')&&sel&&sel.t!=='i')refreshDrawer();
    const qt=(g,u,p)=>{const n=novos.filter(x=>x[0]===g).length;return n?`${n} ${n>1?p:u}`:'';};
    if(primeira)svAviso('Marcado pelo save: '+([qt('m','missão','missões'),qt('a','conquista','conquistas'),qt('f','ponto do mapa','pontos do mapa')].filter(Boolean).join(', ')||'histórias paralelas'));}
  else if(tab==='a'||tab==='c')render();
  if(primeira)avPrazos(true);else avisaSave(novos,antes);}
const svRepinta=()=>Object.keys(layers).forEach(k=>setKind(k,true));
function svAviso(t){let e=document.getElementById('svaviso');if(!e){e=document.createElement('div');e.id='svaviso';e.setAttribute('role','status');document.body.append(e);}
  e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),7000);}
// diferença entre o guia e o save, só no que o save consegue confirmar
const SV_PTS=new Set([...Object.values(SV_ROUBO),...Object.values(SV_GANGUE)]);
function svSobra(){const r=SV.ult;if(!r)return{m:[],a:[],s:[],sm:[],f:[]};const le=k=>k in SV_SM||['0-0','7-1','9-1'].includes(k)||SV_CADEIA.includes(+k.split('-')[0]);
  return{m:Object.keys(ST.m).filter(i=>!SV_SEM.has(+i)&&!r.m[i]),a:Object.keys(ST.a).filter(i=>i in r.prog&&!r.a[i]),s:Object.keys(ST.s).filter(j=>j in SV_FIM&&!r.s[j]),sm:Object.keys(ST.sm).filter(k=>le(k)&&!r.sm[k]),f:Object.keys(ST.f).filter(i=>SV_PTS.has(i)&&!r.f[i])};}
function svIgual(){const x=svSobra();localStorage.setItem('gta6guia-antes-save',JSON.stringify(ST));
  x.m.forEach(i=>delete ST.m[i]);x.a.forEach(i=>delete ST.a[i]);x.s.forEach(i=>delete ST.s[i]);x.sm.forEach(i=>delete ST.sm[i]);x.f.forEach(i=>delete ST.f[i]);svRepinta();ST.sv=null;svAplica(SV.ult);save();atualizaMapa();render();refreshDrawer();svPinta();}
function svDesfaz(){const a=localStorage.getItem('gta6guia-antes-save');if(!a)return;const o=JSON.parse(a);ST.m=o.m;ST.a=o.a;ST.s=o.s;ST.sm=o.sm;ST.f=o.f;ST.sv=o.sv;svRepinta();localStorage.removeItem('gta6guia-antes-save');save();atualizaMapa();render();refreshDrawer();svPinta();}
const svNum=([v,a,t])=>t==='%'?`${Math.floor(v)}%`:t==='$'?`US$ ${Math.round(v).toLocaleString('pt-BR')} de ${a.toLocaleString('pt-BR')}`:`${Math.round(v)} de ${a}`;
const colSave=k=>{const c=ST.svCol&&ST.svCol[k];return c?`<small class="csv">save ${c[0]}/${c[1]}</small> `:'';};
const progSave=i=>{const p=ST.svProg&&ST.svProg[i];return p&&!ST.a[i]?` · no seu save: ${svNum(p)}`:'';};

async function svLiga(dir,guarda=true){SV.solto=false;SV.raiz=dir;SV.slots=[];SV.chave='';if(guarda)await svBD('readwrite',o=>o.put(dir,'raiz'));await svOlha(true);
  if(SV.erro==='não achei save nessa pasta'){SV.raiz=null;svPinta();return;}
  clearInterval(SV.timer);SV.timer=setInterval(()=>svOlha(),10000);}
async function svEscolhe(){if(!window.showDirectoryPicker){SV.erro='este navegador não abre pastas; use o Chrome ou o Edge';svPinta();return;}
  try{await svLiga(await showDirectoryPicker({id:'gta6save',mode:'read'}));}catch(e){if(e.name!=='AbortError'){SV.erro=e.message;svPinta();}}}
// celular não abre pastas: lê um arquivo de save avulso
function svArquivo(){const i=document.createElement('input');i.type='file';i.onchange=async()=>{const f=i.files[0];if(!f)return;
  try{const r=await LeSave.ler(await f.arrayBuffer());SV.solto=true;SV.raiz='arquivo';SV.alvo={slot:'arquivo',v:0,t:f.lastModified};SV.lista=[];SV.erro='';svAplica(r);}catch(e){SV.erro='esse arquivo não é um save do jogo';}svPinta();};i.click();}
async function svRetoma(){const h=SV.guardada;if(!h)return svEscolhe();try{if(await h.requestPermission({mode:'read'})==='granted')return svLiga(h,false);SV.erro='sem permissão para ler a pasta';}catch(e){SV.erro=e.message;}svPinta();}
async function svDesliga(){clearInterval(SV.timer);SV.timer=0;SV.solto=false;SV.raiz=SV.guardada=null;SV.ult=null;SV.chave='';SV.erro='';await svBD('readwrite',o=>o.delete('raiz'));svPinta();}

const svHora=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const svNome=s=>s==='arquivo'?'Arquivo do save':s==='SARC0015'?'Salvamento automático':'Save manual '+(+s.slice(4)+1);
const svBt=document.createElement('button');svBt.id='svbt';document.querySelector('#top .acoes').prepend(svBt);
const svD=document.createElement('dialog');svD.id='svd';document.body.append(svD);
svBt.onclick=()=>{svPinta();svD.showModal();};
function svPinta(){if(typeof mjPinta==='function')mjPinta();const on=!!SV.raiz&&!!SV.ult;svBt.classList.toggle('on',on&&!SV.erro);
  svBt.textContent=on?(SV.erro?'Save: relendo':`Save ${svHora(SV.alvo.t).slice(-5)}`):SV.guardada?'Religar meu save':'Ler meu save';
  const r=SV.ult,x=svSobra(),dif=x.m.length+x.a.length+x.s.length+x.sm.length+x.f.length,manual=A.map((a,i)=>i).filter(i=>i&&r&&!(i in r.prog));
  svD.innerHTML=`<button class="fx" data-v="fecha" aria-label="Fechar">×</button><h2>Ler meu save</h2>
   ${SV.erro?`<p class="er">Aviso: ${escK(SV.erro)}.</p>`:''}
   ${!on?`<p>O guia lê o seu save e marca sozinho as missões e conquistas feitas. Ler não altera nada. O save só muda se você usar o botão <b>Marcar no jogo</b>.</p>
     ${!window.showDirectoryPicker?`<p>Este navegador não abre pastas. Escolha o arquivo do save, que se chama <b>0</b> e fica dentro da pasta da versão mais nova, por exemplo <b>SARC0015</b>.</p><p>Mais fácil: no PC, use <b>Salvar backup</b>, mande o arquivo para o celular e use <b>Restaurar backup</b> aqui.</p><button class="pr" data-v="arquivo">Escolher o arquivo</button>`:SV.guardada?`<button class="pr" data-v="retoma">Religar a pasta ${escK(SV.guardada.name)}</button><button data-v="pasta">Escolher outra pasta</button>`
      :`<p>Escolha a pasta de dados do emulador. No VODKA é a pasta <b>VodkaData</b>. Você também pode arrastar a pasta para cá.</p><button class="pr" data-v="pasta">Escolher a pasta</button>`}`
   :`<p><b>${svNome(SV.alvo.slot)}</b>, gravado em ${svHora(SV.alvo.t)}${SV.solto?'':'. Confiro de novo a cada 10 segundos'}.</p>
     <div class="nu3"><div>Missões<b>${r.missoes}</b></div><div>Conquistas<b>${Object.keys(r.a).length}</b></div><div>Pontos do mapa<b>${Object.keys(r.f).length}</b></div><div>Total do jogo<b>${Math.floor(r.total)}%</b></div></div>
     <details><summary>Colecionáveis no seu save</summary><ul class="cl">${Object.entries(r.col).map(([k,c])=>`<li>${escK(KPT[k]||k)}<b>${c[0]} de ${c[1]}</b></li>`).join('')}<li>Coleções de cartas<b>${Object.values(r.cartas).reduce((t,c)=>t+c[0],0)} de 480</b></li></ul><p>O save diz quantos você pegou, mas não em qual ponto do mapa. Quando uma coleção fecha, o guia marca todos os pontos dela.</p></details>
     ${SV.solto?'':`<label>Qual save usar <select><option value="">Sempre o mais recente</option>${SV.lista.slice().sort((a,b)=>a.slot<b.slot?-1:1).map(l=>`<option value="${l.slot}" ${ST.svSlot===l.slot?'selected':''}>${svNome(l.slot)}, ${svHora(l.t)}</option>`).join('')}</select></label>`}
     ${dif?`<p class="er">O guia tem marcas que não estão neste save: ${x.m.length} em missões, ${x.a.length} em conquistas, ${x.sm.length} em paralelas e ${x.f.length} no mapa.</p><button class="pr" data-v="igual">Deixar igual ao save</button>`:''}
     <details><summary>O que o save não confirma</summary><p>O jogo não grava a lista de conquistas no save. O guia calcula pelos contadores. Estas você marca à mão:</p><p>${manual.map(i=>escK(A[i][0])).join(', ')}.</p><p>Missões: ${[...SV_SEM].map(i=>escK(tituloM(i))).join(', ')}.</p></details>
     ${SV.solto?'<button data-v="arquivo">Ler outro arquivo</button>':'<button data-v="pasta">Trocar de pasta</button>'}<button data-v="desliga">Desligar</button>`}
   ${localStorage.getItem('gta6guia-antes-save')?'<button data-v="desfaz">Desfazer "igual ao save"</button>':''}`;}
svD.onclick=e=>{if(e.target===svD)return svD.close();const v=e.target.dataset&&e.target.dataset.v;if(v)({fecha:()=>svD.close(),pasta:svEscolhe,arquivo:svArquivo,retoma:svRetoma,desliga:svDesliga,igual:svIgual,desfaz:svDesfaz})[v]();};
svD.onchange=e=>{if(e.target.tagName==='SELECT'){ST.svSlot=e.target.value;SV.chave='';svOlha();}};
svD.addEventListener('keydown',e=>e.stopPropagation());
svD.ondragover=e=>e.preventDefault();
svD.ondrop=async e=>{e.preventDefault();const it=[...e.dataTransfer.items][0];const h=it&&it.getAsFileSystemHandle&&await it.getAsFileSystemHandle();
  if(h&&h.kind==='directory')svLiga(h);else{SV.erro='arraste a pasta, não um arquivo';svPinta();}};
svPinta();
svBD('readonly',o=>o.get('raiz')).then(async h=>{if(!h)return;SV.guardada=h;let p='prompt';try{p=await h.queryPermission({mode:'read'});}catch(e){}if(p==='granted')svLiga(h,false);else svPinta();});

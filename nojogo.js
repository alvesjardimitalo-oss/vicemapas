// Marcar no jogo: leva pontos do guia para o mapa do GTA, gravando no save. Só grava quando você clica em enviar, com backup antes.
// Compactação e regras do arquivo: github.com/Aprovei/gta-vi-save-editor e github.com/0x000NULL/gta6-save-editor (MIT).
const MJ_MAX=10;

const GravaSave=(()=>{
  const HDR=0x170,TAG=32,lat=new TextDecoder('latin1');
  const IN=[0x4710EAAA,0x037CCC2C,0x6F0951E4,0xF47E5CAB,0x4336B48A,0xD406CCBD,0xFFB06142,0x3AB12B69],OUT=[0x249F1D72,0x38AF7FB4,0xFB751A8B,0x18CC9974,0x1983CA88,0x9600194A,0x1F423665,0x81B17751];
  // constantes do SHA-256: parte fracionária da raiz cúbica dos 64 primeiros primos
  const K=(()=>{const o=[];for(let n=2;o.length<64;n++){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break;}
    if(!p)continue;const alvo=BigInt(n)<<96n;let a=0n,b=1n<<36n;while(b-a>1n){const m=(a+b)>>1n;if(m*m*m<=alvo)a=m;else b=m;}o.push(Number(a&0xffffffffn));}return o;})();
  function sha(ini,msg){const st=Int32Array.from(ini),n=msg.length,tot=64+n,p=new Uint8Array(Math.ceil((n+9)/64)*64),d=new DataView(p.buffer),w=new Int32Array(64),ro=(x,k)=>(x>>>k)|(x<<(32-k));
    p.set(msg);p[n]=0x80;d.setUint32(p.length-8,Math.floor(tot/0x20000000));d.setUint32(p.length-4,(tot*8)>>>0);
    for(let q=0;q<p.length;q+=64){for(let i=0;i<16;i++)w[i]=d.getInt32(q+4*i);
      for(let i=16;i<64;i++){const x=w[i-15],y=w[i-2];w[i]=w[i-16]+(ro(x,7)^ro(x,18)^(x>>>3))+w[i-7]+(ro(y,17)^ro(y,19)^(y>>>10));}
      let[a,b,c,e0,e,f,g,h]=st;
      for(let i=0;i<64;i++){const t1=(h+(ro(e,6)^ro(e,11)^ro(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0,t2=((ro(a,2)^ro(a,13)^ro(a,22))+((a&b)^(a&c)^(b&c)))|0;h=g;g=f;f=e;e=(e0+t1)|0;e0=c;c=b;b=a;a=(t1+t2)|0;}
      [a,b,c,e0,e,f,g,h].forEach((v,i)=>st[i]+=v);}
    const r=new Uint8Array(32),v=new DataView(r.buffer);st.forEach((x,i)=>v.setInt32(4*i,x));return r;}
  const selo=m=>sha(OUT,sha(IN,m));
  function joaat(u,h=0,a=0,b=u.length){for(let i=a;i<b;i++){h=(h+((u[i]<<24)>>24))>>>0;h=(h+(h<<10))>>>0;h=(h^(h>>>6))>>>0;}h=(h+(h<<3))>>>0;h=(h^(h>>>11))>>>0;return(h+(h<<15))>>>0;}
  const somaCab=b0=>{const h=b0.slice(0,HDR);new DataView(h.buffer).setUint32(0x160,0,true);return joaat(h,0x4bf672ed);};
  const soma1=b1=>[[0x10,0x18],[0x24,0x124],[0x18,0x1c],[0x1c,0x20],[0x20,0x24],[8,0xc]].reduce((h,[a,b])=>joaat(b1,h,a,b),0);
  function aperta(s){const n=s.length,o=new Uint8Array(n+Math.ceil(n/255)+16),tab=new Int32Array(65536).fill(-1),r32=i=>(s[i]|s[i+1]<<8|s[i+2]<<16|s[i+3]<<24)>>>0;let k=0,anc=0,i=0;
    const tam=v=>{while(v>=255){o[k++]=255;v-=255;}o[k++]=v;};
    const poe=(a,b,off,ml)=>{const l=b-a,t=k++;o[t]=(Math.min(l,15)<<4)|(ml?Math.min(ml-4,15):0);if(l>=15)tam(l-15);o.set(s.subarray(a,b),k);k+=l;if(!ml)return;o[k++]=off&255;o[k++]=off>>>8;if(ml-4>=15)tam(ml-19);};
    while(i<n-12){const v=r32(i),h=Math.imul(v,2654435761)>>>16,r=tab[h];tab[h]=i;
      if(r>=0&&i-r<65536&&r32(r)===v){let m=4;while(i+m<n-5&&s[r+m]===s[i+m])m++;poe(anc,i,i-r,m);i+=m;anc=i;}else i++;}
    poe(anc,n,0,0);return o.slice(0,k);}
  const igual=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
  const confere=(b0,b1)=>{const d=new DataView(b0.buffer,b0.byteOffset),e=new DataView(b1.buffer,b1.byteOffset),fim=d.getUint32(0x168,true);
    return fim===b0.length&&d.getUint32(0x160,true)===somaCab(b0)&&igual(selo(b0.subarray(0,fim-TAG)),b0.subarray(fim-TAG))&&e.getUint32(4,true)===b0.length&&e.getUint32(8,true)===joaat(b0)&&e.getUint32(0xc,true)===soma1(b1);};
  // troca só a lista de marcadores; o resto do save fica byte a byte igual
  async function marca(b0,b1,muda){
    if(!confere(b0,b1))throw Error('esse save não passou na conferência, não mexi nele');
    const raw=await LeSave.bruto(b0.slice().buffer),rd=new DataView(raw.buffer,raw.byteOffset),tx=lat.decode(raw),ch='"$0x908e0d6f":';
    const p=tx.indexOf(ch);if(tx.slice(0,4)!=='JSAV'||rd.getUint32(4,true)!==3||p<0||tx.indexOf(ch,p+1)>=0)throw Error('não achei a lista de marcadores nesse save');
    const a=tx.indexOf('[',p);let z=a,n=0;do{const c=tx[z++];if(c==='[')n++;else if(c===']')n--;else if(c===undefined)throw Error('formato desconhecido');}while(n);
    if(a!==p+ch.length)throw Error('formato desconhecido');
    const antes=JSON.parse(tx.slice(a,z)),depois=muda(antes),novo=new TextEncoder().encode(JSON.stringify(depois)),dif=novo.length-(z-a);
    let fim=raw.length;while(raw[fim-1]===0)fim--;
    const corpo=fim+dif,r2=new Uint8Array(corpo+16-corpo%16);r2.set(raw.subarray(0,a));r2.set(novo,a);r2.set(raw.subarray(z,fim),a+novo.length);
    const v=new DataView(r2.buffer),q=rd.getUint32(8,true)+rd.getUint32(12,true);let donos=0;
    for(let i=0;i<q;i++){const o=16+20*i,off=rd.getUint32(o+12,true),tm=rd.getUint32(o+16,true);if(off>=z)v.setUint32(o+12,off+dif,true);else if(off<=a&&off+tm>=z){v.setUint32(o+16,tm+dif,true);donos++;}else if(off+tm>a)throw Error('formato desconhecido');}
    if(donos!==1)throw Error('formato desconhecido');
    const cp=aperta(r2),pad=16-cp.length%16,pl=new Uint8Array(cp.length+pad).fill(pad);pl.set(cp);
    const k=await crypto.subtle.importKey('raw',LeSave.CH,'AES-CTR',false,['encrypt']),cif=new Uint8Array(await crypto.subtle.encrypt({name:'AES-CTR',counter:LeSave.IV,length:128},k,pl));
    const n0=new Uint8Array(HDR+cif.length+TAG),d=new DataView(n0.buffer);n0.set(b0.subarray(0,HDR));n0.set(cif,HDR);
    d.setUint32(0x18,HDR+cp.length,true);d.setUint32(0x1c,HDR+r2.length,true);d.setUint32(0x168,n0.length,true);d.setUint32(0x160,somaCab(n0),true);n0.set(selo(n0.subarray(0,n0.length-TAG)),n0.length-TAG);
    const n1=b1.slice(),e=new DataView(n1.buffer);e.setUint32(4,n0.length,true);e.setUint32(0x1c,HDR+cp.length,true);e.setUint32(0x20,HDR+r2.length,true);e.setUint32(8,joaat(n0),true);e.setUint32(0xc,soma1(n1),true);
    // relê o que montou e compara com o original
    const A=await LeSave.abre(b0.slice().buffer),B=await LeSave.abre(n0.slice().buffer),lista=J=>J.CodeSaveBlocks.map(b=>b['$0x7a47cb05']).find(x=>x&&x['$0x7dae2735'])['$0x7dae2735'];
    if(JSON.stringify(lista(B)['$0x908e0d6f'])!==JSON.stringify(depois))throw Error('a conferência falhou, nada foi gravado');
    lista(B)['$0x908e0d6f']=lista(A)['$0x908e0d6f'];if(JSON.stringify(A)!==JSON.stringify(B)||!confere(n0,n1))throw Error('a conferência falhou, nada foi gravado');
    return {b0:n0,b1:n1,antes,depois};}
  return {marca,confere,igual};
})();

// ---------- pontos escolhidos no guia ----------
const mjL=()=>ST.mj||(ST.mj=[]),mjPerto=(p,q,d=.35)=>Math.hypot(p[0]-q[0],p[1]-q[1])<d;
const mjCamada=L.layerGroup();let mjEst='',mjTela='';
const mjAcha=p=>mjL().findIndex(o=>mjPerto([o.x,o.y],p));
window.mjTroca=(x,y,n)=>{const l=mjL(),k=mjAcha([x,y]);if(k>=0){l.splice(k,1);svAviso('Tirado da lista');}
  else if(l.length>=MJ_MAX)return svAviso(`O limite é de ${MJ_MAX} pontos`);else{l.push({x,y,n});svAviso('Na lista para o jogo');}
  persist();Mapa.fechaCartao();mjPinta();};
function mjPinta(){const l=mjL(),r=SV.ult,eu=r&&r.eu,mc=(r&&r.marc||[]).filter((p,i,a)=>mjAcha(p)<0&&a.findIndex(q=>mjPerto(p,q))===i);
  const ch=JSON.stringify([l,eu,mc]);mjBt.textContent=l.length?`Marcar no jogo (${l.length})`:'Marcar no jogo';mjBotao();if(mjD.open)mjJanela();if(body.classList.contains('lista')&&tab==='j'&&ch+SV.chave!==mjTela){mjTela=ch+SV.chave;render();}if(ch===mjEst)return;mjEst=ch;mjCamada.clearLayers();
  const poe=(p,cls,ic,t,fn)=>L.marker(ll(...p),{icon:L.divIcon({className:'mj '+cls,html:`<span>${ic}</span>`}),zIndexOffset:8,title:t}).addTo(mjCamada).on('click',fn);
  mc.forEach(p=>poe(p,'mjg','','Marcado no mapa do jogo',()=>Mapa.cartao(ll(...p),'<div class="pop mjp"><b>Marcado no mapa do jogo</b><p>Este ponto já está no seu save.</p></div>')));
  l.forEach(o=>poe([o.x,o.y],'mjn','','Para o jogo: '+o.n,()=>Mapa.cartao(ll(o.x,o.y),mjCartao(o.x,o.y,o.n))));
  if(eu)poe(eu,'mje','','Onde você salvou',()=>Mapa.cartao(ll(...eu),`<div class="pop mjp"><b>Você estava aqui</b><p>Posição no save de ${svHora(SV.alvo.t)}. Muda a cada salvamento do jogo.</p></div>`));}
const mjCartao=(x,y,n)=>`<div class="pop mjp"><b>${escK(n)}</b><button data-mj="${x},${y}" data-n="${escK(n)}">${mjAcha([x,y])>=0?'Tirar da lista do jogo':'Marcar no jogo'}</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mj]');if(!b)return;const[x,y]=b.dataset.mj.split(',').map(Number);mjTroca(x,y,b.dataset.n);});
// botão direito no mapa (ou toque longo no Android): marca qualquer lugar
Mapa.gl.on('contextmenu',e=>{const[x,y]=Mapa.inv(e.lngLat);if(x>0&&y>0&&x<1024&&y<1024)Mapa.cartao(ll(x,y),mjCartao(+x.toFixed(3),+y.toFixed(3),'Ponto no mapa'));});
// botão na ficha de missão, história, lugar e item
let mjFicha=null;const mjCab=setHead;
setHead=function(p,k,t,...r){mjCab(p,k,t,...r);mjFicha=Array.isArray(p)&&isFinite(p[0])?{x:+(+p[0]).toFixed(3),y:+(+p[1]).toFixed(3),n:String(t)}:null;mjBotao();};
function mjBotao(){let b=$dh.querySelector('.mjb');if(!mjFicha){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.className='mjb';$dh.append(b);}
  const o=mjFicha;b.dataset.mj=o.x+','+o.y;b.dataset.n=o.n;b.textContent=mjAcha([o.x,o.y])>=0?'Tirar da lista':'Marcar no jogo';}

// ---------- envio para o save ----------
const mjBt=document.createElement('button');mjBt.id='mjbt';svBt.after(mjBt);
const mjD=document.createElement('dialog');mjD.id='mjd';mjD.className='svd';document.body.append(mjD);
let mjMsg='',mjOcup=false;mjBt.onclick=()=>{mjMsg='';mjJanela();mjD.showModal();};
const mjLe=async(d,n)=>new Uint8Array(await(await(await d.getFileHandle(n)).getFile()).arrayBuffer());
async function mjEscreve(d,n,u){const w=await(await d.getFileHandle(n,{create:true})).createWritable();await w.write(u);await w.close();if(!GravaSave.igual(await mjLe(d,n),u))throw Error('o arquivo gravado não bate');}
async function mjPronto(){ // permissão, jogo fechado e versão mais nova do save
  if(await SV.raiz.requestPermission({mode:'readwrite'})!=='granted')throw Error('sem permissão para gravar na pasta');
  const s=SV.slots.find(x=>x.name.startsWith(SV.alvo.slot)),cam=s&&await SV.raiz.resolve(s);
  if(!cam||!cam.includes('saves'))throw Error('escolha a pasta VodkaData inteira em "Ler meu save" e tente de novo');
  try{await(await SV.raiz.getDirectoryHandle('logs')).getFileHandle('play.log.err');throw Error('o jogo parece aberto. Feche e tente de novo');}catch(e){if(e.name!=='NotFoundError')throw e;}
  let v=-1,dir=null;for await(const h of s.values()){const m=h.kind==='directory'&&/^v(\d+)$/.exec(h.name);if(m&&+m[1]>v){v=+m[1];dir=h;}}
  if(v!==SV.alvo.v)throw Error('o jogo acabou de salvar. Espere uns segundos e tente de novo');
  return {s,v,dir};}
async function mjGrava(dir,b0,b1,v0,v1){try{await mjEscreve(dir,'0',b0);await mjEscreve(dir,'1',b1);}catch(e){await mjEscreve(dir,'0',v0);await mjEscreve(dir,'1',v1);throw Error('não consegui gravar e voltei o save como estava: '+e.message);}}
const mjSha=async u=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',u))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function mjEnvia(){const{s,v,dir}=await mjPronto(),b0=await mjLe(dir,'0'),b1=await mjLe(dir,'1'),antigos=ST.mjfoi||[],l=mjL().map(o=>[(o.x-512)*32,(512-o.y)*32]);
  // tira os que o guia mandou antes, mantém os que você marcou no próprio jogo
  const g=await GravaSave.marca(b0,b1,lista=>[...lista.filter(m=>!antigos.some(p=>Math.hypot(m['$0x01166164'].$x-p[0],m['$0x01166164'].$y-p[1])<1)),
    ...l.map(([x,y])=>({'$0x01166164':{$x:+x.toFixed(3),$y:+y.toFixed(3),$z:5.5},'$0xfa037334':2013716645,'$0xa9473ab4':0}))]);
  const d=new Date(),p2=x=>String(x).padStart(2,'0'),nome=`${s.name.slice(0,8)}-v${v}-${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
  const bk=await(await SV.raiz.getDirectoryHandle('guia-backup',{create:true})).getDirectoryHandle(nome,{create:true});await mjEscreve(bk,'0',b0);await mjEscreve(bk,'1',b1);
  await mjPronto();await mjGrava(dir,g.b0,g.b1,b0,b1);
  ST.mjult={nome,slot:s.name,v,sha:await mjSha(g.b0),foi:antigos};ST.mjfoi=l;persist();
  return `Pronto: ${l.length} ${l.length===1?'ponto gravado':'pontos gravados'} no ${svNome(s.name.slice(0,8)).toLowerCase()}. Abra o jogo, carregue esse save e olhe o mapa. O backup ficou em guia-backup/${nome}.`;}
async function mjVolta(){const u=ST.mjult,{s,v,dir}=await mjPronto();if(!u||u.slot!==s.name||u.v!==v||await mjSha(await mjLe(dir,'0'))!==u.sha)throw Error('o jogo já salvou por cima. Voltar agora apagaria seu progresso, então não mexi. O backup continua guardado em guia-backup');
  const bk=await(await SV.raiz.getDirectoryHandle('guia-backup')).getDirectoryHandle(u.nome),b0=await mjLe(bk,'0'),b1=await mjLe(bk,'1');if(!GravaSave.confere(b0,b1))throw Error('o backup não passou na conferência');
  await mjGrava(dir,b0,b1,await mjLe(dir,'0'),await mjLe(dir,'1'));ST.mjfoi=u.foi;delete ST.mjult;persist();return 'Save de volta como estava antes do envio.';}
async function mjFaz(f){if(mjOcup)return;mjOcup=true;mjMsg='Trabalhando no save, não feche esta página.';mjJanela();try{mjMsg=await f();SV.chave='';}catch(e){mjMsg='Não deu: '+(e.message||e)+'.';}mjOcup=false;mjJanela();svOlha(true);}
function mjJanela(){const l=mjL(),pc=!!window.showDirectoryPicker,lig=!!SV.raiz&&!SV.solto&&!!SV.alvo,u=ST.mjult,ok=mjD.querySelector('#mjok')?.checked;
  mjD.innerHTML=`<button class="fx" data-v="fecha" aria-label="Fechar">×</button><h2>Marcar no jogo</h2>${mjMsg?`<p class="er" role="status">${escK(mjMsg)}</p>`:''}
   ${l.length?`<ul class="mjl">${l.map((o,i)=>`<li><button class="lg" data-ver="${i}">${escK(o.n)}</button><button data-tira="${i}" aria-label="Tirar ${escK(o.n)}">Tirar</button></li>`).join('')}</ul>`
     :`<p>Abra uma missão ou um item e toque em <b>Marcar no jogo</b>. No PC, o botão direito no mapa marca qualquer lugar.</p>`}
   ${!pc?'<p>O envio só funciona no PC, com Chrome ou Edge. A lista feita aqui fica neste aparelho. Para levar ao PC, use <b>Salvar backup</b>.</p>'
    :!lig?'<p>Para enviar, ligue primeiro a pasta do save.</p><button class="pr" data-v="liga">Ligar meu save</button>'
    :`<p>Vai para: <b>${svNome(SV.alvo.slot)}</b>, gravado em ${svHora(SV.alvo.t)}. Os pontos aparecem quando você abrir o jogo e carregar esse save, não na hora.</p>
      <p class="er">Em teste: o arquivo é conferido e tem backup, mas ainda não vimos esses pontos dentro do jogo.</p>
      <label class="mjc"><input type="checkbox" id="mjok" ${ok?'checked':''}> O jogo está fechado</label>
      <button class="pr" data-v="envia" ${!ok||mjOcup||(!l.length&&!(ST.mjfoi||[]).length)?'disabled':''}>${l.length?'Gravar no save':'Tirar meus pontos do save'}</button>
      ${u?`<button data-v="volta" ${!ok||mjOcup?'disabled':''}>Desfazer o último envio</button>`:''}`}
   ${l.length?'<button data-v="limpa">Limpar a lista</button>':''}`;}
mjD.onclick=e=>{if(e.target===mjD)return mjD.close();const d=e.target.dataset||{},l=mjL();
  if(d.tira){l.splice(+d.tira,1);persist();mjPinta();}else if(d.ver){const o=l[+d.ver];mjD.close();map.flyTo(ll(o.x,o.y),5);}
  else if(d.v)({fecha:()=>mjD.close(),liga:()=>{mjD.close();svBt.click();},limpa:()=>{ST.mj=[];persist();mjPinta();},envia:()=>mjFaz(mjEnvia),volta:()=>mjFaz(mjVolta)})[d.v]();};
mjD.onchange=e=>{if(e.target.id==='mjok')mjJanela();};mjD.addEventListener('keydown',e=>e.stopPropagation());
mjPinta();

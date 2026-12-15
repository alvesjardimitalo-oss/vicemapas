// Motor do mapa da pausa: MapLibre (câmera 2D/3D), peças do mapa repintadas com as cores do jogo e prédios em 3D.
// O mundo do guia (0..1024, 1 unidade = 32 m) fica num pedaço pequeno perto do equador para a escala ser constante.
const Mapa=(()=>{
  // Safari antigo (antes do 16.4) não tem OffscreenCanvas: usa um canvas comum
  const SEMOFF=typeof OffscreenCanvas==='undefined';if(SEMOFF)window.OffscreenCanvas=function(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  const LEVE=CEL.matches||matchMedia('(pointer:coarse)').matches,GUARDA=LEVE?48:420; // celular: menos memória e mapa em 2D até a pessoa pedir 3D
  const Z0=11,ESC=39135.76/32768; // zoom do guia + 11 = zoom do MapLibre; metros do jogo -> metros do mapa
  // peças do mapa da pausa (gtadb.org, CC BY 4.0), copiadas do repositório do projeto no GitHub, numa versão fixa
  const RAWT='https://raw.githubusercontent.com/rolux/gtadb.org/b1dcf103283475a78c4eabff15eb7718c4d3e0bc/maps/tiles/6/day/',ZM=6;
  const FX={0:[[0,0],[3,3]],1:[[1,1],[6,6]],2:[[2,2],[12,12]],3:[[5,5],[25,24]],4:[[10,10],[51,49]],5:[[20,20],[103,99]],6:[[40,40],[207,199]]};
  const ll=(x,y)=>{const mx=(512+x/1024)/1024,my=(512+y/1024)/1024;
    return {lng:mx*360-180,lat:Math.atan(Math.sinh(Math.PI*(1-2*my)))*180/Math.PI,u:[x,y]};};
  const inv=p=>{const mx=(p.lng+180)/360,s=Math.sin(p.lat*Math.PI/180),my=.5-Math.log((1+s)/(1-s))/(4*Math.PI);return [(mx*1024-512)*1024,(my*1024-512)*1024];};

  // ---------- cores ----------
  // classes: 0 mar fundo, 1 mar, 2 raso, 3 chão, 4 prédio, 5 rua, 6 verde, 7 faixa da estrada e areia, 8 estrada, 9 lote
  // cores medidas na tela de pausa do jogo: PERTO com a rua visível, LONGE com o mapa aberto (mar liso, sem prédios)
  const PERTO={day:[[42,133,163],[52,147,176],[78,164,190],[174,181,189],[168,184,206],[208,208,219],[112,160,128],[212,200,161],[216,221,211],[187,187,197]],
    night:[[17,42,72],[22,54,86],[34,78,108],[54,52,86],[74,74,116],[112,108,148],[42,80,78],[122,108,92],[138,134,158],[66,62,98]]};
  const LONGE={day:[[80,172,199],[80,172,199],[80,172,199],[173,179,187],[169,177,188],[208,211,217],[103,152,119],[213,201,162],[214,217,214],[176,181,189]],
    night:[[24,62,96],[24,62,96],[24,62,96],[56,54,88],[60,58,94],[116,112,150],[40,78,74],[124,110,94],[132,128,156],[60,57,92]]};
  const cores=(est,z)=>{const t=z<=2?1:z===3?.55:0;const e=est.slice(0,-2)==='day'?'day':'night',P=PERTO[e].slice();if(est.endsWith('3d')&&z>3)P[4]=P[3];return P.map((c,k)=>c.map((v,i)=>Math.round(v+(LONGE[e][k][i]-v)*t)));};
  const MED=[118,136,142,164,186,208,124,206,214,176]; // claridade média de cada classe na peça original
  function classe(r,g,b){const br=b-r;
    if(br>58)return r<57?b<170?0:1:2;
    if(g-b>7&&g-r>12)return 6;
    if(r>194&&b-g<4&&br<9&&(br>-17||(r>213&&br>-29)))return 8;
    if(r>178&&br<-9)return 7;
    if(r>173&&r<201&&g-r<6&&g-r>-6&&br>2&&br<17)return 9;
    if(r>178&&br<21&&g-r<9)return 5;
    if(br>20&&g-r>5&&b-g>5&&b-g<37&&r>96)return 4;
    return g-b>2&&g-r>4&&r<170?6:3;}
  const chave=()=>estilo+(tresD?'3d':'2d'),fundo=e=>`rgb(${cores(e+'2d',0)[0]})`;

  // ---------- peças ----------
  // guarda cada peça no navegador: da segunda vez em diante o mapa abre na hora, mesmo sem internet
  const BD=new Promise(ok=>{try{const q=indexedDB.open('gta6mapa',1);q.onupgradeneeded=()=>q.result.createObjectStore('pecas');q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null);}catch(e){ok(null);}});
  const pede=f=>new Promise(ok=>{const q=f();q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null);});
  const buscando=new Map();
  function busca(z,x,y){const k=`${z}/${x}/${y}`;if(buscando.has(k))return buscando.get(k);
    const p=(async()=>{const bd=await BD;if(bd){const a=await pede(()=>bd.transaction('pecas').objectStore('pecas').get(k));if(a)return a;}
      for(let i=0;i<3;i++)try{const q=await fetch(`${RAWT}${z}/${z},${y},${x}.jpg`);if(q.status===404)return null;if(!q.ok)throw 0;const a=await q.arrayBuffer();if(bd)try{bd.transaction('pecas','readwrite').objectStore('pecas').put(a,k);}catch(e){}return a;}catch(e){await new Promise(r=>setTimeout(r,400*(i+1)));}
      throw new Error('peça '+k);})().finally(()=>setTimeout(()=>buscando.delete(k),5000));buscando.set(k,p);return p;}
  const cache=new Map();
  function peca(z,x,y){const k=`${z}/${x}/${y}`;if(cache.has(k))return cache.get(k);
    const r=FX[z];let p;
    if(!r||x<r[0][0]||x>r[1][0]||y<r[0][1]||y>r[1][1])p=Promise.resolve(null);
    else p=busca(z,x,y).then(b=>b&&createImageBitmap(new Blob([b]))).then(im=>{if(!im)return null;
      const c=new OffscreenCanvas(256,256).getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,256,256);return c.getImageData(0,0,256,256).data;}).catch(()=>{cache.delete(k);return null;});
    cache.set(k,p);if(cache.size>GUARDA)cache.delete(cache.keys().next().value);return p;}
  // recorte de classes com margem m (px) em volta: junta as peças vizinhas para a borda não falhar
  async function classes(z,px,py,n,m,suave){const N=n+2*m,c=new Uint8Array(N*N),cr=new Uint8Array(N*N*3),lu=new Uint8Array(N*N),x0=px-m,y0=py-m;
    const ts=[];for(let a=Math.floor(x0/256);a<=Math.floor((x0+N-1)/256);a++)for(let b=Math.floor(y0/256);b<=Math.floor((y0+N-1)/256);b++)ts.push([a,b,peca(z,a,b)]);
    let tem=false;for(const[a,b,p]of ts){const d=await p;if(d)tem=true;const i0=Math.max(x0,a*256),i1=Math.min(x0+N,a*256+256),j0=Math.max(y0,b*256),j1=Math.min(y0+N,b*256+256);
      for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const k=((j-b*256)*256+i-a*256)*4;const q=(j-y0)*N+i-x0;if(d){cr[q*3]=d[k];cr[q*3+1]=d[k+1];cr[q*3+2]=d[k+2];c[q]=classe(d[k],d[k+1],d[k+2]);lu[q]=(d[k]*3+d[k+1]*4+d[k+2])>>3;}else lu[q]=118;}}
    if(!tem)return null;
    // a mistura de mar com areia dá o mesmo lilás do telhado: tira essas falsas casas da beira d'água
    // o verde-claro também aparece falso entre a estrada amarela e a calçada: fica a classe que mais cerca o ponto
    const media=(q,R,ok)=>{const x=q%N,y=q/N|0;let a=0,b=0,g=0,n=0;for(let j=Math.max(0,y-R);j<=Math.min(N-1,y+R);j++)for(let i=Math.max(0,x-R);i<=Math.min(N-1,x+R);i++){const w=j*N+i;if(ok(w)){a+=cr[w*3];g+=cr[w*3+1];b+=cr[w*3+2];n++;}}return n?[a/n,g/n,b/n,n]:null;};
    // mar e lote são tons vizinhos: decide pela média em volta, sem o ruído da imagem
    if(z>=4){const e=c.slice(),beira=q=>{const x=q%N,y=q/N|0;for(const w of[x>0?q-1:q,x<N-1?q+1:q,y>0?q-N:q,y<N-1?q+N:q,x>0&&y>0?q-N-1:q,x<N-1&&y<N-1?q+N+1:q])if(e[w]===5||e[w]===8||e[w]===7||e[w]===4)return 1;return 0;},fr=new Uint8Array(N*N);
      for(let q=0;q<N*N;q++)if(e[q]===3||e[q]===9)fr[q]=beira(q);
      const solo=w=>(e[w]===3||e[w]===9)&&!fr[w],agua=w=>e[w]<3,R=z>=6?3:2;
      for(let q=0;q<N*N;q++){if(e[q]<3){const p=media(q,z>=6?2:1,agua);c[q]=p[0]<57?p[2]<170?0:1:2;}
        else if(e[q]===3||e[q]===9){const p=media(q,R,solo);c[q]=p&&p[3]>2&&(p[0]*3+p[1]*4+p[2])/8>176?9:3;}}}
    let o=c;for(let v=0;v<2;v++){const e=o,s=e.slice(),n=new Uint8Array(10);for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i,q0=e[k];if(q0!==4&&q0!==6)continue;n.fill(0);
      for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)n[e[k+a*N+b]]++;const ag=n[0]+n[1]+n[2];
      if(q0===4?(n[4]<4||(ag&&n[4]<6)):(n[6]<6&&(n[7]||n[5]||n[8]||n[6]<3))){let m=-1,w=3;for(let x=0;x<10;x++)if(x!==q0&&n[x]>m&&!(q0===4&&x<3)){m=n[x];w=x;}s[k]=m?w:3;}}o=s;}
    // prédio de verdade tem miolo: some com os riscos finos e pontinhos que sobram na beira d'água
    const r=z>=6?2:1,mi=new Uint8Array(N*N),s=o.slice();for(let j=r;j<N-r;j++)for(let i=r;i<N-r;i++){const k=j*N+i;if(o[k]!==4)continue;let t=1;for(let a=-r;a<=r&&t;a++)for(let b=-r;b<=r;b++)if(o[k+a*N+b]!==4){t=0;break;}mi[k]=t;}
    const R=r+1;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(o[k]!==4||j<R||i<R||j>=N-R||i>=N-R)continue;let t=0;for(let a=-R;a<=R&&!t;a++)for(let b=-R;b<=R;b++)if(mi[k+a*N+b]){t=1;break;}if(!t)s[k]=3;}
    limpa(s,lu,N,z);if(!suave)return {c:s,N,lu};
    // na beira entre duas cores, a mistura do ponto diz onde a linha passa de verdade, mais fino que um ponto da imagem
    const c2=new Uint8Array(N*N),pe=new Float32Array(N*N).fill(1),bo=new Uint8Array(N*N);for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const q=j*N+i,k=s[q];if(s[q-1]!==k||s[q+1]!==k||s[q-N]!==k||s[q+N]!==k)bo[q]=1;}
    for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const q=j*N+i;if(!bo[q])continue;const k=s[q];let w=-1,nv=0;for(const v of[q-1,q+1,q-N,q+N,q-N-1,q-N+1,q+N-1,q+N+1]){if(s[v]===k)continue;let n=0;for(const u of[q-1,q+1,q-N,q+N,q-N-1,q-N+1,q+N-1,q+N+1])if(s[u]===s[v])n++;if(n>nv){nv=n;w=s[v];}}
      c2[q]=w;const A=media(q,3,u=>s[u]===k&&!bo[u])||media(q,2,u=>s[u]===k),B=media(q,3,u=>s[u]===w&&!bo[u])||media(q,2,u=>s[u]===w);if(!A||!B)continue;
      const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],D=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];if(D<160){pe[q]=.8;continue;}
      const t=((cr[q*3]-A[0])*d[0]+(cr[q*3+1]-A[1])*d[1]+(cr[q*3+2]-A[2])*d[2])/D;pe[q]=1-Math.max(0,Math.min(.75,t));}
    return {c:s,N,lu,c2,pe};}
  // tira a sujeira da imagem original: o fio de lote na beira das ruas e as manchinhas soltas
  function limpa(s,lu,N,z){if(z<4)for(let q=0;q<N*N;q++)if(s[q]===9)s[q]=lu[q]>182?5:3;
    const lm=z>=6?44:z===5?16:z===4?6:3,v=new Uint8Array(N*N),pil=new Int32Array(N*N),viz=new Int32Array(10);
    for(let q0=0;q0<N*N;q0++){if(v[q0])continue;const k=s[q0];let n=0,bd=0;pil[n++]=q0;v[q0]=1;viz.fill(0);
      for(let i=0;i<n;i++){const q=pil[i],x=q%N,y=q/N|0;if(x===0||y===0||x===N-1||y===N-1)bd=1;
        for(const w of[x>0?q-1:-1,x<N-1?q+1:-1,y>0?q-N:-1,y<N-1?q+N:-1]){if(w<0)continue;if(s[w]!==k)viz[s[w]]++;else if(!v[w]){v[w]=1;pil[n++]=w;}}}
      let t=0,m=0,w=k;for(let i=0;i<10;i++){t+=viz[i];if(viz[i]>m){m=viz[i];w=i;}}
      // canteiro e mureta no meio da estrada têm a cor de telhado na imagem, mas não são prédio
      const mureta=k===4&&z>=4&&viz[7]+viz[8]>t*.42&&2*n/t<(z>=6?16:z===5?8:4);
      if(mureta)for(let i=0;i<n;i++)s[pil[i]]=3;else if(!bd&&n<(k<3||k===9?lm*5:lm)&&t)for(let i=0;i<n;i++)s[pil[i]]=w;}}
  // redesenha o mapa como se fosse vetor: cor chapada, curva suave e borda exata em qualquer zoom
  async function nitida(z,x,y,est){const zf=Math.min(z,ZM),d=2**(z-zf),n=256/d,S=512,m=d>1?18:8,R=await classes(zf,Math.round(x*n),Math.round(y*n),n,m,true);if(!R)return null;
    const{c,N,lu,c2,pe}=R,P=cores(est,zf),tem=[...new Set(c)],bl=[];
    for(const k of tem){let f=new Float32Array(N*N);for(let q=0;q<N*N;q++)f[q]=c[q]===k?pe[q]:c2[q]===k&&pe[q]<1?1-pe[q]:0;
      for(let v=0;v<(d>=4?2:1);v++){const g=new Float32Array(N*N),t=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=j*N+i;t[q]=(f[i?q-1:q]+2*f[q]+f[i<N-1?q+1:q])/4;}
        for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=j*N+i;g[q]=(t[j?q-N:q]+2*t[q]+t[j<N-1?q+N:q])/4;}f=g;}bl.push(f);}
    const im=new ImageData(S,S),a=im.data,e=n/S,K=tem.length;
    // relevo leve da mata, só com o mapa afastado
    const mata=zf<=3?.5:0;
    for(let j=0;j<S;j++){const v=(j+.5)*e-.5+m,J=Math.floor(v),fy=v-J;for(let i=0;i<S;i++){const u=(i+.5)*e-.5+m,I=Math.floor(u),fx=u-I,q=J*N+I,o=(j*S+i)*4;
      let k1=0,v1=-1,k2=0,v2=-1;const wa=(1-fx)*(1-fy),wb=fx*(1-fy),wc=(1-fx)*fy,wd=fx*fy;
      for(let k=0;k<K;k++){const f=bl[k],s=f[q]*wa+f[q+1]*wb+f[q+N]*wc+f[q+N+1]*wd;if(s>v1){v2=v1;k2=k1;v1=s;k1=k;}else if(s>v2){v2=s;k2=k;}}
      const p=P[tem[k1]];let r=p[0],g=p[1],b=p[2];
      if(v2>0){const F1=bl[k1],F2=bl[k2],D=w=>F1[w]-F2[w],gx=(D(q+1)-D(q))*(1-fy)+(D(q+N+1)-D(q+N))*fy,gy=(D(q+N)-D(q))*(1-fx)+(D(q+N+1)-D(q+1))*fx;
        // largura da borda sempre de um ponto da tela: nem serrilha nem borra
        const t=Math.max(0,.5-(v1-v2)/(Math.max(.02,Math.hypot(gx,gy))*e*1.25));if(t>0){const w=P[tem[k2]];r+=(w[0]-r)*t;g+=(w[1]-g)*t;b+=(w[2]-b)*t;}}
      let f=1;if(mata&&tem[k1]===6){const L=lu[q]*wa+lu[q+1]*wb+lu[q+N]*wc+lu[q+N+1]*wd;f=Math.max(.9,Math.min(1.08,1+(L/MED[6]-1)*mata));}
      a[o]=r*f;a[o+1]=g*f;a[o+2]=b*f;a[o+3]=255;}}
    return im;}
  // o desenho das peças roda em processos paralelos, para a câmera não engasgar; se o navegador não deixar, faz aqui mesmo
  const OBR=(()=>{if(SEMOFF)return null;try{const cod=`const GUARDA=${GUARDA},RAWT=${JSON.stringify(RAWT)},ZM=${ZM},FX=${JSON.stringify(FX)},PERTO=${JSON.stringify(PERTO)},LONGE=${JSON.stringify(LONGE)},cores=${cores},MED=${JSON.stringify(MED)},cache=new Map();
    ${classe};${peca};${classes};${limpa};${nitida};
    const esperando=new Map();let np=0;const busca=(z,x,y)=>new Promise((ok,no)=>{esperando.set(++np,[ok,no]);postMessage(['peca',np,[z,x,y]]);});
    onmessage=async e=>{const[i,q,a]=e.data;if(i==='peca'){const p=esperando.get(q);esperando.delete(q);a===false?p[1](new Error('peca')):p[0](a);return;}try{if(q==='n'){const im=await nitida(...a),b=im&&await createImageBitmap(im);postMessage([i,b],b?[b]:[]);}else{const r=await classes(...a);postMessage([i,r],r?[r.c.buffer,r.lu.buffer]:[]);}}catch(x){postMessage([i,null,String(x)]);}};`;
    const u=URL.createObjectURL(new Blob([cod],{type:'text/javascript'})),esp=new Map();let id=0;
    const ws=Array.from({length:LEVE?2:Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-2))},()=>{const w=new Worker(u);w.fila=0;w.onmessage=e=>{const[i,r,x]=e.data;if(i==='peca'){busca(...x).then(b=>w.postMessage(['peca',r,b]),()=>w.postMessage(['peca',r,false]));return;}const p=esp.get(i);esp.delete(i);w.fila--;x?p[1](new Error(x)):p[0](r);};w.onerror=()=>{w.ruim=true;for(const[k,p]of esp)if(p[2]===w){esp.delete(k);p[1](new Error('worker'));}};return w;});
    return (q,a)=>new Promise((ok,no)=>{const w=ws.filter(w=>!w.ruim).sort((a,b)=>a.fila-b.fila)[0];if(!w)return no(new Error('worker'));w.fila++;esp.set(++id,[ok,no,w]);w.postMessage([id,q,a]);});}catch(e){return null;}})();
  const pinta=async(...a)=>{if(OBR)try{return await OBR('n',a);}catch(e){}const im=await nitida(...a);return im&&createImageBitmap(im);};
  const lerClasses=async(...a)=>{if(OBR)try{return await OBR('c',a);}catch(e){}return classes(...a);};
  maplibregl.addProtocol('gta',async q=>{const m=q.url.match(/gta:\/\/(\w+)\/(\d+)\/(\d+)\/(\d+)/),est=m[1],z=+m[2]-12,n=512*2**(z+2),x=+m[3]-n,y=+m[4]-n;
    const im=await pinta(z,x,y,est);if(im)return {data:im};
    const c=new OffscreenCanvas(8,8),g=c.getContext('2d');g.fillStyle=fundo(est.slice(0,-2));g.fillRect(0,0,8,8);return {data:await createImageBitmap(c)};});

  // ---------- câmera ----------
  let estilo=localStorage.getItem('gta6estilo')||'day',tresD=(localStorage.getItem('gta6vista')||(LEVE?'2d':'3d'))!=='2d';
  // de longe o mapa é plano; ao dar zoom a câmera deita e os prédios sobem, como na pausa do jogo
  const inclina=z=>tresD?Math.max(0,Math.min(57,(z-Z0-1.2)*21)):0;
  const c0=ll(437,690),a=ll(0,0),b=ll(1024,1024);
  const gl=new maplibregl.Map({container:'map',attributionControl:false,antialias:!LEVE,pixelRatio:LEVE?Math.min(devicePixelRatio||1,2):undefined,maxTileCacheSize:LEVE?24:null,center:c0,zoom:Z0+3.5,pitch:inclina(Z0+3.5),minZoom:Z0-.2,maxZoom:Z0+8,maxPitch:60,
    maxBounds:[ll(-900,1900),ll(1900,-900)],fadeDuration:120,
    style:{version:8,light:{anchor:'map',position:[1.5,210,38],intensity:.46},
      sources:{base:{type:'raster',tiles:[`gta://${chave()}/{z}/{x}/{y}`],tileSize:256,minzoom:12,maxzoom:20,bounds:[a.lng,b.lat,b.lng,a.lat]},
        predios:{type:'geojson',data:{type:'FeatureCollection',features:[]}}},
      layers:[{id:'fundo',type:'background',paint:{'background-color':fundo(estilo)}},{id:'base',type:'raster',source:'base',paint:{'raster-fade-duration':150}},
        {id:'predios',type:'fill-extrusion',source:'predios',paint:{'fill-extrusion-base':['get','b'],'fill-extrusion-height':['get','h'],'fill-extrusion-color':corPredio(),'fill-extrusion-vertical-gradient':true}}]},
    transformCameraUpdate:({zoom})=>livre?{}:{pitch:animando??inclina(zoom)}});
  var livre=false,animando=null; // livre: a pessoa está girando o mapa com o botão direito
  gl.on('pitchstart',e=>{if(e.originalEvent)livre=true;});
  gl.on('zoomstart',()=>{livre=false;});
  gl.touchZoomRotate&&gl.touchZoomRotate.disableRotation();
  let pronto=false;const fila=[];gl.on('load',()=>{pronto=true;fila.splice(0).forEach(f=>f());});
  const quando=f=>pronto?f():fila.push(f);
  // t = tom do prédio (0 a 5), c = 1 na beirada do telhado
  function corPredio(){const n=(localStorage.getItem('gta6estilo')||'day')==='night',T=n?['#6a62a0','#7a5f9c','#5a6ea6','#86668f','#5f7d98','#746a9c']:['#9fb4d6','#93a9cd','#a9bddd','#8ba1c6','#9cb1d3','#a4b8d9'];
    const m=f=>['match',['get','t'],...T.slice(0,5).flatMap((c,i)=>[i,f(c)]),f(T[5])];
    return ['case',['==',['get','c'],1],m(c=>clareia(c,n?.22:.5)),m(c=>c)];}
  function clareia(c,q){const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return '#'+v.map(x=>Math.round(x+(255-x)*q).toString(16).padStart(2,'0')).join('');}

  const zoom=()=>gl.getZoom()-Z0;
  let pad={left:0,top:0,right:0,bottom:0};
  function voar(centro,z,ms=900){livre=false;gl.flyTo({center:centro,zoom:Math.min(z,6.8)+Z0,padding:pad,duration:ms});}
  function enquadrar(pts,zmax=5){const us=pts.map(p=>p.u||inv(p)),xs=us.map(u=>u[0]),ys=us.map(u=>u[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const W=Math.max(120,innerWidth-pad.left-pad.right-(LEVE?60:160)),H=Math.max(120,innerHeight-pad.top-pad.bottom-(LEVE?60:220));
    const z=Math.min(zmax,Math.log2(Math.min(W/Math.max(x1-x0,1),H/Math.max(y1-y0,1))));voar(ll((x0+x1)/2,(y0+y1)/2),Math.max(0,z));}
  function margem(p){pad=Object.assign({left:0,top:0,right:0,bottom:0},p);gl.easeTo({padding:pad,duration:260});}

  function vista(on){tresD=on;localStorage.setItem('gta6vista',on?'3d':'2d');livre=true;quando(()=>gl.getSource('base').setTiles([`gta://${chave()}/{z}/{x}/{y}`]));
    const alvo=inclina(gl.getZoom());if(!on)gl.setLayoutProperty('predios','visibility','none');if(typeof Cena!=='undefined')Cena.ver(on);
    gl.easeTo({pitch:alvo,bearing:0,duration:650});gl.once('moveend',()=>{livre=false;if(tresD){gl.setLayoutProperty('predios','visibility','visible');predios();}});}
  function pintar(e){estilo=e;localStorage.setItem('gta6estilo',e);quando(()=>{gl.getSource('base').setTiles([`gta://${chave()}/{z}/{x}/{y}`]);gl.setPaintProperty('fundo','background-color',fundo(e));gl.setPaintProperty('predios','fill-extrusion-color',corPredio());if(typeof Cena!=='undefined')Cena.luz();});}

  // ---------- prédios em 3D ----------
  // os telhados têm sempre o mesmo lilás: contorna cada mancha e levanta. A altura é estimada (tamanho e distância do centro).
  const PR=new Map();
  function simplifica(p,t){ // Douglas-Peucker em anel fechado
    const n=p.length;if(n<5)return p;let k=0,m=0;for(let i=1;i<n;i++){const d=(p[i][0]-p[0][0])**2+(p[i][1]-p[0][1])**2;if(d>m){m=d;k=i;}}
    const dp=(a,b,o)=>{let q=0,j=-1;const[x0,y0]=p[a],[x1,y1]=p[b%n],L=Math.hypot(x1-x0,y1-y0)||1;
      for(let i=a+1;i<b;i++){const d=Math.abs((x1-x0)*(y0-p[i][1])-(x0-p[i][0])*(y1-y0))/L;if(d>q){q=d;j=i;}}
      if(q>t){dp(a,j,o);dp(j,b,o);}else o.push(p[a]);};
    const o=[];dp(0,k,o);dp(k,n,o);return o;}
  // deixa as paredes retas: alinha cada lado com a direção principal do prédio
  function angulo(p){let s=0,c=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),g=Math.atan2(dy,dx)*4;s+=Math.sin(g)*L*L;c+=Math.cos(g)*L*L;});return Math.atan2(s,c)/4;}
  const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0))/2;
  function endireita(p0){const th=angulo(p0),C=Math.cos(th),S=Math.sin(th),p=p0.map(([x,y])=>[x*C+y*S,y*C-x*S]),n=p.length;let es=[];
    for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],dx=Math.abs(b[0]-a[0]),dy=Math.abs(b[1]-a[1]);es.push({a,b,k:dy<dx*.5?'h':dx<dy*.5?'v':'d'});}
    const off=e=>e.k==='h'?(e.a[1]+e.b[1])/2:(e.a[0]+e.b[0])/2;
    for(let i=0;i<es.length&&es.length>4;){const e=es[i],f=es[(i+1)%es.length];if(e.k!=='d'&&e.k===f.k&&Math.abs(off(e)-off(f))<3){e.b=f.b;es.splice((i+1)%es.length,1);if(i>=es.length)break;}else i++;}
    const o=[],m=es.length;es.forEach((f,i)=>{const e=es[(i+m-1)%m],v=f.a;
      if(e.k===f.k&&e.k==='h')o.push([v[0],off(e)],[v[0],off(f)]);else if(e.k===f.k&&e.k==='v')o.push([off(e),v[1]],[off(f),v[1]]);
      else o.push([e.k==='v'?off(e):f.k==='v'?off(f):v[0],e.k==='h'?off(e):f.k==='h'?off(f):v[1]]);});
    const r=o.map(([x,y])=>[x*C-y*S,x*S+y*C]),q=area(r)/area(p0);return q>.8&&q<1.25&&o.length>3?r:p0;}
  function contornos(g4,z,tx,ty){const N=256,cls=new Uint8Array(N*N),M=g4.N;
    for(let j=0;j<N;j++)for(let i=0;i<N;i++)cls[j*N+i]=g4.c[(j+2)*M+i+2]===4?1:0;
    const rot=new Int32Array(N*N),fs=[],un=1024/(4*2**z),px=un/N,mpp=px*32;let lab=0;const pil=[];
    for(let s=0;s<N*N;s++){if(!cls[s]||rot[s])continue;lab++;let ar=0;pil.push(s);rot[s]=lab;
      while(pil.length){const c=pil.pop(),x=c%N,y=c/N|0;ar++;
        if(x>0&&cls[c-1]&&!rot[c-1]){rot[c-1]=lab;pil.push(c-1);}if(x<N-1&&cls[c+1]&&!rot[c+1]){rot[c+1]=lab;pil.push(c+1);}
        if(y>0&&cls[c-N]&&!rot[c-N]){rot[c-N]=lab;pil.push(c-N);}if(y<N-1&&cls[c+N]&&!rot[c+N]){rot[c+N]=lab;pil.push(c+N);}}
      const m2=ar*mpp*mpp;if(m2<45||ar<10)continue;
      const L=lab,em=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&rot[y*N+x]===L;
      // s é o pixel mais alto à esquerda: anda pelas bordas com o prédio à direita
      const X0=s%N,Y0=s/N|0;let x=X0,y=Y0,dx=1,dy=0;const pts=[];let g=0;
      do{const fr=em(x+(dx-dy-1)/2,y+(dy+dx-1)/2),fl=em(x+(dx+dy-1)/2,y+(dy-dx-1)/2);let nx=dx,ny=dy;
        if(!fr){nx=-dy;ny=dx;}else if(fl){nx=dy;ny=-dx;}
        if(nx!==dx||ny!==dy||!pts.length)pts.push([x,y]);dx=nx;dy=ny;x+=dx;y+=dy;}while((x!==X0||y!==Y0)&&++g<20000);
      let an=simplifica(pts,1.4);if(an.length<3)continue;an=endireita(an);
      const cx=tx*un+X0*px,cy=ty*un+Y0*px,ce=Math.exp(-(((cx-503)/9)**2+((cy-492)/13)**2)),oc=Math.exp(-(((cx-574)/7)**2+((cy-480)/45)**2));
      const gr=m2>9000?Math.max(.25,9000/m2):1; // manchas enormes são shopping, arena ou galpão: ficam baixas
      const h=(5+Math.min(9,Math.sqrt(m2)*.22)+gr*(ce*Math.min(75,Math.sqrt(m2)*2.2)+oc*Math.min(22,Math.sqrt(m2)*.7)))*ESC;
      const co=an.map(([a,b])=>{const q=ll(tx*un+a*px,ty*un+b*px);return [q.lng,q.lat];});co.push(co[0]);
      const t=(Math.round(cx*37)^Math.round(cy*53))%6,g2={type:'Polygon',coordinates:[co]};
      let mx=0,my=0;an.forEach(q=>{mx+=q[0];my+=q[1];});const ux=tx*un+mx/an.length*px,uy=ty*un+my/an.length*px;
      fs.push({type:'Feature',u:[ux,uy],an:an.map(([a,b])=>[tx*un+a*px,ty*un+b*px]),properties:{h,b:0,t,c:0},geometry:g2});
      if(z>4)fs.push({type:'Feature',u:[ux,uy],properties:{h:h+.5*ESC,b:h,t,c:1},geometry:g2});}
    return fs;}
  // onde existe construção desenhada, o bloco genérico sai
  const coberto=u=>typeof Modelos!=='undefined'&&Modelos.some(m=>Math.hypot(m.x-u[0],m.y-u[1])<(m.r||.6));
  let vez=0,ultima='';
  async function predios(){if(!pronto||!tresD)return;const z=zoom(),eu=++vez;
    if(typeof Cena!=='undefined'&&Cena.viva){if(ultima){ultima='';gl.getSource('predios').setData({type:'FeatureCollection',features:[]});}return;}
    if(z<3.8){if(ultima){ultima='';gl.getSource('predios').setData({type:'FeatureCollection',features:[]});}return;}
    const n=z<5.2?4:5,un=1024/(4*2**n),q=gl.getBounds(),[x0,y0]=inv(q.getNorthWest()),[x1,y1]=inv(q.getSouthEast()),[cx,cy]=inv(gl.getCenter());let ts=[];
    for(let x=Math.floor(x0/un);x<=x1/un;x++)for(let y=Math.floor(y0/un);y<=y1/un;y++)ts.push([x,y,Math.hypot((x+.5)*un-cx,(y+.5)*un-cy)]);
    ts=ts.sort((a,b)=>a[2]-b[2]).slice(0,56);const ch=n+':'+ts.map(t=>t[0]+','+t[1]).sort().join(';');if(ch===ultima)return;
    // baixa tudo junto e mostra aos poucos, do centro para fora
    const out=[],por=()=>gl.getSource('predios').setData({type:'FeatureCollection',features:out.slice()});let t=performance.now();
    ts.forEach(([x,y])=>{if(!PR.has(`${n}/${x}/${y}`))peca(n,x,y);});
    for(const [x,y] of ts){const k=`${n}/${x}/${y}`;let f=PR.get(k);
      if(!f){const d=await classes(n,x*256,y*256,256,2);if(eu!==vez)return;f=d?contornos(d,n,x,y):[];PR.set(k,f);if(PR.size>400)PR.delete(PR.keys().next().value);
        if(performance.now()-t>350){por();await new Promise(r=>setTimeout(r));if(eu!==vez)return;t=performance.now();}}
      for(const i of f)if(!coberto(i.u))out.push(i);}
    ultima=ch;por();}
  let tm;gl.on('moveend',()=>{clearTimeout(tm);tm=setTimeout(predios,140);});quando(()=>setTimeout(predios,300));

  // ---------- marcadores, linhas e cartões ----------
  let pop=null,seq=0;
  class Grupo{constructor(){this.i=[];}add(o){this.i.push(o);return this;}addTo(){return this;}clearLayers(){this.i.splice(0).forEach(o=>o.remove());return this;}}
  class Marca{constructor(p,o){this.p=p;const e=document.createElement('div');e.className='mk '+(o.icon.className||'');e.innerHTML=o.icon.html;if(o.title)e.dataset.n=o.title;e.style.zIndex=o.zIndexOffset||0;
      this.e=e;this.m=new maplibregl.Marker({element:e}).setLngLat(p);e.addEventListener('click',v=>{v.stopPropagation();if(this.fn)this.openPopup();(this.on_||[]).forEach(f=>f());});}
    addTo(g){this.m.addTo(gl);if(g&&g.add)g.add(this);return this;}
    on(_,f){(this.on_=this.on_||[]).push(f);return this;}
    bindPopup(f){this.fn=f;return this;}
    openPopup(){if(this.fn)cartao(this.p,this.fn());return this;}
    getLatLng(){return this.p;}remove(){this.m.remove();}}
  function cartao(p,h){fechaCartao();pop=new maplibregl.Popup({offset:22,maxWidth:'370px',closeButton:true,focusAfterOpen:false}).setLngLat(p).setHTML(h).addTo(gl);}
  function fechaCartao(){if(pop){pop.remove();pop=null;}}
  class Linha{constructor(c,o){this.id='l'+(++seq);this.c=c;this.o=o;}
    addTo(g){const{id,c,o}=this;this.v=true;quando(()=>{if(!this.v)return;gl.addSource(id,{type:'geojson',data:{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:c.map(p=>[p.lng,p.lat])}}});
      gl.addLayer({id:id+'b',type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#2a2540','line-width':(o.weight||4)+4,'line-opacity':.55}});
      gl.addLayer({id,type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':o.color,'line-width':o.weight||4}});});if(g&&g.add)g.add(this);return this;}
    remove(){this.v=false;const{id}=this;quando(()=>{[id,id+'b'].forEach(k=>gl.getLayer(k)&&gl.removeLayer(k));gl.getSource(id)&&gl.removeSource(id);});}}
  const circulo=(p,r)=>Array.from({length:65},(_,i)=>ll(p.u[0]+Math.cos(i/32*Math.PI)*r,p.u[1]+Math.sin(i/32*Math.PI)*r));

  // categorias inteiras (até ~1.000 ícones) vão direto na placa de vídeo, sem pesar
  const CAT=new Map();
  async function icone(id,o){if(gl.hasImage(id))return;const c=new OffscreenCanvas(72,72),g=c.getContext('2d');g.globalAlpha=o.feito?.4:1;
    g.beginPath();g.arc(36,36,31,0,7);g.fillStyle='#26233a';g.fill();g.lineWidth=4;g.strokeStyle=o.feito?'#9a98a8':o.cor;g.stroke();
    let ok=false;if(o.img)try{const im=await createImageBitmap(await (await fetch(o.img)).blob());g.drawImage(im,14,14,44,44);ok=true;}catch(e){}
    if(!ok){g.font='30px "Segoe UI Emoji"';g.textAlign='center';g.textBaseline='middle';g.fillText(o.em||'',36,39);}
    if(!gl.hasImage(id))gl.addImage(id,g.getImageData(0,0,72,72),{pixelRatio:2});}
  function categoria(k,its,abre,min){tiraCategoria(k);const c={id:'cat-'+k,its:new Map(its.map(i=>[i.id,i])),abre};CAT.set(k,c);
    quando(async()=>{const im=new Map(its.map(i=>[i.ic.id,i.ic]));await Promise.all([...im].map(([id,o])=>icone(id,o)));if(CAT.get(k)!==c)return;
      gl.addSource(c.id,{type:'geojson',data:{type:'FeatureCollection',features:its.map(i=>({type:'Feature',properties:{id:i.id,ic:i.ic.id},geometry:{type:'Point',coordinates:[i.p.lng,i.p.lat]}}))}});
      gl.addLayer({id:c.id,type:'symbol',source:c.id,minzoom:min?Z0+min:0,layout:{'icon-image':['get','ic'],'icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['interpolate',['linear'],['zoom'],Z0,.42,Z0+3,.78,Z0+5,1]}});});}
  function tiraCategoria(k){const c=CAT.get(k);if(!c)return;CAT.delete(k);quando(()=>{gl.getLayer(c.id)&&gl.removeLayer(c.id);gl.getSource(c.id)&&gl.removeSource(c.id);});}
  const sob=e=>{const ls=[...CAT.values()].map(c=>c.id).filter(i=>gl.getLayer(i));if(!ls.length)return null;const f=gl.queryRenderedFeatures(e.point,{layers:ls})[0];if(!f)return null;const c=[...CAT.values()].find(c=>c.id===f.layer.id);return c&&[c,c.its.get(f.properties.id)];};
  gl.on('click',e=>{const s=sob(e);if(s&&s[1])setTimeout(()=>s[0].abre(s[1].id));});

  // nome do lugar ao passar o mouse, como no jogo
  const dica=document.createElement('div');dica.id='dica';document.body.appendChild(dica);
  const mostra=(t,x,y)=>{dica.textContent=t;dica.style.transform=`translate(${x+20}px,${y-18}px)`;dica.classList.toggle('on',!!t);};
  gl.on('mousemove',e=>{const m=e.originalEvent.target.closest&&e.originalEvent.target.closest('.mk[data-n]'),s=m?null:sob(e);gl.getCanvas().style.cursor=m||s?'pointer':'';
    if(LEVE)return;mostra(m?m.dataset.n:s&&s[1]?s[1].n:'',e.originalEvent.clientX,e.originalEvent.clientY);});
  document.getElementById('map').addEventListener('mouseleave',()=>mostra('',0,0));

  return {gl,ll,inv,zoom,ESC,Z0,classes:lerClasses,simplifica,endireita,angulo,cores:z=>cores(estilo,z),MED,quandoPronto:quando,refaz(){ultima='';predios();},voar,enquadrar,margem,vista,pintar,Grupo,Marca,Linha,circulo,cartao,fechaCartao,categoria,tiraCategoria,quando,
    get tresD(){return tresD;},get estilo(){return estilo;}};
})();

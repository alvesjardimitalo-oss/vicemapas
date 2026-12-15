// Prédios do mapa em 3D (three.js): levanta cada construção a partir do telhado que aparece no mapa da pausa
// e desenha os lugares conhecidos seguindo as fotos do jogo. A altura é estimada; a planta e o telhado são os do mapa.
// x, y: unidades do guia; g: giro em graus; r: raio (unidades) em que o prédio genérico dá lugar ao desenho; id: ficha do local
const Modelos=[
  {m:'jason',n:'Casa do Jason',x:438.527,y:684.743,g:-4,r:.3,id:'safehouse-001'},
  {m:'brian',n:'Estaleiro do Brian',x:432.695,y:695.102,g:-5,r:.5,id:'landmark-002'},
  {m:'rusty',n:'The Rusty Anchor',x:441.454,y:676.661,g:11,r:.4,id:'food-and-drink-002'},
  {m:'donnie',n:'Trailer do Donnie',x:428.2,y:701.2,g:20,r:.3,id:'fence-006'},
  {m:'cal',n:'Casa do Cal',x:418.981,y:719.817,g:-20,r:.3,id:'landmark-057'},
  {m:'kenton',az:1,n:'Loja do Kenton',x:449.367,y:690.438,g:3,r:.25,id:'fence-014'},
  {m:'delights',n:'Delights',x:312.854,y:400.386,g:-3,r:.4,id:'nightclub-002'},
  {m:'starlet',n:'Starlet Motel',x:344.952,y:403.45,g:-27,r:1.1,id:'safehouse-003'},
  {m:'moses',n:'Oficina do Moses',x:310.701,y:409.74,g:20,r:.3,id:'fence-007'},
  {m:'yhotel',n:'Y Hotel',x:572.946,y:461.969,g:0,r:1.2,id:'safehouse-004'},
  {m:'ocean',az:1,n:'Ocean View Hotel',x:572.74,y:491.622,g:7,r:.5,id:'landmark-007'},
  {m:'ajax',az:1,n:'Academia Ajax',x:556.845,y:457.218,g:0,r:.7,id:'bar-143'},
  {m:'roda',az:1,n:'Roda-gigante',x:512.6,y:508.4,g:0,r:1,id:'landmark-016'},
  {m:'pegassi',az:1,n:'Pegassi Residences, torre norte',x:512.1,y:541.9,g:0,r:.6,id:'landmark-014'},
  {m:'pegassi',az:1,n:'Pegassi Residences, torre sul',x:513.5,y:545.8,g:20,r:.6,id:'landmark-015'},
  {m:'megamundo',az:1,n:'Edifício Megamundo',x:496.919,y:521.212,g:0,r:.9,id:'landmark-012'},
  {m:'arena',az:1,n:'Sahara Arena',x:501.627,y:498.124,g:0,r:2,id:'landmark-010'},
  {m:'estadio',az:1,n:'Fleeca Field',x:461.5,y:479.2,g:0,r:4,id:'landmark-003'},
  {m:'farol',az:1,n:'Farol do norte',x:387.375,y:242.75,g:0,r:.3,id:'landmark-058'},
  {m:'farol',az:1,n:'Farol de Catalan Key',x:499.6,y:601.1,g:0,r:.3,id:'landmark-024'},
  {m:'farol',az:1,n:'Farol isolado',x:441.046,y:772.021,g:0,r:.4,id:'landmark-045'},
  {m:'controle',az:1,n:'Torre de controle do aeroporto',x:437.543,y:536.159,g:-3,r:.3,id:'public-transport-005'},
  {m:'baleia',az:1,n:'Wonder Whale',x:420.3,y:712.5,g:-10,r:.2,id:'landmark-027'},
  {m:'usina',az:1,n:'Usina T.H. Power',x:462.829,y:625.415,g:1,r:.6,id:'landmark-048'}];
// prédios que o jogo pinta: usam a planta do próprio mapa, com a cor e a altura vistas no jogo
const Pintados=[
  {n:'Hospital de Rockridge',x:479.1,y:483.4,r:1.6,h:17,c:'#c9a48c',t:'#a39a8c',j:'#3f8d96',id:'hospital-003'},
  {n:'Prédio do Tyrone',x:486.7,y:467.6,r:1.1,h:27,c:'#c9773f',t:'#6d6a66',j:'#e6c463',id:'fence-012'},
  {n:'Parlor Apartments',x:470.3,y:490.2,r:.8,h:34,c:'#e9ac4e',t:'#777571',j:'#eef0ee',id:'safe-024'},
  {n:'Bayside Apartments',x:497.077,y:473.591,r:.5,h:30,c:'#d98c5a',t:'#b9b4aa',j:'#f0e9dd',id:'safehouse-002'},
  {n:'Jack of Hearts',x:490.766,y:474.218,r:.8,h:9,c:'#a8322f',t:'#c9c6c0',j:null,id:'nightclub-003'},
  {n:'Randy',x:429.7,y:485.3,r:.9,h:7,c:'#e8d3a0',t:'#5f5a58',j:null,id:'fence-009'}];

const Cena=(()=>{
  const E={viva:false,luz(){},ver(){}};let T,matT,cena,cam,ren,sol,ceu,matP,matN,matM,matL,texJ,predG,modG,vivo=true;
  const U=32,OX=512,OY=512,noite=()=>Mapa.estilo==='night';
  const gl=Mapa.gl,o=Mapa.ll(OX,OY);
  // matriz: metros do jogo (x leste, y norte, z cima) -> mundo do MapLibre
  const mc=maplibregl.MercatorCoordinate.fromLngLat([o.lng,o.lat],0),esc=1/1024/1024/U; // 1 unidade do guia = 1/1024² do mundo

  // ---------- montador de formas ----------
  class Forma{constructor(){this.az=0;this.p=[];this.n=[];this.c=[];this.m=[[1,0,0],[0,1,0]];this.z=0;this.k=1;}
    // põe a peça no lugar: desloca, gira (graus) e escala
    em(x,y,z,g,k,f){const a=this.m,b=this.z,e=this.k,r=(g||0)*Math.PI/180,C=Math.cos(r),S=Math.sin(r);k=k||1;const q=(X,Y)=>[x+(X*C-Y*S)*k,y+(X*S+Y*C)*k];
      const t=(X,Y)=>{const[u,v]=q(X,Y);return[a[0][0]*u+a[0][1]*v+a[0][2],a[1][0]*u+a[1][1]*v+a[1][2]];},o0=t(0,0),ox=t(1,0),oy=t(0,1);
      this.m=[[ox[0]-o0[0],oy[0]-o0[0],o0[0]],[ox[1]-o0[1],oy[1]-o0[1],o0[1]]];this.z=b+z*e;this.k=e*k;f();this.m=a;this.z=b;this.k=e;}
    v([x,y,z]){const a=this.m;return[a[0][0]*x+a[0][1]*y+a[0][2],a[1][0]*x+a[1][1]*y+a[1][2],this.z+z*this.k];}
    tri(a,b,c,cor){a=this.v(a);b=this.v(b);c=this.v(c);const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],L=Math.hypot(...n)||1;let q=cores(cor);if(this.az){const l=Math.min(1,.62+.5*Math.sqrt(q[0]*.3+q[1]*.6+q[2]*.1));q=[.36*l,.48*l,.69*l];}
      for(const v of[a,b,c]){this.p.push(...v);this.n.push(n[0]/L,n[1]/L,n[2]/L);this.c.push(...q);}}
    quad(a,b,c,d,cor){this.tri(a,b,c,cor);this.tri(a,c,d,cor);}
    // caixa centrada em x,y apoiada em z
    cx(x,y,z,w,d,h,cor,topo){const a=x-w/2,b=x+w/2,c=y-d/2,e=y+d/2,t=z+h;this.quad([a,c,z],[b,c,z],[b,c,t],[a,c,t],cor);this.quad([b,c,z],[b,e,z],[b,e,t],[b,c,t],cor);this.quad([b,e,z],[a,e,z],[a,e,t],[b,e,t],cor);this.quad([a,e,z],[a,c,z],[a,c,t],[a,e,t],cor);this.quad([a,c,t],[b,c,t],[b,e,t],[a,e,t],topo||cor);}
    // telhado de duas águas com beiral b; a cumeeira corre no eixo y
    ag(x,y,z,w,d,h,cor,par,b=.7){const a=x-w/2,c=x+w/2,e=y-d/2,f=y+d/2,q=h*b/(w/2),A=[a-b,e-b,z-q],B=[c+b,e-b,z-q],C=[c+b,f+b,z-q],D=[a-b,f+b,z-q],M=[x,e-b,z+h],N=[x,f+b,z+h];
      this.quad(M,B,C,N,cor);this.quad(A,M,N,D,cor);this.quad([a-b,e-b,z-q-.25],[a-b,f+b,z-q-.25],N,M,cor);if(par){this.tri([a,e,z],[c,e,z],[x,e,z+h],par);this.tri([c,f,z],[a,f,z],[x,f,z+h],par);}}
    cil(x,y,z,r1,r2,h,n,cor,topo){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=[x+Math.cos(a)*r1,y+Math.sin(a)*r1,z],q=[x+Math.cos(b)*r1,y+Math.sin(b)*r1,z],s=[x+Math.cos(b)*r2,y+Math.sin(b)*r2,z+h],t=[x+Math.cos(a)*r2,y+Math.sin(a)*r2,z+h];this.quad(p,q,s,t,cor);if(r2>.05)this.tri([x,y,z+h],t,s,topo||cor);}}
    eli(x,y,z,a,b,h,n,cor,topo,k=1){for(let i=0;i<n;i++){const t=i/n*6.2832,u=(i+1)/n*6.2832,f=(w,q)=>[x+Math.cos(w)*a*q,y+Math.sin(w)*b*q];this.quad([...f(t,1),z],[...f(u,1),z],[...f(u,k),z+h],[...f(t,k),z+h],cor);this.tri([x,y,z+h],[...f(t,k),z+h],[...f(u,k),z+h],topo||cor);}}
    palma(x,y,h=8){return;this.cil(x,y,0,.28,.18,h,5,'#9a7a5a');for(let i=0;i<7;i++){const a=i/7*6.283,c=Math.cos(a),s=Math.sin(a),l=3;const m=[x+c*l*.55,y+s*l*.55,h+.7],p=[x+c*l,y+s*l,h-.9],w=.55;this.tri([x,y,h],[m[0]-s*w,m[1]+c*w,m[2]],[m[0]+s*w,m[1]-c*w,m[2]],'#4faf5c');this.tri([m[0]+s*w,m[1]-c*w,m[2]],[m[0]-s*w,m[1]+c*w,m[2]],p,'#3c964d');
      this.tri([x,y,h],[m[0]+s*w,m[1]-c*w,m[2]],[m[0]-s*w,m[1]+c*w,m[2]],'#2f7d40');this.tri([m[0]-s*w,m[1]+c*w,m[2]],[m[0]+s*w,m[1]-c*w,m[2]],p,'#2f7d40');}}
    carro(x,y,g,cor){this.em(x,y,0,g,1,()=>{this.cx(0,0,.35,4.7,1.9,.75,cor);this.cx(-.3,0,1.1,2.3,1.65,.6,'#27314a',cor);for(const a of[-1.5,1.5])for(const b of[-.9,.9])this.cx(a,b,0,.75,.25,.75,'#222');});}
    barco(x,y,z,g,k,cor){this.em(x,y,z,g,k,()=>{const b=1.2;this.quad([-4,-b,1.3],[2,-b,1.3],[2,-.6,.1],[-4,-.7,.1],cor);this.quad([2,b,1.3],[-4,b,1.3],[-4,.7,.1],[2,.6,.1],cor);this.tri([2,-b,1.3],[4.6,0,1.6],[2,-.6,.1],cor);this.tri([4.6,0,1.6],[2,b,1.3],[2,.6,.1],cor);this.tri([2,-.6,.1],[4.6,0,1.6],[2,.6,.1],cor);
      this.quad([-4,b,1.3],[-4,-b,1.3],[-4,-.7,.1],[-4,.7,.1],cor);this.quad([-4,-b,1.25],[2,-b,1.25],[2,b,1.25],[-4,b,1.25],'#f3ecdd');this.tri([2,-b,1.25],[4.6,0,1.55],[2,b,1.25],'#fff');this.cx(-.4,0,1.25,2,1.5,1.1,'#fff','#e8eef5');this.cx(-3.9,0,.9,.6,.6,1.1,'#30323a');});}
    jan(x,y,z,w,h,face,cor='#2e4a66'){const e=.06;if(face==='s'||face==='n')this.cx(x,y,z,w,e*2,h,cor);else this.cx(x,y,z,e*2,w,h,cor);}
    geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g;}}
  // os dois tons de prédio da pausa, medidos na tela do jogo
  const CLARO=[159,179,204],ESCURO=[130,151,182],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lin=v=>{v=Math.max(0,Math.min(1,v/255));return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;},sombra=(c,f)=>c.map(v=>lin(v*f));
  const CC={};const cores=h=>{if(!CC[h]){const c=new T.Color(h);CC[h]=[c.r,c.g,c.b];}return CC[h];};
  function placa(txt,w,h,fundo,letra,fonte='900 92px "Bebas Neue",Impact,sans-serif'){const c=document.createElement('canvas');c.width=512;c.height=Math.max(64,Math.round(512*h/w));const g=c.getContext('2d');if(fundo){g.fillStyle=fundo;g.fillRect(0,0,c.width,c.height);g.strokeStyle=letra;g.lineWidth=8;g.strokeRect(8,8,c.width-16,c.height-16);}
    const ls=txt.split('|');g.fillStyle=letra;g.textAlign='center';g.textBaseline='middle';g.font=fonte;const m=Math.max(...ls.map(l=>g.measureText(l).width)),k=Math.min((c.width-50)/m,(c.height-26)/(ls.length*84));ls.forEach((l,i)=>{g.save();g.translate(c.width/2,c.height*(i+.5)/ls.length+4);g.scale(k,k);g.fillText(l,0,0);g.restore();});
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const me=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:!fundo,side:T.DoubleSide}));me.rotation.x=Math.PI/2;return me;}

  // ---------- lugares conhecidos (frente virada para o sul, -y) ----------
  const D={
    jason(f,s){ // casa azul-clara sobre estacas brancas, telhado marrom e varanda de madeira dos lados
      const V='#9fe0e2',M='#8a6238',T1='#6f6258',W='#f3f1ea';for(const x of[-5.6,0,5.6])for(let y=-11;y<=11;y+=5.5)f.cx(x,y,0,.4,.4,3.4,W);
      f.cx(0,0,3.4,13,24,.5,M);f.cx(1,1.5,3.9,9.6,17,3,V);f.ag(1,1.5,6.9,9.6,17,2.6,T1,V,1);
      f.jan(-1.6,-7.06,4.7,2,1.4,'s','#2f6d8c');f.jan(3.6,-7.06,4.7,2,1.4,'s','#2f6d8c');f.cx(1,-7.06,3.9,1.1,.14,2.3,W);for(const y of[-3,2,7]){f.jan(-3.84,y,4.7,1.7,1.3,'o','#2f6d8c');f.jan(5.84,y,4.7,1.7,1.3,'l','#2f6d8c');}
      for(const x of[-6.4,6.4])f.cx(x,0,4.8,.14,24,.16,M);f.cx(0,-11.9,4.8,13,.14,.16,M);for(let x=-6;x<=6;x+=2)f.cx(x,-11.9,3.9,.14,.14,1,M);for(let y=-11;y<=11;y+=2.2)for(const x of[-6.4,6.4])f.cx(x,y,3.9,.14,.14,1,M);
      f.cx(-8,4,3.4,3,15,.5,M);f.cx(-9.4,4,4.8,.14,15,.16,M);for(let i=0;i<9;i++)f.cx(7.4,-9-i*.5,3.2-i*.36,1.8,.5,.18,M);f.cx(3.6,6,8.4,.9,.9,1.4,'#8d8680');},
    brian(f,s){ // galpão azul-claro de telhado bege com claraboias, anexo triangular na frente, trilho do guindaste e prateleiras de barcos
      const P='#7fdce6',T1='#d9d5c6',K='#3f6f8f',FE='#4a4540',V='#a8483c';
      f.cx(0,8,0,31,42,9,P);f.ag(0,8,9,31,42,5.2,T1,P,.8);for(let y=-8;y<=26;y+=3.4)for(const l of[-1,1]){const a=l*7.2,b=l*11.6,z=v=>14.26-Math.abs(v)*5.2/15.5+.12;const q=[[a,y,z(a)],[b,y,z(b)],[b,y+1.3,z(b)],[a,y+1.3,z(a)]];f.quad(...(l>0?q:q.reverse()),K);}
      // anexo: telhado inclinado em triângulo
      const A=[-15.5,-13.2],B=[15.5,-13.2],C=[-15.5,-45],h1=8.4,h2=5.6;f.quad([...C,0],[...B,0],[...B,h1],[...C,h2],P);f.quad([...A,0],[...C,0],[...C,h2],[...A,h1],P);f.tri([...A,h1],[...C,h2],[...B,h1],'#ece8da');
      for(const[x,y,n]of[[-13,-37,2],[-13,-31,4],[-13,-25,6],[-13,-19,8]])for(let i=0;i<n;i++){const X=x+i*3.2,zz=h1-(-13.2-y)*(h1-h2)/31.8+.1;if(X<-15.5+31*(y+45)/31.8-3)f.quad([X,y,zz],[X+2.2,y,zz],[X+2.2,y+.9,zz+.15],[X,y+.9,zz+.15],K);}
      for(let y=-6;y<=24;y+=5){f.cx(3.4,y,12.6,.3,.3,5.4,FE);f.cx(6.4,y,11.8,.3,.3,3.4,FE);}f.cx(3.4,9,17.6,.7,32,.8,V);f.cx(18.5,-21,0,6,5,3,'#4fa9b4','#dfe3df');f.cil(18.5,-21,3,1,1,1.2,10,'#f1f1ee');
      const rack=(x,y,n,g)=>f.em(x,y,0,g,1,()=>{for(let i=0;i<=n;i++)for(const a of[-2.4,2.4])f.cx(a,i*4,0,.35,.35,11,FE);for(let z=2.6;z<=11;z+=2.8){for(const a of[-2.4,2.4])f.cx(a,n*2,z,.3,n*4,.3,FE);for(let i=0;i<=n;i++)f.cx(0,i*4,z,4.8,.3,.3,FE);}});
      rack(24,-12,8,0);rack(46,4,5,0);rack(60,6,5,0);rack(50,-1,2,-50);f.em(56,2,9,-25,1,()=>{f.cx(0,0,0,11,.7,.9,V);});f.cx(62,4,8.5,5,.4,4.6,'#f2f2f2');f.cx(60.8,3.7,10.8,2.4,.2,2.2,'#27407a');f.cx(63.2,3.7,8.6,2.4,.2,2.2,'#b5302a');
      f.em(9,44,0,3,1,()=>{f.cx(0,0,0,20,6,3.2,'#eef0ee');f.em(0,0,0,90,1,()=>f.ag(0,0,3.2,6,20,1.8,'#4f9a9c','#eef0ee',.5));f.cx(0,-3.06,.2,3,.12,2.4,'#5cc8da');for(const x of[-7,7])f.jan(x,-3.06,1.2,1.8,1.2,'s',K);});},
    rusty(f,s){ // casarão creme de vários telhados com farolzinho branco e deck em volta
      const C='#ecdcae',T1='#8b8177',M='#8a6a44',W='#f4f2ec',K='#5aa3c0';f.cx(-1,-1,1,34,24,.4,M);for(let x=-17;x<=15;x+=4)f.cx(x,-12.6,0,.4,.4,1,M);f.cx(-1,-12.9,2.4,34,.14,.16,M);for(let x=-18;x<=16;x+=2)f.cx(x,-12.9,1.4,.14,.14,1,M);
      f.cx(0,1,1.4,20,15,4,C);f.ag(0,1,5.4,20,15,4.6,T1,C,1.6);f.em(9,0,0,90,1,()=>{f.cx(0,0,1.4,11,15,3.6,C);f.ag(0,0,5,11,15,3.4,T1,C,1.4);});f.cx(-12,2,4.6,10,16,.35,T1);for(const y of[-5,2,9])f.cx(-16.5,y,1.4,.3,.3,3.2,W);f.em(4,-5,0,0,1,()=>{f.cx(0,0,1.4,7,6,4.6,C);f.ag(0,0,6,7,6,2.4,T1,C,.8);f.jan(0,-3.06,3,2,1.6,'s',K);});
      f.cx(2,6,9,1.6,1.6,2.4,C);for(const x of[10,14])f.jan(x,-5.56,2.6,1.8,1.4,'s',K);f.cil(-6,-9,1.4,2.2,1.3,13,12,W);f.cil(-6,-9,14.4,2.2,2.2,.4,12,'#b9b4aa');f.cil(-6,-9,14.8,1.1,1.1,1.8,10,'#cfe6ea');f.cil(-6,-9,16.6,1.5,.1,1.1,10,W);f.cx(-6,-11,5,.7,.2,1,'#555');f.cx(-6,-10.7,9,.7,.2,1,'#555');f.cx(1,-11,1.4,3,2.4,2,'#6fb0b8');},
    donnie(f,s){f.cx(0,0,.8,13.5,3.6,2.9,'#57b3b5','#e6e2d8');f.cx(-3.4,-1.83,.9,5,.08,2.5,'#f0a04b');f.cx(1.6,-1.83,.9,3.4,.08,2.5,'#d9578a');f.cx(4.9,-1.83,.9,2.2,.08,2.5,'#f4d35e');f.cx(-.6,-1.9,.8,1,.1,2.1,'#f2efe4');f.jan(-4,-1.92,2,1.4,.9,'s');f.jan(3.4,-1.92,2,1.4,.9,'s');for(const x of[-5,0,5])f.cx(x,0,0,.5,3,.8,'#666');f.cx(-.6,-2.8,0,2,1.6,.7,'#a07a50');
      f.cil(8.4,-2,0,.1,.08,7,6,'#ddd');f.cx(9.6,-2,5.4,2.3,.08,1.5,'#b7342f');f.cx(9.6,-2.05,6,2.3,.06,.4,'#27407a');f.carro(-3,-7,8,'#c23b34');f.palma(-9,3,8);f.palma(8,4,7);f.cx(6,3,0,1.6,1,1.2,'#6b6f76');},
    cal(f,s){const V='#63c0b4',W='#e8e6de',T1='#5b5552';for(const x of[-6.6,0,6.6])for(const y of[-6.6,0,6.6])f.cx(x,y,0,.4,.4,3.4,W);f.cx(0,0,3.4,15,15,.4,W);f.cx(0,1,3.8,11.5,10.5,3.2,V);f.ag(0,0,7,15,14.6,3.2,T1,V,.6);for(const x of[-3.6,0,3.6])f.jan(x,-4.3,4.6,1.8,1.5,'s','#eef4f2');f.cx(0,-7.3,4.8,15,.14,.16,W);for(const x of[-7.3,7.3])f.cx(x,0,4.8,.14,15,.16,W);for(let x=-7;x<=7;x+=2)f.cx(x,-7.3,3.8,.14,.14,1,W);},
    kenton(f,s){f.cx(0,0,.4,15,9,4,'#f5c431');f.em(0,0,0,90,1,()=>f.ag(0,0,4.4,9,15,2.6,'#3aa0b8','#f5c431',1));for(const x of[-5,-1.6,5])f.jan(x,-4.56,1.6,1.9,1.5,'s');f.cx(2,-4.56,.4,1.3,.1,2.4,'#fff');s('ISLAND DREAMS',10,1.7,'#0e6f86','#fff3c4',0,-6,4.9);f.cx(0,-12,.2,3,14,.4,'#a9855c');f.barco(4.5,-13,0,-90,1.2,'#fff');f.barco(-4.5,-11,0,-90,.9,'#e65f5c');f.palma(-10,3,9);f.palma(10,2,8);},
    delights(f,s){f.cx(0,0,0,24,25,5.6,'#7a2f4c','#3b2436');f.cx(0,-12.7,5.2,25,.8,1.6,'#b23a5e');f.cx(0,-13.4,0,8,2.4,3.4,'#2a1a26');s('DELIGHTS',13,2.6,null,'#ff4f8b',0,-13.6,7.6);f.cil(16,-19,0,.35,.35,8,6,'#ddd');s('DELIGHTS|CABARET',8,4.6,'#f3bcd3','#c2185b',16,-19.3,10.6);s('THE GIRLS NEED MONEY',7,1.8,'#fff','#222',16,-19.3,7.1);f.carro(8,-20,84,'#a52a2a');f.carro(3,-20,88,'#222a3a');f.palma(-15,-15,10);},
    starlet(f,s){const P='#e7b98f',R='#c4574a';f.cx(0,24,0,52,10,6.4,P,R);f.cx(-22,-4,0,10,56,6.4,P,R);f.cx(0,18.3,3.1,52,1.6,.25,'#f5efe0');f.cx(-16.2,-4,3.1,1.6,56,.25,'#f5efe0');for(let x=-13;x<=24;x+=5.2)for(const z of[.2,3.4]){f.cx(x,18.95,z,1.1,.1,2.2,'#3aa39b');f.jan(x+2,18.95,z+.8,1.5,1.2,'s');}for(let y=-30;y<=14;y+=5.2)for(const z of[.2,3.4]){f.cx(-16.95,y,z,.1,1.1,2.2,'#3aa39b');f.jan(-16.95,y+2,z+.8,1.5,1.2,'l');}
      f.cx(0,24,6.4,53,11,.5,R);f.cx(-22,-4,6.4,11,57,.5,R);f.eli(3,-4,0,9,5,.2,16,'#f5efe0','#45c8de');f.cx(18,-26,0,9,7,3.6,'#f5efe0','#c4574a');f.cil(27,-30,0,.4,.4,11,6,'#d9d4c8');s('Starlet|MOTEL',11,6,'#3a1630','#ff8ac0',27,-30.5,14,'italic 900 92px Georgia,serif');f.carro(4,-18,20,'#6a8fb5');f.carro(12,10,90,'#e3c04c');for(const[a,b]of[[12,-10],[-8,-16],[-6,8],[28,14]])f.palma(a,b,11);},
    moses(f,s){f.cx(0,0,0,17,16,5.2,'#8c7a63','#6d7075');f.cx(-3.6,-8.06,0,6.4,.15,4.2,'#d5d9dc');f.cx(4.6,-8.06,0,1.3,.12,2.4,'#333');f.jan(6.6,-8.06,1.6,1.8,1.3,'s');s('WATKINS AUTO PARTS',13,1.7,'#b7342f','#fff',0,-8.4,6);f.carro(13,-4,80,'#7a5b3c');f.carro(13,4,96,'#5c7a6b');f.carro(-13,-2,90,'#a0a4a8');f.carro(1,-14,10,'#caa24a');},
    jack(f,s){f.cx(0,0,0,42,42,9,'#3a2440','#4b3a52');f.cx(0,-21.2,0,30,.6,9,'#2a1830');f.cx(0,-23,4,18,4,.6,'#c2185b');f.cx(0,-21.6,0,5,.4,3.6,'#0c0810');for(const x of[-18,18])f.cx(x,-21.4,0,2,.8,9.6,'#ff3f7f');f.cx(0,-21.4,9,38,.8,.7,'#ff3f7f');s('JACK OF HEARTS',26,4,null,'#ff5c93',0,-22,12.2,'italic 900 92px Georgia,serif');f.em(0,-21.6,14.4,0,1,()=>{f.cx(-1.1,0,1.6,2.1,.4,1.7,'#ff2f6a');f.cx(1.1,0,1.6,2.1,.4,1.7,'#ff2f6a');f.tri([-2.2,-.2,1.6],[0,-.2,-.6],[2.2,-.2,1.6],'#ff2f6a');});f.cx(8,8,9,8,6,2.6,'#6b5a75');f.cx(-9,4,9,5,9,2,'#6b5a75');f.carro(-8,-28,4,'#1d1d24');f.carro(3,-28,0,'#7b1f34');f.palma(-23,-26,9);f.palma(23,-26,9);},
    yhotel(f,s){const W='#f4f1ea',G='#6fa6c9';f.cx(0,0,0,118,62,9,'#e9e2d4','#d5cdbb');for(let i=0;i<17;i++){const z=9+i*3.6;f.cx(-18,8,z,70,20,2.6,G);f.cx(-18,8,z+2.6,74,24,1,W);f.cx(38,2,z,18,44,i<13?2.6:0,G);if(i<13)f.cx(38,2,z+2.6,21,47,1,W);}f.cx(-18,8,70.2,30,12,4,W);f.eli(-30,-20,9,16,7,.4,20,W,'#42c6e0');f.cx(0,-34,5,34,10,1,W);for(const x of[-15,0,15])f.cx(x,-37.5,0,1.2,1.2,5,W);s('Y',13,13,null,'#ff4f9a',-18,-4.4,62,'900 92px Arial');s('THE Y VICE CITY',26,3.2,null,'#2b2b33',0,-39.2,7.4);for(const x of[-50,-38,-12,12,30,50])f.palma(x,-39,11);f.carro(-8,-44,0,'#f1c40f');f.carro(8,-44,0,'#e8443a');},
    ocean(f,s){const W='#f7f3ea',A='#7fd0d6';f.cx(0,2,0,32,36,24,W,'#dcd6c8');for(let i=0;i<7;i++){const z=1.2+i*3.3;f.cx(0,-16.2,z,30,.5,1.5,'#3c5f7c');f.cx(0,-17.3,z+1.8,33,2.2,.3,A);for(let y=-12;y<=18;y+=6){f.jan(16.05,y,z,3,1.5,'l');f.jan(-16.05,y,z,3,1.5,'o');}}f.cx(0,-17,0,5,2.6,30,A);s('OCEAN VIEW',4.2,18,'#2c9aa6','#fff',0,-18.5,19,'900 60px "Bebas Neue",Impact');f.cx(0,-19,3.6,26,5,.35,'#fff');for(const x of[-14,-7,7,14])f.palma(x,-24,10);f.carro(5,-28,0,'#f0e4c8');},
    ajax(f,s){f.cx(0,0,0,62,40,11,'#e8dccb','#c9bfb0');f.cx(0,-20.2,1,56,.4,7.5,'#2f5f80');for(let x=-27;x<=27;x+=6)f.cx(x,-20.5,0,.6,.6,10,'#fff');s('AJAX GYM',24,4.2,'#14161c','#ffd23f',0,-21,11.4);f.cx(14,6,11,22,14,3,'#d7cbb9');f.cx(-14,-4,11,16,10,.3,'#3cae9a');f.em(-14,-4,11.3,0,1,()=>{for(const x of[-5,0,5]){f.cil(x,0,0,.1,.1,2.4,5,'#eee');f.cil(x,0,2.4,1.9,.1,.8,8,'#ff7aa8');}});for(const x of[-33,33])f.palma(x,-22,10);},
    roda(f,s){const R=30,H=34,W='#f6f3ff';f.cx(0,0,0,26,16,3.5,'#e8e1f3','#cfc6de');for(const y of[-3,3]){for(const x of[-1,1]){const p=[x*15,y*2.2,0],q=[0,y,H];const w=.7;f.quad([p[0]-w,p[1],p[2]],[p[0]+w,p[1],p[2]],[q[0]+w,q[1],q[2]],[q[0]-w,q[1],q[2]],W);f.quad([p[0]+w,p[1]+.1,p[2]],[p[0]-w,p[1]+.1,p[2]],[q[0]-w,q[1]+.1,q[2]],[q[0]+w,q[1]+.1,q[2]],W);}}
      const n=28,C=['#ff5c93','#ffd23f','#45c8de','#8f7bff'];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,P=(t,r,y)=>[Math.cos(t)*r,y,H+Math.sin(t)*r];for(const y of[-2.2,2.2]){f.quad(P(a,R-.7,y),P(b,R-.7,y),P(b,R+.4,y),P(a,R+.4,y),W);f.quad(P(b,R-.7,y+.1),P(a,R-.7,y+.1),P(a,R+.4,y+.1),P(b,R+.4,y+.1),W);}
        if(i%2===0){const e=.0075;f.quad(P(a-e*4,1,0),P(a+e*4,1,0),P(a+e,R,0),P(a-e,R,0),'#ffb3d0');f.quad(P(a+e*4,1,.1),P(a-e*4,1,.1),P(a-e,R,.1),P(a+e,R,.1),'#ffb3d0');}f.cx(...[Math.cos(a)*(R+1.4),0],H+Math.sin(a)*(R+1.4)-1.6,2.2,2.6,2.2,C[i%4]);}f.cil(0,0,0,0,0,0,3,W);},
    pegassi(f,s){const W='#f5f2f7',G='#7fa6c4';f.eli(0,0,0,24,19,7,28,'#e5dfee','#cfc8dc');for(let i=0;i<44;i++){const z=7+i*3.5,k=.82+.16*Math.sin(i*.16+.6),t=i*2.2;f.em(0,0,z,t,1,()=>{f.eli(0,0,0,19.5*k,14*k,2.5,24,G);f.eli(0,0,2.5,22*k,16.4*k,.95,24,W);});}f.cil(0,0,161,7,6,5,14,W);},
    megamundo(f,s){const A='#4b5a7c',B='#c9b48a';f.cx(0,0,0,58,36,14,'#8d93a8','#aab0c2');for(let i=0;i<44;i++){const z=14+i*3.9,k=i>38?.82:i>30?.92:1;f.cx(0,0,z,34*k,28*k,2.9,A);f.cx(0,0,z+2.9,35*k,29*k,1,i>37?B:'#8f9ab8');}for(const x of[-17.6,17.6])for(const y of[-14.6,14.6])f.cx(x,y,14,1.6,1.6,152,B);f.cx(0,0,185.6,20,16,7,B);f.cil(0,0,192,.6,.15,26,6,'#e8e8f0');s('MEGAMUNDO',26,5,null,'#ffd98a',0,-13,181);},
    arena(f,s){f.eli(0,0,0,74,64,14,48,'#d9d4ea','#c9c2e0',.98);f.eli(0,0,14,78,68,3,48,'#f7f4ff','#efeafc');f.eli(0,0,17,70,60,9,48,'#a99ee0','#c6bdf0',.55);f.eli(0,0,26,38,33,3,48,'#8f82d6','#ffffff',.5);for(let i=0;i<24;i++){const a=i/24*6.283;f.cx(Math.cos(a)*75,Math.sin(a)*65,0,1.6,1.6,15,'#fff');}f.cx(0,-66,0,40,8,12,'#5d6fa5');s('SAHARA ARENA',44,6,null,'#ffb84d',0,-71,14.5);for(const x of[-40,-28,28,40])f.palma(x,-74,12);},
    estadio(f,s){const n=44,W='#dfe4f4';f.eli(0,0,0,86,86,16,n,W,W,1.02);let a=0;for(let i=0;i<9;i++){const b=(i+1)/9*1.5708;f.eli(0,0,16+Math.sin(a)*44,86*Math.cos(a),86*Math.cos(a),(Math.sin(b)-Math.sin(a))*44,n,i%2?'#cdd6ee':W,W,Math.max(.02,Math.cos(b)/Math.cos(a)));a=b;}for(const y of[-62,62]){f.cx(48,y,30,150,9,4,W);for(const x of[96,118])f.cx(x,y,0,3,5,30,W);}},
    farol(f,s){const W='#f4f0e6',R='#d2493f';f.cil(0,0,0,7,6.5,1.2,14,'#b9ad9b');for(let i=0;i<6;i++){const a=4.4-i*.33,b=4.4-(i+1)*.33;f.cil(0,0,1.2+i*4.2,a,b,4.2,16,i%2?R:W);}f.cil(0,0,26.4,3.4,3.4,.5,16,'#333');f.cil(0,0,26.9,1.7,1.7,2.8,12,'#ffe9a0');f.cil(0,0,29.7,2.3,.1,2,12,R);f.cx(9,3,0,9,7,3.4,W);f.em(9,3,0,90,1,()=>f.ag(0,0,3.4,7,9,2,R,W,.6));f.palma(-9,5,8);},
    controle(f,s){const W='#eef0f5';f.cx(0,0,0,22,18,6,'#cfd5e0','#b9c0cd');f.cil(0,0,6,4.2,3.4,48,12,W);f.cil(0,0,54,4,8.4,5,14,'#d7dce6');f.cil(0,0,59,8.4,9.2,5,14,'#2f5878','#d7dce6');f.cil(0,0,64,9.6,8.6,1.6,14,W);f.cil(0,0,65.6,.3,.1,12,5,'#e0463c');s('VCIA',9,3,null,'#2255aa',0,-4.6,44);},
    baleia(f,s){const A='#3f86c6',B='#dfeefa';f.em(0,0,0,0,1.15,()=>{const n=12,xs=[-9,-7,-3.5,0,3.5,6.2,7.4],rs=[.25,1.2,2.5,3.1,2.9,2,.5];for(let i=0;i<xs.length-1;i++)for(let j=0;j<n;j++){const a=j/n*6.283,b=(j+1)/n*6.283,P=(x,r,t)=>[x,Math.cos(t)*r,3.3+Math.sin(t)*r+(x<-6?(-6-x)*.9:0)];f.quad(P(xs[i],rs[i],a),P(xs[i+1],rs[i+1],a),P(xs[i+1],rs[i+1],b),P(xs[i],rs[i],b),Math.sin((a+b)/2)<-.35?B:A);}f.tri([-8.6,0,5.8],[-11.5,3.4,7.4],[-9.6,0,6.6],A);f.tri([-8.6,0,5.8],[-9.6,0,6.6],[-11.5,-3.4,7.4],A);f.tri([-8.6,0,5.8],[-9.6,0,6.6],[-11.5,3.4,7.4],A);f.tri([-8.6,0,5.8],[-11.5,-3.4,7.4],[-9.6,0,6.6],A);for(const y of[-2.35,2.35])f.cx(5.4,y,3.9,.6,.5,.6,'#16202c');});f.cil(11,-4,0,.25,.25,6,6,'#eee');s('WONDER WHALE',8,2.4,'#f5c431','#1f4f80',11,-4.4,7);f.palma(-12,5,9);},
    usina(f,s){const W='#e3e4ea';for(const x of[-20,20]){f.cil(x,10,0,12,12,24,24,W);for(let i=0;i<5;i++){const a=i/5*1.5708,b=(i+1)/5*1.5708;f.cil(x,10,24+Math.sin(a)*8,12*Math.cos(a),12*Math.cos(b),(Math.sin(b)-Math.sin(a))*8,24,'#cfd2dc');}}f.cx(0,-12,0,66,20,14,'#b9bdcb','#a2a7b8');f.cx(-18,-34,0,26,14,9,'#c9ccd8','#a2a7b8');for(const x of[30,40]){f.cil(x,-34,0,2.6,1.9,30,10,'#f2f2f5');f.cil(x,-34,30,1.95,1.7,10,10,'#d2493f');f.cil(x,-34,40,1.7,1.6,7,10,'#f2f2f5');}}
  };
  function desenhaModelos(){const g=new T.Group();const f=new Forma();const ps=[];
    Modelos.forEach(m=>{const X=(m.x-OX)*U,Y=-(m.y-OY)*U,r=-m.g*Math.PI/180;f.az=m.az;f.em(X,Y,0,-m.g,1,()=>D[m.m](f,(t,w,h,bg,c,x,y,z,fo)=>{if(m.az)return;const p=placa(t,w,h,bg,c,fo),q=new T.Group();q.position.set(X+x*Math.cos(r)-y*Math.sin(r),Y+x*Math.sin(r)+y*Math.cos(r),z);q.rotation.z=r;q.add(p);ps.push(q);}));});
    g.add(new T.Mesh(f.geo(),matM),...ps);g.traverse(o=>o.frustumCulled=false);return g;}

  // ---------- prédios do mapa ----------
  const PR=new Map(),grupo={};let vez=0;
    const JW=3.4,JH=3.3; // tamanho de um vão de janela
  function texJanelas(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle='rgba(60,50,110,.14)';g.fillRect(0,60,64,4);g.fillStyle='#5c6fa8';g.fillRect(14,16,36,30);g.fillStyle='#8fb0dd';g.fillRect(16,18,15,26);g.fillRect(33,18,15,26);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.anisotropy=8;return t;}
  function texLuz(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);let s=7;for(let j=0;j<4;j++)for(let i=0;i<4;i++){s=(s*73+41)%101;if(s%3){g.fillStyle=s%2?'#ffd88a':'#ffb873';g.fillRect(i*64+16,j*64+18,32,26);}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.25,.25);t.colorSpace=T.SRGBColorSpace;return t;}
  // segue a borda de uma mancha
  function borda(rot,L,s,N){const em=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&rot[y*N+x]===L,X0=s%N,Y0=s/N|0;let x=X0,y=Y0,dx=1,dy=0,g=0;const p=[];
    do{const fr=em(x+(dx-dy-1)/2,y+(dy+dx-1)/2),fl=em(x+(dx+dy-1)/2,y+(dy-dx-1)/2);let nx=dx,ny=dy;if(!fr){nx=-dy;ny=dx;}else if(fl){nx=dy;ny=-dx;}if(nx!==dx||ny!==dy||!p.length)p.push([x,y]);dx=nx;dy=ny;x+=dx;y+=dy;}while((x!==X0||y!==Y0)&&++g<40000);return p;}
  const areaS=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0)/2;
  const coberto=(x,y)=>Modelos.some(m=>Math.hypot(m.x-x,m.y-y)<m.r);
  const LIDAS=new Map(),classes=(z,tx,ty)=>{const k=`${z}/${tx}/${ty}`;let p=LIDAS.get(k);if(!p){p=Mapa.classes(z,tx*256-128,ty*256-128,512,0);LIDAS.set(k,p);p.catch(()=>{}).finally(()=>setTimeout(()=>LIDAS.delete(k),4000));}return p;};
  // prédio grande no mapa costuma ser vários colados, uns claros e outros escuros: separa pelos dois tons que a pausa usa
  function tons(c,lu,N,mp){const K=new Uint8Array(N*N),pil=new Int32Array(N*N),A=mp*mp;
    const junta=(q0,ok,v)=>{let n=0;pil[n++]=q0;v[q0]=1;for(let i=0;i<n;i++){const q=pil[i],x=q%N,y=q/N|0;if(x>0&&!v[q-1]&&ok(q-1)){v[q-1]=1;pil[n++]=q-1;}if(x<N-1&&!v[q+1]&&ok(q+1)){v[q+1]=1;pil[n++]=q+1;}if(y>0&&!v[q-N]&&ok(q-N)){v[q-N]=1;pil[n++]=q-N;}if(y<N-1&&!v[q+N]&&ok(q+N)){v[q+N]=1;pil[n++]=q+N;}}return n;};
    let v=new Uint8Array(N*N);for(let q=0;q<N*N;q++){if(c[q]!==4||v[q])continue;const n=junta(q,w=>c[w]===4,v),g=n*A>=600;let s=0;for(let i=0;i<n;i++)s+=lu[pil[i]];const t=s/n>174?1:2;
      for(let i=0;i<n;i++){const w=pil[i];if(!g){K[w]=t;continue;}const x=w%N,y=w/N|0;let a=0,b=0;for(let j=Math.max(0,y-2);j<=Math.min(N-1,y+2);j++)for(let k=Math.max(0,x-2);k<=Math.min(N-1,x+2);k++){const e=j*N+k;if(c[e]===4){a+=lu[e];b++;}}K[w]=a/b>174?1:2;}}
    for(let p=0;p<2;p++){v=new Uint8Array(N*N);for(let q=0;q<N*N;q++){if(!K[q]||v[q])continue;const k=K[q],n=junta(q,w=>K[w]===k,v);if(n*A<70){let viz=0;for(let i=0;i<n&&!viz;i++){const w=pil[i];for(const e of[w-1,w+1,w-N,w+N])if(K[e]&&K[e]!==k){viz=1;break;}}if(viz)for(let i=0;i<n;i++)K[pil[i]]=3-k;}}}
    return K;}
  async function bloco(z,tx,ty){ // janela de 512 px com a peça no centro: prédio inteiro fica com a peça onde está o meio dele
    const N=512,R=await classes(z,tx,ty);if(!R)return null;const{c,lu}=R,un=1024/(4*2**z),px=un/256,mp=px*U;
    if(!c.includes(4))return null;
    const K=tons(c,lu,N,mp),rot=new Int32Array(N*N),pil=new Int32Array(N*N);let lab=0;const P=[],NR=[],CO=[],UV=[],RP=[],RU=[],RC=[],LN=[];
    const O=[(tx*un-un/2-OX)*U,-(ty*un-un/2-OY)*U]; // canto da janela em metros
    const me=(x,y)=>[O[0]+x*mp,O[1]-y*mp];
    for(let s=0;s<N*N;s++){if(c[s]!==4||rot[s])continue;lab++;let n=0,ar=0,sx=0,sy=0,sl=0,a0=N,a1=0,b0=N,b1=0;pil[n++]=s;rot[s]=lab;
      for(let i=0;i<n;i++){const q=pil[i],x=q%N,y=q/N|0;ar++;sx+=x;sy+=y;sl+=lu[q];if(x<a0)a0=x;if(x>a1)a1=x;if(y<b0)b0=y;if(y>b1)b1=y;
        const kt=K[s];if(x>0&&K[q-1]===kt&&!rot[q-1]){rot[q-1]=lab;pil[n++]=q-1;}if(x<N-1&&K[q+1]===kt&&!rot[q+1]){rot[q+1]=lab;pil[n++]=q+1;}if(y>0&&K[q-N]===kt&&!rot[q-N]){rot[q-N]=lab;pil[n++]=q-N;}if(y<N-1&&K[q+N]===kt&&!rot[q+N]){rot[q+N]=lab;pil[n++]=q+N;}}
      let m2=ar*mp*mp;if(m2<18||ar<14)continue;const L=lab;let grande=a0===0||b0===0||a1===N-1||b1===N-1,com=s;
      if(grande){ // maior que a janela: cada peça desenha só o seu pedaço, com altura igual para todas
        for(let i=0;i<n;i++){const q=pil[i],x=q%N,y=q/N|0;if(x<128||x>=384||y<128||y>=384)rot[q]=-L;}com=-1;for(let i=0;i<n;i++)if(rot[pil[i]]===L&&(com<0||pil[i]<com))com=pil[i];if(com<0)continue;}
      else{const mx=sx/ar,my=sy/ar;if(mx<128||mx>=384||my<128||my>=384)continue;}
      const uxy=[tx*un-un/2+sx/ar*px,ty*un-un/2+sy/ar*px];if(coberto(...uxy))continue;const tp=m2>160&&Pintados.find(m=>Math.hypot(m.x-uxy[0],m.y-uxy[1])<m.r);
      let an=Mapa.simplifica(borda(rot,L,com,N),z===6?1.8:1.2);if(an.length<3)continue;
      if(!grande){an=Mapa.endireita(an);an=Mapa.simplifica(an,z===6?2.6:1.7);if(an.length<3)continue;an=Mapa.endireita(an);const t=Mapa.angulo(an),C=Math.cos(t),S=Math.sin(t),q=an.map(([x,y])=>[x*C+y*S,y*C-x*S]),xs=q.map(v=>v[0]),ys=q.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
        if(ar/((x1-x0)*(y1-y0))>(m2<500?.74:.88))an=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>[x*C-y*S,x*S+y*C]);}
      let per=0;an.forEach((a,i)=>{const b=an[(i+1)%an.length];per+=Math.hypot(a[0]-b[0],a[1]-b[1]);});per*=mp;const larg=2*m2/Math.max(per,1);
      const tom=sl/ar,ce=Math.exp(-(((uxy[0]-498)/10)**2+((uxy[1]-515)/26)**2)),oc=Math.exp(-(((uxy[0]-574)/7)**2+((uxy[1]-480)/45)**2)),esc2=Math.max(0,Math.min(1,(184-tom)/14)); // telhado escuro = prédio alto
      const trilho=larg<15&&per>200;let h=m2<70?2.6:m2<420?3.2+m2*.003:4.4+Math.min(4.2,Math.sqrt(m2)*.07);
      if(!trilho&&!grande&&m2>180&&m2<9000){const k=Math.sqrt(m2);const ba=Math.max(Math.exp(-(((uxy[0]-500)/5)**2+((uxy[1]-482)/11)**2)),Math.exp(-(((uxy[0]-510)/8)**2+((uxy[1]-544)/8)**2)));h+=Math.max(ce,ba)*Math.min(130,k*(1.2+2.6*esc2))+oc*Math.min(26,k*(.35+.6*esc2));if(esc2>.4&&ce<.2)h+=Math.min(14,k*.35*esc2);}
      if(grande)h=ce>.3?16:11;let b=0;if(trilho){b=5.5;h=7.2;}if(tp)h=tp.h;
      // telhado de duas águas: procura a cumeeira no desenho do telhado
      let ag=null;const th=Mapa.angulo(an),C=Math.cos(th),S=Math.sin(th);
      if(!tp&&!grande&&!trilho&&m2<2600&&h<20){const q=an.map(([x,y])=>[x*C+y*S,y*C-x*S]),xs=q.map(v=>v[0]),ys=q.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=x1-x0,d=y1-y0;
        if(ar/(w*d)>.8&&w>5&&d>5){const am=(u,v)=>{const X=x0+w*u,Y=y0+d*v,i=(X*C-Y*S)|0,j=(X*S+Y*C)|0;return i<0||j<0||i>=N||j>=N?0:lu[j*N+i];};
          const prova=e=>{const f=k=>{let s=0;for(let i=0;i<9;i++)s+=e?am(k,.2+i*.075):am(.2+i*.075,k);return s/9;};const a=(f(.2)+f(.3)+f(.38))/3,b=(f(.62)+f(.7)+f(.8))/3,m=Math.min(f(.46),f(.5),f(.54)),ra=Math.abs(f(.2)-f(.38))+Math.abs(f(.62)-f(.8));return Math.abs(a-b)*1.2+Math.max(0,Math.min(a,b)-m)*1.1-ra*.9;};
          const p1=prova(true),p2=prova(false);if(Math.max(p1,p2)>2)ag={x0,x1,y0,y1,e:p1>p2};}}
      const base=K[s]===1?CLARO:ESCURO,tinta=n=>sombra(tp?rgb(tp.c):base,.945-.03*n[0]-.015*n[1]),teto=sombra(tp?rgb(tp.t):base,1),agua=n=>sombra(base,1+.15*n[1]-.05*n[0]),CP=tp&&cores(tp.c),LI=(a,za,c2,zc)=>{const A=me(...a),B=me(...c2);LN.push(A[0],A[1],za,B[0],B[1],zc);};
      const par=(a,c2,z0,za,zb)=>{const A=me(...a),B=me(...c2),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,cp=tinta([nx,ny]),cego=h<2.6||(m2>1100&&h<13)||trilho||l<2.2,u=cego?0:Math.max(1,Math.round(l/JW)),v=x=>cego?0:x/JH;
        for(const[q,zz,uu]of[[A,z0,0],[A,za,0],[B,zb,u],[A,z0,0],[B,zb,u],[B,z0,u]]){P.push(q[0],q[1],zz);NR.push(nx,ny,0);CO.push(...cp);UV.push(uu,v(zz));}
        if(tp&&tp.j&&l>3){const n=Math.max(1,Math.round(l/3.2)),J=cores(tp.j),ux=dx/l,uy=dy/l,e=.12;for(let zz=1;zz+2<za;zz+=3.1)for(let i=0;i<n;i++){const s=(i+.5)/n*l-.85,p=[[s,zz],[s+1.7,zz],[s+1.7,zz+1.7],[s,zz+1.7]].map(([q,w])=>[A[0]+ux*q+nx*e,A[1]+uy*q+ny*e,w]);for(const i of[0,1,2,0,2,3]){P.push(...p[i]);NR.push(nx,ny,0);CO.push(...J);UV.push(.1,.5);}}}LI(a,z0,a,za);LI(a,za,c2,zb);if(z0>0)LI(a,z0,c2,z0);};
      const tel=(q,zz,k=1)=>{const M=me(...q);RP.push(M[0],M[1],zz);RU.push(q[0]/N,1-q[1]/N);RC.push(...teto);};
      if(areaS(an)<0)an.reverse();
      if(ag){const{x0,x1,y0,y1,e}=ag,w=e?x1-x0:y1-y0,hh=Math.min(5.5,w*mp*.26),V=(X,Y)=>[X*C-Y*S,X*S+Y*C],q=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(v=>V(...v)),m1=e?V((x0+x1)/2,y0):V(x0,(y0+y1)/2),m22=e?V((x0+x1)/2,y1):V(x1,(y0+y1)/2);
        for(let i=0;i<4;i++)par(q[i],q[(i+1)%4],0,h,h);
        const emp=(a,b2,m)=>{const A=me(...a),B=me(...b2),Mm=me(...m),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;for(const[q,zz]of[[A,h],[Mm,h+hh],[B,h]]){P.push(q[0],q[1],zz);NR.push(-dy/l,dx/l,0);CO.push(...tinta([-dy/l,dx/l]));UV.push(.1,.5);}};
        const D1=me(...q[0]),D2=me(...q[1]),D3=me(...q[3]),un2=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,s=Math.hypot(hh,w*mp/2);return[(a[0]-b[0])/l*hh/s,(a[1]-b[1])/l*hh/s,w*mp/2/s];},lado=(l,n)=>{const cq=agua(n);for(const[v,zz]of l){const M=me(...v);P.push(M[0],M[1],zz);UV.push(.1,.5);CO.push(...cq);NR.push(...n);}};
        LI(m1,h+hh,m22,h+hh);const cu=e?[[q[0],m1],[q[1],m1],[q[2],m22],[q[3],m22]]:[[q[1],m22],[q[2],m22],[q[3],m1],[q[0],m1]];cu.forEach(([a,b])=>LI(a,h,b,h+hh));
        if(e){emp(q[0],q[1],m1);emp(q[2],q[3],m22);lado([[q[0],h],[q[3],h],[m22,h+hh],[q[0],h],[m22,h+hh],[m1,h+hh]],un2(D1,D2));lado([[q[1],h],[m1,h+hh],[m22,h+hh],[q[1],h],[m22,h+hh],[q[2],h]],un2(D2,D1));}
        else{emp(q[1],q[2],m22);emp(q[3],q[0],m1);lado([[q[0],h],[m1,h+hh],[m22,h+hh],[q[0],h],[m22,h+hh],[q[1],h]],un2(D1,D3));lado([[q[3],h],[q[2],h],[m22,h+hh],[q[3],h],[m22,h+hh],[m1,h+hh]],un2(D3,D1));}
      }else{an.forEach((a,i)=>par(a,an[(i+1)%an.length],b,h,h));const v=an.map(a=>new T.Vector2(a[0],a[1]));for(const f of T.ShapeUtils.triangulateShape(v,[]))for(const i of f)tel(an[i],h);
      }
    }
    if(!P.length)return null;const mp2=noite()?matN:matP;
    const bg=(p,at)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));for(const k in at)g.setAttribute(k,new T.Float32BufferAttribute(at[k][0],at[k][1]));return g;};
    const pa=new T.Mesh(bg(P,{normal:[NR,3],color:[CO,3],uv:[UV,2]}),mp2);
    const te=new T.Mesh(bg(RP,{uv:[RU,2],color:[RC,3]}),matT);
    pa.frustumCulled=te.frustumCulled=false;const g=new T.Group();const ln=new T.LineSegments(bg(LN,{}),matL);ln.frustumCulled=false;g.add(pa,te,ln);return g;}
  const solta=g=>{if(!g)return;predG.remove(g);g.children.forEach(m=>m.geometry.dispose());};
  async function atualiza(){if(!E.viva)return;const z=Mapa.zoom(),eu=++vez,novo=new Set();
    if(Mapa.tresD&&z>=3.1){const n=z<4.15?4:z<5.3?5:6,un=1024/(4*2**n),q=gl.getBounds(),[x0,y0]=Mapa.inv(q.getNorthWest()),[x1,y1]=Mapa.inv(q.getSouthEast()),[cx,cy]=Mapa.inv(gl.getCenter()),ts=[];
      for(let x=Math.floor(x0/un);x<=x1/un;x++)for(let y=Math.floor(y0/un);y<=y1/un;y++){const d=Math.hypot((x+.5)*un-cx,(y+.5)*un-cy);if(d<(n===6?34:n===5?80:150))ts.push([x,y,d]);}
      ts.sort((a,b)=>a[2]-b[2]).splice(n===6?80:90);ts.forEach(([x,y])=>novo.add(`${n}/${x}/${y}`));
      let t=performance.now();ts.forEach(([x,y],i)=>{if(i<24&&!PR.has(`${n}/${x}/${y}`))classes(n,x,y).catch(()=>{});});
      for(const[x,y]of ts){const k=`${n}/${x}/${y}`;if(!PR.has(k)){const g=await bloco(n,x,y).catch(()=>null);if(PR.has(k)){solta(g);}else PR.set(k,g);if(eu!==vez)return;
          if(performance.now()-t>40){await new Promise(r=>setTimeout(r));if(eu!==vez)return;t=performance.now();}}
        const g=PR.get(k);if(g&&!g.parent){predG.add(g);gl.triggerRepaint();}if(g)g.visible=true;}}
    for(const[k,g]of PR)if(!novo.has(k)){if(g)g.visible=false;if(PR.size>170){solta(g);PR.delete(k);}}
    gl.triggerRepaint();}
  E.atualiza=atualiza;
  E.luz=()=>{if(!E.viva)return;const n=noite();sol.intensity=n?.7:2.1;ceu.intensity=n?.9:2.3;ceu.color.set(n?'#6a6fb5':'#ffffff');ceu.groundColor.set(n?'#2a2348':'#b9c4d6');matN.color.set('#7f7ab8');matT.color.set(n?'#6a67a0':'#ffffff');matL.color.set(n?'#2c2748':'#8096ba');
    for(const[k,g]of PR)solta(g);PR.clear();atualiza();};
  E.ver=on=>{vivo=on;if(!E.viva){if(on)liga();return;}if(!on)for(const g of PR.values())if(g)g.visible=false;etiquetas();gl.triggerRepaint();atualiza();};

  // nomes dos lugares desenhados
  const mk=[];function etiquetas(){const z=Mapa.zoom(),on=z>4.9&&Mapa.tresD;mk.forEach(m=>{const d=m.e.style.display;const q=on?'':'none';if(d!==q)m.e.style.display=q;});}
  function poeEtiquetas(){[...Modelos,...Pintados].forEach(m=>{const e=document.createElement('button');e.className='nome3d';e.textContent=m.n;e.onclick=v=>{v.stopPropagation();if(typeof abreItem==='function')abreItem(m.id);};e.style.display='none';new maplibregl.Marker({element:e,anchor:'top',offset:[0,16]}).setLngLat(Mapa.ll(m.x,m.y)).addTo(gl);mk.push({e});});etiquetas();gl.on('zoom',etiquetas);}

  const camada={id:'cena3d',type:'custom',renderingMode:'3d',
    onAdd(_,g){ren=new T.WebGLRenderer({canvas:gl.getCanvas(),context:g,antialias:true});ren.autoClear=false;ren.outputColorSpace=T.SRGBColorSpace;},
    render(g,mat){const zz=Mapa.zoom();if(!vivo||zz<3.1)return;const sobe=Math.min(1,(zz-3.1)/.9),al=Math.max(.02,sobe*sobe*(3-2*sobe));predG.scale.z=al;modG.scale.z=al;modG.visible=zz>3.7;const m=new T.Matrix4().fromArray(mat.defaultProjectionData?mat.defaultProjectionData.mainMatrix:mat),l=new T.Matrix4().makeTranslation(mc.x,mc.y,0).scale(new T.Vector3(esc,-esc,esc));cam.projectionMatrix=m.multiply(l);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();ren.resetState();ren.render(cena,cam);ren.resetState();}};
  // o 3D só é baixado quando a pessoa usa a vista 3D
  let ligando=false;const liga=async()=>{if(ligando)return;ligando=true;try{T=await import('https://unpkg.com/three@0.160.0/build/three.module.min.js');}catch(e){console.warn('three.js não carregou; usando os blocos simples',e);ligando=false;return;}
    cena=new T.Scene();cam=new T.Camera();sol=new T.DirectionalLight('#fff4e0',2);sol.position.set(-.45,-.75,1);ceu=new T.HemisphereLight('#ffffff','#b9c4d6',2);cena.add(sol,ceu);
    texJ=texJanelas();matL=new T.LineBasicMaterial({color:'#6f84ad'});matP=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});matT=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});matN=new T.MeshLambertMaterial({map:texJ,vertexColors:true,side:T.DoubleSide,emissive:'#ffffff',emissiveMap:texLuz()});predG=new T.Group();cena.add(predG);matM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    try{await document.fonts.load('40px "Bebas Neue"');}catch(e){}
    modG=desenhaModelos();cena.add(modG);gl.addLayer(camada);E.viva=true;E.luz();poeEtiquetas();Mapa.refaz();let t;gl.on('moveend',()=>{clearTimeout(t);t=setTimeout(atualiza,90);});};
  Mapa.quandoPronto(()=>{if(Mapa.tresD)liga();});
  return E;
})();

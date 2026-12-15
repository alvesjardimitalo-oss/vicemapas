// Passo a passo dos roubos e extras: primeiro sem ser visto, depois rendendo, com os botões do PlayStation.
// No texto, {R2} {L2} {R1} {L1} {L3} {R3} {X} {O} {Q} {T} {cima} {baixo} {esq} {dir} viram botões.
const _sv=d=>`<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">${d}</svg>`;
const BT={X:[_sv('<path d="M3 3l10 10M13 3L3 13"/>'),'x','X'],O:[_sv('<circle cx="8" cy="8" r="5.6"/>'),'o','Bolinha'],Q:[_sv('<path d="M3 3h10v10H3z"/>'),'q','Quadrado'],T:[_sv('<path d="M8 2.4l6 10.6H2z"/>'),'t','Triângulo'],cima:['▲','d'],baixo:['▼','d'],esq:['◀','d'],dir:['▶','d']};
const bot=h=>h.replace(/\{(\w+)\}/g,(m,k)=>BT[k]?`<kbd class="bt ${BT[k][1]}"${BT[k][2]?` title="${BT[k][2]}" aria-label="${BT[k][2]}"`:''}>${BT[k][0]}</kbd>`:`<kbd class="bt l">${k}</kbd>`);

// ---------- como pegar, por tipo ----------
const NOCAUTE='Alguém no caminho? Agache com {O}, chegue por trás, segure {R2} para agarrar e aperte {Q} várias vezes até a pessoa apagar. Esconda o corpo.';
const FORA='Saia por onde entrou, tire a máscara longe de testemunhas e câmeras, e só então ande normal.';
const RENDE='Máscara só na hora de entrar. Mire com {L2} no atendente e aperte {Q} para ameaçar. Não abaixe a arma: alguns reagem.';
const VEIC_F=['Segure {cima} para abrir o WAiNK, aponte para o veículo e segure {R1}: mostra alarme, rastreador e se é sem chave.','Aperte {T}. Trancado no capítulo 1, só quebrando o vidro com {Q}.','Do capítulo 2 em diante, Slim Jim, que o Moses dá: abre sem tocar o alarme.','Sem chave: só liga com o Key Cloner, no capítulo 3.','Com rastreador avançado, corra até despistar.'];
const PASSOS={
  safe:{f:['Dê uma volta no lugar antes: veja portas dos fundos, janelas abertas, câmeras e quem está dentro.','Entre agachado {O} pelo lado sem gente. Porta trancada: {T} e Snap Gun, que o Yasmani dá no capítulo 3. Gire o analógico esquerdo até encaixar e aperte {R2}. Antes disso, só porta aberta.',NOCAUTE,'Aperte {L3}+{R3} (Foco): o que dá para pegar ou ler fica destacado. Procure bilhete, computador ou quadro com a senha.','No cofre, aperte {T}. Com teclado, digite a senha. Sem teclado, gire o analógico direito devagar até travar em cada ponto.',FORA],
    r:['Tem alguém armado ou não dá para passar: mire com {L2} e ameace com {Q}. Se for funcionário, aperte {Q} de novo para pedir a senha.','Sem senha e sem tempo: bomba adesiva na porta do cofre. Faz barulho, chama a polícia e pode queimar parte do dinheiro.']},
  smash:{f:['Passe na frente sem máscara e conte câmeras, seguranças e saídas.','Vá para os fundos. Porta trancada: {T} e Snap Gun (capítulo 3), analógico esquerdo e {R2}. Agache com {O} antes de abrir.','Desligue o painel do alarme, se houver, e apague a gravação das câmeras na sala dos funcionários.',NOCAUTE,'Procure a senha na sala do fundo: bilhete na mesa, computador ou no bolso do segurança. Use {L3}+{R3} para destacar.','Abra o cofre com {T}. Deixe as vitrines para o fim: quebrar vidro dispara o alarme.',FORA],
    r:[RENDE,'Peça o dinheiro com {T}. Aperte {Q} de novo se aparecer a opção de pedir a senha do cofre.','Quebre as vitrines com {Q} e recolha com {T}. Saia em menos de um minuto: a polícia já foi chamada.','Venda as joias ao Yasmani.']},
  store:{f:['Entre sem máscara, olhe onde ficam o caixa e a porta dos funcionários.','Dê a volta e entre pelos fundos, agachado {O}. Porta trancada: {T} e Snap Gun (capítulo 3).',NOCAUTE,'Apague a gravação na sala dos funcionários e veja se há cofre pequeno no escritório.','Cofre sem teclado: gire o analógico direito até travar. Com teclado: procure a senha no escritório.',FORA],
    r:[RENDE,'Pegue o dinheiro do caixa com {T} e pergunte a senha com {Q}.','Vigie os clientes com {L2}. Quem corre para fora chama a polícia.','Saia, vire a esquina, tire a máscara e troque de roupa.']},
  bank:{f:['Só vale depois de Análise de Crédito, no capítulo 3: você ganha o bloqueador de tinta das notas marcadas.','Olhe o banco sem máscara: câmeras, segurança, porta dos fundos e painel do alarme.','Entre pelos fundos ou pela garagem quando houver, com {O}. Apague o segurança por trás com {R2} e depois {Q}.','Procure painel de alarme e de câmera. Banco costuma não ter o comando de desligar o alarme (1 fonte): conte com a polícia.','Pegue as notas dos caixas e, se tiver, o cofre pequeno da sala do gerente.',FORA],
    r:['Dois jogadores de história ajudam: segure {dir} e mande o parceiro vigiar os reféns.',RENDE,'Recolha o dinheiro caixa por caixa com {T}. Não atire: tiro traz a polícia na hora.','Deixe um carro ligado na porta: dois toques em {T} ao descer mantém o motor ligado.','Lave as notas marcadas com o Yasmani.']},
  vault:{f:['O cofre grande só abre com acesso: faça “That’s Where The Money Is…” e siga o carro-forte, ou pague a dica de US$ 10.000.','A porta do cofre não explode com bomba.','Entre pelos fundos ou pela garagem, agachado {O}, e apague os seguranças um a um: {R2}, depois {Q}.','Se houver painel de câmera ou alarme, desligue antes de abrir. Nem todo banco tem.','Encha as bolsas e leve para o porta-malas. Van leva 12 bolsas.'],
    r:['Com alarme, o jogo dá 4 estrelas de uma vez: tenha a fuga pronta e colete no corpo.','Renda os funcionários com {L2} e {Q}, deixe o parceiro vigiando com {dir}.','Fuja por rua estreita, troque de carro numa garagem e mude de roupa.']},
  payday:{f:['Só vale depois de Análise de Crédito, no capítulo 3: antes disso a tinta estraga as notas.','Entre pelos fundos com a Snap Gun, agachado {O}.',NOCAUTE,'Veja os números destacados perto dos computadores: costuma ser a senha. Aperte {L3}+{R3} para achar.','Abra o cofre da sala de trás com {T} e digite a senha.',FORA],
    r:[RENDE,'Pegue o dinheiro com {T} e peça a senha com {Q}.','Vá ao cofre da sala de trás, pegue tudo e saia antes da segunda viatura.']},
  gang:{f:['Leve silenciador e binóculo. De longe, marque os guardas com o binóculo.','Entre pelos fundos: buraco na cerca, porta lateral ou escada do telhado. Vá agachado {O}.','Um de cada vez: assobie com {L2} mirando, ou jogue uma garrafa com {R2}, para tirar o guarda do lugar.','Agarre por trás com {R2} e aperte {Q} até apagar. Esconda o corpo antes do próximo.','Pegue primeiro os itens principais: cofre, arma, relógio e carro. O esconderijo só conta quando todos forem pegos.',FORA],
    r:['Foi visto: cobertura com {R1}, mire com {L2} e atire com {R2}. Não fique em campo aberto.','Use {L3}+{R3} (Foco) para derrubar dois ou três seguidos. Marca amarela = apaga sem matar; vermelha = mata.','Cure com {L1} segurado e {Q}. Limpe a sala, pegue os itens principais e saia de carro.','A gangue volta depois de alguns dias do jogo: dá para buscar o que faltou.']},
  kittylab:{f:['Ache a van da lavanderia: ela fica estacionada perto do laboratório.','Há um ou dois guardas na porta. Chegue por trás agachado {O}, segure {R2} e aperte {Q} até apagar.','Entre, destrua ou pegue o que o jogo destacar e recolha as drogas com {T}.','Venda tudo ao Tyrone.'],
    r:['Se atirarem, pegue cobertura com {R1} e derrube do mais perto para o mais longe.','A polícia só vem se alguém de fora ouvir: feche a porta e saia pelo beco.']},
  loot:{f:['Não precisa de senha. Veja se há dono por perto: caixa dentro de quintal ou loja conta como roubo se alguém olhar.','Chegue agachado {O} e abra com {T}.'],r:['Alguém viu: ande para longe e quebre a linha de visão. Se chamarem a polícia, saia da área marcada no mapa.']},
  towatm:{f:['Precisa de um guincho ou picape com gancho. Vá de madrugada, quando há menos gente.','Encoste de ré, prenda o gancho no caixa eletrônico e acelere em linha reta até arrancar.','Arraste até um beco sem gente e recolha o dinheiro com {T}.'],r:['O barulho chama a polícia: não pare na rua principal. Solte, recolha e troque de carro.']},
  package:{f:['Chegue perto e siga o brilho. Alguns ficam atrás de tábua ou grade e pedem pé de cabra.','Pegue com {T}.'],r:null},
  watch:{f:['O relógio costuma estar num quarto ou escritório. Entre quando não houver carro na garagem.','Janela ou porta dos fundos, agachado {O}.',NOCAUTE,'Use {L3}+{R3} para destacar o relógio e pegue com {T}. Venda ao Yasmani ou guarde.'],r:['Morador acordou: mire com {L2} e aperte {Q}. Ele costuma se render. Pegue e saia em seguida.']},
  weapon:{f:['Chegue perto, aperte {L3}+{R3} se não achar e pegue com {T}.','Se estiver dentro de uma casa, entre agachado {O} pelos fundos.'],r:null},
  scoop:{f:['Precisa da serra de corte: ela vem na missão Conheça os Heders, no capítulo 3.','Há vigia? Chegue por trás e apague com {R2} e {Q}. A serra faz barulho.','Na trava, segure {R2} e acompanhe a barra até cortar.','Outro contêiner na frente: empurre com um veículo pesado.'],r:null},
  flamingo:{f:['O certo tem bico branco com ponta preta. Os de enfeite têm bico amarelo e preto e não quebram.','Vários juntos? {L3}+{R3}: o certo brilha.','Com gente perto, quebre com arma branca ou silenciada. Tiro chama a polícia.','Pegue os meios tijolos com {T}. São de 1 a 4. Venda a quem compra droga: no fim, o Tyrone é quem paga mais.'],r:null},
  vehicle:{f:VEIC_F,r:null}};

// ---------- detalhes de cada esconderijo ----------
// l: o que levar, e: entrada e senha confirmadas
const GANGUE={
 'gang-operation-001':{l:'Rifle Kingfishers W-22 com silenciador',e:['Fica numa ilha: vá de barco e pare longe, do lado sem cais.']},
 'gang-operation-002':{l:'Revólver Akulus e dois cofres',e:['O primeiro cofre fica no barraco dos Kingfishers e não tem teclado.','Dentro dele, o bloco de notas dá a senha do cofre do cais: 6769.']},
 'gang-operation-003':{l:'Rifle Kingfishers Laird 350 e um cofre sem senha',e:['Há um tigre no motel. Não abra a jaula se quiser sair sem barulho.']},
 'gang-operation-004':{l:'Escopeta Gutterball Moreland 850, relógio Crowex Octane Orca e o cofre',e:['Entre pelo telhado.','O cofre fica no escritório pequeno, no canto nordeste. Senha 0300.','Chamar a polícia para limpar o lugar não funciona aqui.']},
 'gang-operation-005':{l:'Vatra da gangue, picape Truth & Justice Caracara e um cofre sem senha'},
 'gang-operation-006':{l:'VF5C Scrapper, Vapid Firebug Dominator e o cofre',e:['O cofre fica no quarto do tenente. Senha 6969.','Se a polícia entrar atrás de você, ela briga com a gangue: dá para usar isso a seu favor.']},
 'gang-operation-007':{l:'Picape Smuggler Caracara, rifle Clunker 556 e dois cofres',e:['Pule a cerca de metal ou passe pelo vão entre os portões.','No andar de cima, a parede tem um mapa com as senhas: Brooks 6823, Kingpin 0300 e La Cascara 6969. Fotografe.']},
 'gang-operation-008':{l:'Rifle 556 da Kolt & Associates e um cofre sem senha'},
 'gang-operation-009':{l:'KZ-59 Marabunta Grande, Albany Teniente Manana e o cofre',e:['A senha 7777 está na parede de uma sala ao lado.']},
 'gang-operation-010':{l:'Type 9 Marabunta Grande, Albany Verdant Buccaneer e dois cofres'},
 'gang-operation-011':{l:'KZ-59 dourada, relógio Crowex Octane Elite e o cofre',e:['Senha 1886. Uma fonte diz 1887: se a primeira falhar, tente essa.']},
 'gang-operation-012':{l:'Throttler Verro, moto Searing Zombie Bobber e o cofre',e:['A senha 2121 está circulada de vermelho num bloco, dentro do laboratório.']},
 'gang-operation-013':{l:'Revólver Ride Free H&L .38, moto LCC Monarch Avarus e o cofre',e:['Senha 1982.']},
 'gang-operation-014':{l:'Escopeta KVGA-12 da Final Chapter e um cofre sem senha'},
 'gang-operation-015':{l:'K17 da San4San, Buckingham Bourbon Windsor e um cofre sem senha'},
 'gang-operation-016':{l:'W-10 Chromium e Pegassi Charred Toros',e:['Entre pela porta dos fundos, agachado.']},
 'gang-operation-017':{l:'Só os dois cofres',e:['O cofre da sala do fundo tem um bilhete. Atravesse o beco, suba a escada: terceira porta da direita.','O segundo cofre abre com 4124.']},
 'gang-operation-018':{l:'KZ-59 da San4San, Declasse Gin Tulip rosa e o cofre',e:['A senha 4444 está num papel colado na geladeira.']},
 'gang-operation-019':{l:'Gorse 425 da San4San e o cofre'},
 'gang-operation-020':{l:'K17 da PTT Youngin$ e relógio Novak Laurent Argonaut'},
 'gang-operation-021':{l:'Relógio B&G Ark Royal Ashore'},
 'gang-operation-022':{l:'VF5 da Guardia Brothers, relógio B&G Ark Royal Ashore e o cofre',e:['São dois lugares da Saber. Senhas relatadas: 1122 no prédio e 8046 no pátio.']},
 'gang-operation-023':{l:'FRA da Guardia Brothers, Nightlife Schafter, um relógio e o cofre',e:['Suba no telhado, desça pela abertura e limpe de cima para baixo.','Senha 1965.']},
 'gang-operation-024':{l:'ES18 Guardian, Dundreary Cherry Bomb Chino e o cofre',e:['São dois lugares da Saber. Senhas relatadas: 8046 no pátio e 1122 no prédio.']},
 'gang-operation-025':{l:'Só o cofre, sem senha, e um esconderijo extra',e:['O papagaio fala “generator”: atrás do gerador amarelo há uma saída de ar com mais loot.']},
 'gang-operation-026':{l:'Imponte Bloodbath Phoenix e um cofre sem senha'},
 'gang-operation-027':{l:'Pistola Quarter Mile ES9, Purple Drank Emerus com nitro e o cofre',e:['Senha relatada: 5800.']},
 'gang-operation-028':{l:'GRX 556, relógio Crowex Octane Midas, Canis Gunrunner Kamacho e o cofre',e:['Suba a escada de fora e entre pela portinhola do telhado.','Senha 9256. Ela também aparece no computador, depois da sala do cofre.']},
 'gang-operation-029':{l:'Só o cofre',e:['A porta pede senha: 1426. Segurança baixa, boa para começar.']},
 'gang-operation-030':{l:'Só o cofre',e:['Segurança baixa, boa para começar. Chamar a polícia para limpar o lugar não funciona aqui.']},
 'gang-operation-031':{l:'Só o cofre, sem senha',e:['Segurança baixa, boa para começar.']},
 'gang-operation-032':{l:'Só o cofre',e:['A senha está num papel na segunda mesa de quem entra. Relatadas: 0278 e 5594.']},
 'gang-operation-033':{l:'Só o cofre, no fundo'},
 'gang-operation-034':{l:'Escopeta Shortstraw, Devil’s Rope Gauntlet e um cofre sem senha'},
 'gang-operation-036':{l:'Rifle Kingpin Heathen, Progen Royal Ruby Emerus e dois cofres no arsenal'},
 'gang-operation-037':{l:'Pistola Zodiac Nipper .38 e o cofre'},
 'gang-operation-038':{l:'Vatra Chronic, Vapid Cultivator Sandking e um cofre sem senha',e:['O cofre fica no escritório de cima, na ponta oeste.']},
 'gang-operation-039':{l:'DSG9 Eris Fresh, moto Maibatsu Tropical Manchez e um cofre sem senha'},
 'gang-operation-041':{l:'Escopeta Hostile Super400 e o cofre'},
 'gang-operation-042':{l:'VF-G1 La Polilla Negra, relógio B&G Ark Royal Quantum, Canis Black Moth Kamacho e o cofre',e:['Senha 1819.']},
 'gang-operation-046':{l:'Cerca de US$ 1.000 em erva',e:['Apague o homem da frente e entre na sala: é uma plantação pequena.']}};

// ---------- entradas confirmadas de outros lugares ----------
const ENTRA={
 'safe-038':['Primeiro cofre do parque, no barraco dos Kingfishers: não tem teclado. O bloco dentro dele dá a senha do cais.'],
 'safe-319':['Entre pela garagem ao lado: o atendente não vê e o alarme não toca.'],
 'safe-091':['Arrombe pelo estacionamento dos fundos e entre à esquerda. Há uma caixa no telhado também.'],
 'safe-320':['Pelo beco dos fundos, a porta está destrancada.'],
 'safe-321':['Abra a porta de enrolar dos fundos e passe pela porta do escritório.'],
 'safe-322':['Entre pela garagem onde está a moto.'],
 'safe-043':['No escritório dá para desligar o alarme e as câmeras.'],
 'safe-085':['Dispara um alarme, mas dá tempo. Charutos no térreo, dinheiro no escritório de cima.'],
 'safe-140':['O segurança carrega a senha 9010: apague por trás e reviste com {T}.'],
 'safe-132':['A senha está ao lado do caixa. O cofre fica na sala de trás.'],
 'safe-137':['A senha está num papel, na mesa da própria sala de trás.'],
 'safe-129':['A senha são os números destacados acima dos computadores.'],
 'safe-100':['A senha fica pendurada onde você apaga a gravação, no térreo. O cofre é no andar de cima.'],
 'safe-052':['A senha está logo abaixo da carta colecionável.'],
 'safe-136':['Entre pela doca de carga.'],
 'safe-138':['Suba a escada lateral do navio, pule a grade e procure a porta vermelha.'],
 'bank-021':['É o mais fácil dos cofres grandes: entre pela garagem dos fundos.']};

// ---------- senhas ----------
// c: senhas; t: fixa | varia (uma destas) | relato (jogador contou); d: onde ler
const SENHA={
 'gang-operation-002':{c:['6769'],t:'fixa',d:'É a do cofre do cais. O do barraco não tem teclado.'},
 'gang-operation-007':{c:['6823'],t:'fixa',d:'Serve em um dos cofres. O outro não pede senha.'},'gang-operation-011':{c:['1886','1887'],t:'relato'},
 'gang-operation-017':{c:['4124'],t:'fixa',d:'É a do segundo cofre. O da sala do fundo não tem teclado.'},
 'gang-operation-022':{c:['1122','8046'],t:'relato'},'gang-operation-024':{c:['8046','1122'],t:'relato'},'gang-operation-027':{c:['5800'],t:'relato'},
 'gang-operation-032':{c:['0278','5594'],t:'varia',d:'Num papel, na segunda mesa de quem entra.'},'gang-operation-042':{c:['1819'],t:'relato'},
 'safe-019':{c:['1426'],t:'relato',d:'Senha da porta do lugar. O cofre fica na mesma sala.'},
 'safe-035':{c:['1886','1887'],t:'relato'},'safe-303':{c:['2008'],t:'fixa'},'safe-305':{c:['031462'],t:'fixa',d:'A porta do escritório abre com 789987.'},
 'safe-306':{c:['2975'],t:'fixa',d:'Cofre do bunker do presidente. Veja a aba Segredos.'},'safe-307':{c:['3718'],t:'fixa'},
 'safe-001':{c:['0278','5594'],t:'varia',d:'Num papel, na segunda mesa de quem entra.'},
 'safe-049':{c:['1747'],t:'relato'},'safe-170':{c:['4519','9142','6267','8140','2892','7244','5228','1747'],t:'varia'},
 'safe-046':{c:['8953'],t:'relato'},'safe-047':{c:['2715','0901','5035'],t:'varia'},'safe-139':{c:['4922'],t:'relato'},
 'safe-050':{c:['92665'],t:'fixa',d:'No laptop da Vanessa, senha MuffinsQueen15.'},
 'safe-106':{c:['3476'],t:'relato',d:'Muda de jogo para jogo, segundo quem relatou.'},'safe-108':{c:['5107','9828'],t:'varia'},'safe-111':{c:['6815'],t:'relato'},
 'safe-080':{c:['7448','4138'],t:'varia'},
 'smash-n-grab-003':{c:['1237'],t:'relato',d:'É a caixa de segurança da joalheria.'},'smash-n-grab-007':{c:['0104'],t:'relato'},'smash-n-grab-009':{c:['3562'],t:'relato'},
 'smash-n-grab-011':{c:['6815'],t:'relato'},'smash-n-grab-014':{c:['3476'],t:'relato'},'smash-n-grab-022':{c:['2025'],t:'relato',d:'Num adesivo na mesa.'},
 'smash-n-grab-027':{c:['1680'],t:'relato'},'smash-n-grab-032':{c:['9665'],t:'relato'},'smash-n-grab-034':{c:['5107','9828'],t:'varia'},
 'payday-loan-001':{c:['4922'],t:'relato'},'payday-loan-002':{c:[],t:'local',d:'São os números destacados acima dos computadores.'},
 'smash-n-grab-018':{c:[],t:'local',d:'Num papel, na mesa da sala de trás.'},
 'bank-006':{c:['1747'],t:'relato'},'kitty-litter-lab-008':{c:['1999'],t:'fixa',d:'É o número do outdoor à direita.'}};
// grupos que o jogo sorteia em cofres com senha variável (vistos em vários lugares diferentes)
const SORTEIO=[['2155','0541','8794','1641','3652'],['6749','8256','1561','1264','2935'],['4265','7148','4300','0285','9640'],['2526','4654','7432','0660','5287'],['4519','9142','6267','8140','2892','7244','5228','1747']];
function senhaDe(o){if(SENHA[o.id])return SENHA[o.id];if(GRANDE(o))return {c:[],t:'acesso',d:'O cofre grande não abre com senha de bilhete. Siga o carro-forte ou pague a dica de US$ 10.000.'};const d=(o.description||'')+' '+(o.name||'');
  let m=d.match(/one of:\s*([\d, ]+)/i);if(m)return {c:m[1].match(/\d+/g),t:'varia',dois:/other needs no code/i.test(d)};
  const c=[...new Set([...d.matchAll(/codes?(?:\s+(?:is|are))?[:\s(]*(\d{4,6})/gi)].map(x=>x[1]))];
  if(c.length)return {c,t:/reports/i.test(d)?'relato':'fixa'};
  if(/no code|unlocked|no keypad|breakable/i.test(d)&&!/needs? a code/i.test(d))return {c:[],t:'sem'};
  if(/no code/i.test(d))return {c:[],t:'meio'};
  if(GANGUE[o.id]){const g=GANGUE[o.id],n=[...new Set((g.e||[]).join(' ').match(/\b\d{4}\b/g)||[])];if(/sem senha/.test(g.l))return {c:[],t:'sem'};if(n.length)return {c:n,t:'fixa',lido:1};if(!/cofre/i.test(g.l))return null;}
  return {c:[],t:'acha'};}
const TEMSENHA=['safe','smash','bank','payday','gang','kittylab'];
function senhaHTML(o){if(!TEMSENHA.includes(o.kind))return '';const s=senhaDe(o);if(!s||(o.kind==='kittylab'&&!s.c.length))return '';
  const n=s.c.map(x=>`<b class="cod">${x}</b>`).join('');
  const T={fixa:s.c.length>1?'Senhas deste lugar':'Senha',varia:`Senhas possíveis: uma destas ${s.c.length}`,relato:s.c.length>1?'Senhas contadas por jogadores':'Senha contada por jogador',sem:'Não precisa de senha',meio:'Um cofre pede senha, outro não',acha:'Senha ainda não publicada',local:'A senha está no próprio lugar',acesso:'Cofre grande: precisa de acesso'}[s.t];
  let h=`<div class="senha ${s.t}"><div class="fl">${T}</div>${n?`<div class="cods">${n}</div>`:''}`;
  if(s.d)h+=`<p>${esc(s.d)}</p>`;
  if(s.t==='sem')h+=`<p>${bot('Aperte {T} e gire o analógico direito devagar até travar.')}</p>`;
  if(s.t==='varia')h+='<p>O jogo sorteia qual vale no seu save. Tente na ordem.</p>';
  if(s.t==='relato')h+='<p>Pode ser outra no seu save. Se falhar, leia a do lugar.</p>';
  if(['acha','meio','local'].includes(s.t)){if(s.t!=='local')h+=`<p>${bot('Procure bilhete, computador, quadro ou quem trabalha ali. {L3}+{R3} destaca. Rendendo, aperte {Q} para pedir a senha.')}</p>`;
    h+=`<details><summary>Palpites: senhas que saíram em outros cofres</summary><p>Não há prova de que valem aqui.</p><div class="cods">${[...new Set(SORTEIO.flat())].map(x=>`<b class="cod">${x}</b>`).join('')}</div></details>`;}
  return h+'</div>';}

const GRANDE=o=>o.kind==='bank'&&/Robbery: Vault/i.test(o.description||'');
function comoPegar(o){if(FIX[o.id])return '';const p=GRANDE(o)?PASSOS.vault:PASSOS[o.kind];const s=senhaHTML(o);if(!p)return s;
  const g=GANGUE[o.id],e=[...(g&&g.e||[]),...(ENTRA[o.id]||[])];const li=x=>`<li>${bot(esc(x))}</li>`;
  const simples=o.kind==='safe'&&/unlocked/i.test(o.description||'');
  return `${s}${g?`<div class="senha leva"><div class="fl">Leve tudo isto para contar</div><p>${esc(g.l)}</p></div>`:''}
  ${e.length?`<div class="fx"><div class="fl">Neste lugar</div><ul>${e.map(li).join('')}</ul></div>`:''}
  <div class="fx furt"><div class="fl">Sem ser visto${e.length?'':' (método geral)'}</div><ol>${(simples?['Entre agachado {O}, sem ninguém olhando.','O cofre está destrancado: abra com {T}.',FORA]:p.f).map(li).join('')}</ol></div>
  ${p.r?`<details class="fx rende"><summary>Se não der, renda</summary><ol>${p.r.map(li).join('')}</ol></details>`:''}`;}

// ---------- fichas da aba Como funciona ----------
SIS.unshift(
 {k:'botoes',i:'🎮',t:'Botões no controle de PlayStation',q:'Os que você mais usa no furtivo e no roubo',b:[
  '{O} agacha. No carro parado, segurar {O} abaixa no banco.','{R2} por trás de alguém agarra. Depois {Q} várias vezes apaga sem matar.','{L2} olha para a pessoa ou mira. Com a arma na mão, {Q} ameaça.','{L3}+{R3} liga o Foco e destaca itens, bilhetes e alvos.','{T} abre, pega e recolhe. Dois toques em {T} ao sair do carro deixam o motor ligado.','{R1} cola na cobertura. Com a polícia perto, também rende você.','{L1} segurado abre as armas. {L1} segurado e {Q} cura.','{X} corre, pula e bloqueia na briga.','{esq} troca o ombro da mira. {dir} abre as ordens ao parceiro. {cima} abre o celular.','{L2}+{R3} aproxima a vista para ler senha em papel ou tela.']},
 {k:'furtivo',i:'🥷',t:'Entrar sem ser visto',q:'A ordem que funciona na maioria dos lugares',b:[
  'Olhe primeiro sem máscara. Máscara na rua chama atenção: ponha só na hora de entrar.','Procure porta dos fundos, janela aberta ou escada para o telhado.','Assobie mirando com {L2}, ou jogue uma garrafa, para mover um guarda.','Apague um por vez: {R2} por trás, depois {Q}. Arraste o corpo para fora da vista.','Marca amarela no acerto: a pessoa já caiu viva. Não bata de novo.','Desligue o alarme e apague a gravação antes de pegar qualquer coisa.','A Snap Gun vem no capítulo 3, quando você entrega a primeira joia ao Yasmani. Antes disso, só portas abertas e janelas.']},
 {k:'render',i:'🔫',t:'Render quando não dá para passar',q:'Plano B, com menos estrelas',b:[
  'Mire com {L2} e aperte {Q} para ameaçar. Mantenha a mira: alguns atendentes têm arma.','Aperte {Q} de novo para pedir a senha do cofre.','Dono de loja de arma sempre está armado: não renda sozinho.','Tiro e vidro quebrado disparam o alarme. Deixe as vitrines por último.','Depois: saia da vista, tire a máscara, troque de roupa e de carro.']},
 {k:'cofres',i:'🔐',t:'Cofres e senhas',q:'Como abrir cada tipo',b:[
  'Sem teclado: gire o analógico direito devagar até travar.','Com teclado: a senha está em bilhete, computador, quadro ou com alguém do lugar.','Alguns cofres sorteiam a senha entre poucas opções. O guia mostra todas as já vistas.','Senha lida no lugar vai para as notas do celular.','Bomba adesiva abre, mas faz barulho e pode queimar parte do dinheiro. Cofre grande de banco não abre assim.']});

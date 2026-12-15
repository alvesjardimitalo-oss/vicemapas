// Invasão furtiva do zero: aulas na ordem do jogo, cada uma com lugares para treinar.
// Passo: [o que fazer, o que deve acontecer]. l = lugares no mapa. e = deu errado
const AULAS=[
{f:'Antes de tudo',q:'Serve o jogo inteiro. Leia uma vez e treine no primeiro lugar do capítulo 1.',a:[
 {k:'sinais',t:'Como saber se estão vendo você',p:[
  ['Olhe a seta do seu personagem no mapinha. Seta branca: estão vendo você. Seta escura: você está escondido.','É o sinal mais confiável para saber quando andar.'],
  ['Quando um medidor amarelo começar a encher, alguém está reparando. Volte para trás de uma parede na hora.','Se sair da vista a tempo, ele esvazia e ninguém grita.'],
  ['Agache com {O}. No mapinha aparece o barulho que você faz. Se a onda crescer, ande mais devagar.','Agachado e devagar, o guarda de costas não vira.'],
  ['Aperte {L3}+{R3} para ligar o Foco. Bilhetes, loot e pessoas próximas ficam destacados.','Ondas de som mostram guarda indo investigar. Espere ele ir embora.'],
  ['Mire num guarda e use o comando de marcar. Ele vira um ponto branco no mapinha.','Agora dá para ver para onde ele anda mesmo atrás da parede.']],
  e:'Foco não mostra tudo: pode haver alguém atrás da porta mesmo sem brilho. Abra devagar.'},
 {k:'apagar',t:'Como apagar um guarda sem matar',p:[
  ['Espere ele ficar sozinho. Um colega perto vê a queda mesmo sem barulho.','Se andam em dupla, espere separarem.'],
  ['Chegue por trás, agachado com {O}, até aparecer Agarrar.','Só aparece bem perto das costas.'],
  ['Aperte {R2} para agarrar e depois {Q} várias vezes, sem parar.','Ele amolece e cai. Se soltar cedo, levanta.'],
  ['Leve o corpo para trás de algo antes do próximo.','Corpo achado coloca os outros em alerta.'],
  ['Para tirar alguém do lugar, mire nele com {L2} e use o assobio.','Só o guarda mirado vem. Os outros apenas olham para o som.']],
  e:'Alguns acordam logo depois. Não demore no lugar.'},
 {k:'saida',t:'Preparar a fuga antes de entrar',p:[
  ['Guarde uma roupa reserva no porta-malas. Você faz isso no guarda-roupa de casa.','Se a polícia marcar sua roupa, é só trocar.'],
  ['Pare o carro fora da vista e desça com dois toques em {T}.','O motor fica ligado.'],
  ['Olhe o lugar sem máscara: portas, câmeras e quem trabalha ali.','Andar sem máscara não chama atenção.'],
  ['Ponha a máscara só na porta. Tire assim que sair da vista.','Máscara na rua faz alguém ligar para a polícia.']],
  e:'Polícia procurando: não atire. Quebre a linha de visão, troque de roupa e de carro.'}]},
{f:'Capítulo 1: sem ferramenta nenhuma',q:'Você não abre porta trancada em silêncio. Entre por cerca, janela, porta aberta ou telhado.',a:[
 {k:'c1-escritorio',t:'Primeiro treino: escritório sem guarda',l:['safe-321','safe-322','safe-320'],p:[
  ['Escolha um destes três. Nenhum pede senha.','A entrada é por trás: portão de enrolar, garagem com a moto ou porta do beco.'],
  ['Pare o carro na rua de trás e dê a volta a pé, sem máscara.','Você quer ver se há alguém no caminho.'],
  ['Entre agachado com {O} e feche a distância até o cofre com calma.','Ninguém deve reagir. Se o medidor encher, recue.'],
  ['No cofre, aperte {T} e gire o analógico direito devagar até travar em cada ponto.','Ele abre e o dinheiro já vai para a mão.'],
  ['Saia por onde entrou.','Sem estrela, sem perseguição.']],
  e:'Alguém viu: saia andando, vire a esquina e espere um pouco antes de tentar de novo.'},
 {k:'c1-posto',t:'Entrar pelo lado e enganar o atendente',l:['safe-319','safe-043'],p:[
  ['No Xero Food Mart da US-183, não entre pela loja. Use a garagem ao lado.','O atendente não vê você e o alarme não toca.'],
  ['Siga agachado até o escritório dos fundos. A caixa preta fica em cima do arquivo.','Pegue e volte pelo mesmo lado.'],
  ['No posto de Southwind, vá direto ao escritório e desligue o alarme e as câmeras antes do cofre.','O cofre tem US$ 458.']],
  e:'O alarme tocou: pegue só o que está na mão e saia. A polícia demora conforme o lugar.'},
 {k:'c1-papagaio',t:'Primeira base: fundos da Three Sheets',l:['gang-operation-025'],p:[
  ['Não entre pela frente. Siga o beco à direita da loja até o fim.','À esquerda há uma cerca de arame quebrada.'],
  ['Passe pela cerca agachado com {O} e pare atrás da primeira jaula.','É um quintal com caixotes e jaulas, bom para se esconder.'],
  ['Marque os guardas e apague um de cada vez, começando pelo que está mais longe dos outros.','Os caixotes tapam a visão. Espere passarem.'],
  ['Com o quintal vazio, fale com a arara vermelha nos fundos.','Ela fala de dinheiro e de gerador.'],
  ['Abra a saída de ar ao lado do gerador.','Tem de US$ 1.000 a US$ 1.400.'],
  ['Entre na sala de trás e abra o cofre. Não tem senha.','Mais uns US$ 900.']],
  e:'Começou tiroteio: fique atrás das jaulas e deixe que venham. Aqui a segurança é média.'},
 {k:'c1-motel',t:'Base com tigre: Manatee Motel',l:['gang-operation-003'],p:[
  ['Chegue a pé e olhe os quartos de longe com o binóculo.','Há um tigre solto ou atacando alguém e um cachorro.'],
  ['Não entre no quarto do tigre. Se ele estiver no caminho, atire da porta com arma silenciada.','Enquanto ele ataca outro, dá tempo.'],
  ['Pegue primeiro o rifle Kingfishers Laird 350, no estojo do quarto seguinte da varanda.','É arma única: pegou uma vez, é sua para sempre.'],
  ['Depois abra o cofre, sem senha, e recolha o dinheiro do segundo quarto.','Cerca de US$ 1.066 e US$ 342.'],
  ['Saia sem demora.','Mais homens e a polícia podem chegar.']],
  e:'Difícil demais agora? A base não some. Volte no capítulo 2.'},
 {k:'c1-ilha',t:'Base numa ilha: Fishing Shacks',l:['gang-operation-001'],p:[
  ['Vá de barco e desligue longe, do lado sem cais.','Motor perto da ilha alerta todos.'],
  ['Nade até a margem e suba agachado com {O}.','Os barcos virados servem de esconderijo.'],
  ['Marque todos antes de tocar no primeiro.','Segurança alta: são vários.'],
  ['Pegue o rifle W-22 com silenciador.','Com ele, as próximas bases ficam mais fáceis.']],
  e:'Foi visto: volte para a água e mergulhe até pararem de procurar.'}]},
{f:'Capítulo 2: carros em silêncio e bases fáceis',q:'O Moses dá a Slim Jim: carro trancado abre sem quebrar vidro. Porta de prédio ainda não.',a:[
 {k:'c2-slim',t:'Roubar carro sem alarme',p:[
  ['Segure {cima}, aponte o WAiNK para o carro e segure {R1}.','Mostra alarme, rastreador e se é sem chave.'],
  ['Espere a rua esvaziar. Aperte {T} na porta e escolha Slim Jim.','O alarme não dispara com ela.'],
  ['Gire o analógico direito até a trava soltar.','É mais lento que quebrar o vidro e bem mais quieto.'],
  ['Dentro, leve os dois analógicos aos pontos certos até encher os meios círculos.','O motor pega.']],
  e:'Carro sem chave não liga de jeito nenhum antes do capítulo 3. Deixe.'},
 {k:'c2-fachadas',t:'Bases de segurança baixa',l:['gang-operation-031','gang-operation-030'],p:[
  ['Comece pelo salão em Port Gellhorn. Olhe a frente sem máscara.','É uma fachada: a operação fica na sala de trás.'],
  ['Dê a volta e procure a entrada dos fundos. Agache com {O}.','São poucos homens.'],
  ['Apague um por vez e só então abra o cofre. O do salão não tem senha.','O lugar paga até US$ 13.500.'],
  ['Repita no posto de gasolina.','Até US$ 14.400. Lá, chamar a polícia para limpar o lugar não funciona.']],
  e:'Alguém gritou: feche a porta atrás de você e resolva na sala pequena.'},
 {k:'c2-telhado',t:'Entrar pelo telhado: Kingpin Bowling',l:['gang-operation-004'],p:[
  ['Suba no telhado do boliche em vez de usar a porta.','Você entra acima dos guardas.'],
  ['Desça agachado com {O} e limpe um lado de cada vez.','Segurança alta: não tenha pressa.'],
  ['No escritório pequeno, no canto nordeste, abra o cofre com **0300**.','Pegue também a escopeta única e o relógio.'],
  ['Saia pelo telhado.','A base só conta quando você pega todos os itens principais.']],
  e:'Chamar a polícia não funciona aqui.'},
 {k:'c2-cascara',t:'Motel com muitos quartos: La Cascara',l:['gang-operation-006','gang-operation-007'],p:[
  ['Se puder, passe antes na Brooks Boatworks: o mapa na parede do andar de cima traz as senhas.','Brooks **6823**, Kingpin **0300**, La Cascara **6969**.'],
  ['No motel, vá quarto por quarto. Nunca deixe uma porta aberta às suas costas.','Quem sai de um quarto vê o corredor inteiro.'],
  ['O cofre fica no quarto do tenente. Digite **6969**.','A base paga até US$ 47.200.']],
  e:'Se a polícia entrar atrás de você, ela briga com a gangue. Esconda-se e espere.'}]},
{f:'Capítulo 3: com a Snap Gun',q:'Faça Hora do Boobie, pegue o primeiro serviço de joia do Yasmani e entregue a ele. A Snap Gun fica na mesa.',a:[
 {k:'c3-snap',t:'Abrir porta trancada em silêncio',p:[
  ['Chegue na porta e aperte {T}. Escolha Snap Gun, e não arrombar.','Arrombar faz barulho e dispara alarme.'],
  ['Gire o analógico esquerdo até achar o ponto certo.','Você percebe quando ele encaixa.'],
  ['Aperte {R2} até o anel encher.','A porta abre com um clique.'],
  ['Lembre: ela não desliga câmera nem alarme do prédio.','Isso você resolve lá dentro.']],
  e:'Escolheu arrombar sem querer: saia e espere. Entrar com alarme vira plano B.'},
 {k:'c3-joia',t:'Joalheria ou penhor sem ser visto',l:['smash-n-grab-018','safe-137'],p:[
  ['Entre de dia sem máscara e conte câmeras, seguranças e a porta dos funcionários.','Você já sai sabendo o caminho.'],
  ['Vá para os fundos e abra com a Snap Gun.','Agache com {O} antes de abrir.'],
  ['Ache o painel: desligar o alarme e apagar a gravação são dois comandos separados. Faça os dois.','Sem a gravação, ninguém reconhece você depois.'],
  ['Procure a senha na sala de trás. Use {L3}+{R3} para ver papel e computador.','Na White Sand, ela está num papel na própria mesa.'],
  ['Abra o cofre. Só então quebre as vitrines, se quiser.','Vidro quebrado é a última coisa: chama atenção.'],
  ['Leve tudo ao Yasmani.','Ele é quem melhor paga joia.']],
  e:'Alguém viu: aponte com {L2}, aperte {Q} para render e termine rápido.'},
 {k:'c3-guarda',t:'Quando a senha está com o segurança',l:['safe-140','safe-136'],p:[
  ['Na Decor Plaza, siga o segurança até ele parar sozinho.','A senha está com ele: **9010**.'],
  ['Apague por trás e reviste com {T}.','No seu jogo a senha lida ali é a que vale.'],
  ['No escritório dos Narcos, entre pela doca de carga.','O cofre tem cerca de US$ 2.000.']],
  e:'Perdeu o segurança: dê uma volta no quarteirão. Ele retoma a ronda.'},
 {k:'c3-agiota',t:'Agiota e banco pequeno',l:['payday-loan-002','safe-129'],p:[
  ['Antes, faça Análise de Crédito: ela dá o bloqueador de tinta.','Sem ele a tinta estraga as notas.'],
  ['Banco e agiota não deixam desligar o alarme como a joalheria.','Conte com a polícia e deixe o carro virado para a saída.'],
  ['Entre pelos fundos com a Snap Gun.','Apague quem estiver na sala de trás.'],
  ['A senha são os números destacados acima dos computadores.','Olhe com {L3}+{R3} e digite no cofre.'],
  ['Venda as notas marcadas ao Yasmani.','Nota marcada não vira dinheiro sozinha.']],
  e:'Duas viaturas na porta: largue o resto e saia pelos fundos.'},
 {k:'c3-scoop',t:'Contêineres amarelos',p:[
  ['Faça Conheça os Heders. A serra de corte fica com você.','Antes disso nenhum contêiner abre.'],
  ['Em porto ou obra, ligue {L3}+{R3}: os contêineres brilham.','Alguns ficam atrás de outros. Empurre com um carro pesado.'],
  ['Segure {R2} e acompanhe a barra até cortar a trava.','A serra faz barulho. Apague os vigias antes.']],
  e:'O que vem dentro muda. Os que guardam carro único estão em Catálogo, Veículos.'},
 {k:'c3-lab',t:'Laboratório Kitty Litter',l:['kitty-litter-lab-008'],p:[
  ['Siga a fumaça rosa ou roxa até achar a van da lavanderia.','O laboratório fica ao lado dela.'],
  ['Apague o guarda da porta e digite a senha do teclado.','Neste, é **1999**: o número do outdoor à direita.'],
  ['Destrua o que brilhar e leve a droga ao Tyrone.','Com 16 laboratórios e Spin On This, ele passa a pagar o máximo.']],
  e:'Feche a porta antes de brigar: barulho na rua chama a polícia.'}]},
{f:'Capítulo 4 em diante: cofres grandes',q:'Só depois de That’s Where the Money Is, com o Yasmani.',a:[
 {k:'c4-cofre',t:'Cofre grande de banco',l:['bank-021'],p:[
  ['Peça uma dica ao Yasmani ou espere no café e siga o carro-forte.','É assim que o cofre fica acessível. Bomba não abre.'],
  ['Comece pelo Lombank do centro. Entre pela garagem dos fundos.','É o mais fácil dos grandes. Paga de US$ 135.000 a US$ 205.000.'],
  ['Apague os seguranças um a um antes de tocar no cofre.','Quanto mais tempo sem alarme, mais bolsas.'],
  ['Leve as bolsas para uma van. Cabem 12.','Carro comum leva menos.'],
  ['Vista colete e tenha outro carro esperando numa garagem.','Se o alarme tocar, são 4 estrelas de uma vez.']],
  e:'4 estrelas: ruas estreitas, garagem, troca de carro e de roupa.'}]}];

const chaveAula=a=>'fu-'+a.k;
function invasaoHTML(has,pend){let h='<div class="note">Na ordem do jogo, do que dá para fazer sem ferramenta até os cofres grandes. Os guardas mudam de lugar a cada visita: use a rota como plano e olhe antes de andar.</div>';
  AULAS.forEach(f=>{const l=f.a.filter(a=>(!pend||!ST.p[chaveAula(a)])&&has(a.t,f.f,a.p.flat().join(' ')));if(!l.length)return;
    h+=`<div class="fase"><div class="pzh"><b>${esc(f.f)}</b><span>${f.a.filter(a=>ST.p[chaveAula(a)]).length}/${f.a.length}</span></div><p>${esc(f.q)}</p>${l.map(a=>{const k=chaveAula(a),d=!!ST.p[k];
      return `<div class="aula ${d?'done':''}"><label class="sgt"><input type="checkbox" data-sg="${k}" ${d?'checked':''}><b>${esc(a.t)}</b></label>${d?'':`<div class="ac1">${(a.l||[]).length?`<div class="lug">${a.l.map(i=>{const o=LOC.find(x=>x.id===i);if(!o)return '';const s=shot(o);return `<button data-pi="${i}">${s?`<img loading="lazy" src="${s}" alt="">`:'<span class="sf">Sem foto</span>'}<span>${escK(nomeItem(o))}</span></button>`;}).join('')}</div>`:''}<ol>${a.p.map(([x,y])=>`<li><b>${textoSg(x)}</b><small>${textoSg(y)}</small></li>`).join('')}</ol><div class="sgw"><b>Se der errado.</b> ${textoSg(a.e)}</div></div>`}</div>`;}).join('')}</div>`;});
  return h;}

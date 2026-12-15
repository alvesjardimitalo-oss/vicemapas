// =====================================================================
//  GUIA GTA VI — dados do detonado (escrito a partir de guias da comunidade:
//  promptowy.com, powerpyx.com, gamebrief.net, allgtaworld.com).
//  (?) = informação não confirmada pelas fontes.
// =====================================================================

// Posições no mapa (unidades 0..1024 do Open GTA 6 Map)
const P = {
 "Key Lento":[433.6,694.8], "Casa do Jason":[437.5,685.9], "Acampamento Kingfishers":[395.9,686], "Hamlet":[428.1,613.2],
 "Marina do Brian":[447.9,590.8], "Leonida Keys":[348.8,720.2], "Grassrivers":[390.9,615.3], "Cabanas de pesca":[412.9,643.7],
 "Vice City":[503.9,489.7], "Hospital de Vice City":[484.5,484.4], "Port Gellhorn":[310.6,395], "Starlet Motel":[344.7,403.8],
 "Pearl House":[314.3,409.2], "Bargain World":[313.3,425.1], "Avery Pawn":[312.6,391.7], "Fazenda McKittrick":[365,394.3],
 "Kingpin Bowling":[312.4,411.5], "Capri":[302.2,508.8], "La Perle":[483.7,464.4], "Waxman Island":[528,502.9], "Bayside":[497.2,473.9],
 "Ocean Beach":[568.2,490.5], "Watson Bay":[364.7,606], "Stockyard":[500.6,456.5], "Crosstown":[492.5,475.7], "Rockridge":[471.7,485.9],
 "Tequesta":[487.3,546], "Megamundo":[497.3,521.3], "Ajax Gym":[556.4,456.8], "Aeroporto (VCIA)":[436.7,532.4],
 "Guarda Costeira":[429.7,515.9], "Loja Eris":[489.2,529.8], "Mile Zero Air Station":[290.1,711.3], "Mount Kalaga":[413.3,304.6],
 "Jack of Hearts":[491,474.2], "The Rusty Anchor":[441.6,676.8], "Hank's Waffles":[318.7,370.7], "Thrillbilly Mud Club":[381.2,371],
 "Delights":[312.8,400.1], "Status Auto Imports":[494.8,466.6], "Y Hotel":[574.5,462.5], "Peacock Bay":[472.4,558.7], "Little Cuba":[474.3,511.4],
 "Salton":[450,505.8], "Skeeter's":[430.8,633.5], "Coastal Auto Care":[415.6,718.6], "Fleeca Key Lento":[428.1,704.3], "Panos Plaza":[504.4,490.5],
 "Tequesta Retreat":[499.3,549.5], "Belville":[471,425], "Grayson":[336,302.4], "Seashell Hotel":[572.3,498], "Ocean View Rooftop Bar":[573.4,491.1],
 "Oficina do Moses":[310.6,409.4], "Waning Sands":[509.1,390.7], "Grassrivers Visitor Center":[428.5,660.6], "Southwind":[312,710],
 "Corsair Key":[472.8,653.6], "Maroon Key":[371,724.4], "Washington Beach":[563.4,445.8], "Estande Griffin":[436,468], "Estande Rodgers Ranch":[326,369],
 "El Rincon Notorio":[475.3,511.4], "Lummox County":[414.9,290.5]
};

const CH = ["", "Just Like Paradise", "Paradise Lost", "Tits, Ass, Drug Money", "Vice City, Baby!", "Top of the World, Ma"];
const CH_RESUMO = ["",
 "Jason em Key Lento trabalhando para o Brian. Lucia sai da cadeia. Termina com o ataque à casa e o hospital.",
 "Lucia cuida do Jason no Starlet Motel, em Port Gellhorn. Os dois juntam US$ 15.000 para ir a Vice City.",
 "Chegada a Vice City: Dre'Quan, Tyrone, Yasmani, Randy, a equipe do Raul e o golpe no banco do cartel.",
 "Vida nova em Ocean Beach: Real Dimez, Valentina, a equipe do Kordell e o golpe no aeroporto (VCIA).",
 "Giorgio Gallo, Guarda Costeira e o final. Depois o jogo continua em mundo aberto para o 100%."];

// Missões principais: {c, n, p (J/L/B/-), l (local), r (resumo), s (passos), e (escolhas), x (perdíveis/atenção), lib (libera), d (dica)}
const M = [
// ---------------- CAPÍTULO 1 ----------------
// Revisado em 13/12/2026 contra beebom, games.gg, meowdb, rankedboost, buffbuff, finalboss, skycoach e techwiser.
// "(1 fonte)" = só um guia fala disso; o resto tem 2 ou mais fontes concordando.
{c:1,n:"Prologue",p:"L",l:"Hamlet",r:"Lucia na prisão de Hamlet e o assalto que deu errado — abertura e tutorial.",
 s:["Fale com a colega de cela.","Siga o guarda até a conselheira.","No assalto: ameace o caixa e pegue o dinheiro.","Fuja da polícia — ser presa no fim é obrigatório, não tem como escapar."],lib:"Gone Fishing."},
{c:1,n:"Gone Fishing",p:"J",l:"Acampamento Kingfishers",r:"Seguir o avião de barco e recolher os pacotes.",
 s:["Siga o avião de barco e pegue os pacotes.","Observe a negociação com o binóculo e vasculhe o acampamento.","Entre no barraco, solte o Donnie e derrube o agressor.","Volte de avião."],
 x:"Dinheiro opcional: quando o Donnie fala de grana, pegue no trailer do acampamento ANTES de embarcar no avião. Depois não dá mais.",
 lib:"Casa do Jason. Gear Up, Just a Scratch, Lab Fees, Unwanted Attention e Pipework — faça na ordem que quiser.",
 d:"Recompensa: US$ 100 a 220 (1 fonte)."},
{c:1,n:"Gear Up",p:"J",l:"Key Lento",r:"Comprar uma arma longa.",
 s:["Vá à loja de armas Chuck's Tackle & Shot (4 guias dizem Chuck's; 1 diz Ammu-Nation — siga o marcador).","Compre uma escopeta ou um rifle tático.","Três Kingfishers atacam do lado de fora: vença a briga."],lib:"A arma comprada."},
{c:1,n:"Lab Fees",p:"J",l:"Key Lento",r:"Buscar o ácido para o Brian.",
 s:["Ligue para o Brian e fale com o atendente.","Abra a porta com o código 0420 e pegue o ácido (1 fonte).","Deixe no depósito do Brian, código 7700 (1 fonte)."],
 lib:"Depósito do Brian vira receptador (compra o que você roubar).",d:"Recompensa: US$ 39 na hora e um pagamento do Brian depois (1 fonte). Pegue os pagamentos do Brian antes de Tourist Trap."},
{c:1,n:"Just a Scratch",p:"J",l:"Coastal Auto Care",r:"Levar o Ganado '70 do Jason ao Joey.",
 s:["Leve o Vapid Ganado '70 ao Joey, na Coastal Auto Care.","Restaure o motor.","Escolha qualquer cor: a pintura sai de graça."],d:"Depois dessa missão o Joey conserta seu carro de graça (1 fonte)."},
{c:1,n:"Unwanted Attention",p:"J",l:"Hamlet",r:"Tirar um carro do pátio da polícia.",
 s:["Ajeite boné e óculos (dá para comprar roupa na loja ao lado).","Chegue ao Imponte Phoenix vermelho no pátio de Hamlet.","Passe no Pay 'n' Spray.","Entregue na garagem do Brian."],
 lib:"App de scanner da polícia.",d:"Recompensa: US$ 150 ou US$ 350 — os guias discordam."},
{c:1,n:"Pipework",p:"J",l:"Key Lento",r:"Cobrar o aluguel da Mandy.",
 s:["Vá à casa da Mandy.","Pegue o desentupidor no banheiro e resolva a pia.","As respostas no diálogo não mudam o resultado."],
 x:"A Mandy joga 3 charutos Macizo no quintal: pegue na hora, senão perde. (Mercado também vende Macizo, então não é grave.)"},
{c:1,n:"Hey Arnold!",p:"J",l:"Maroon Key",r:"Cobrar o Arnold com o Brian e o Cal.",
 s:["Encontre o Brian no Crastenburg Hotel.","Pegue o Cal na loja de bebidas (1 fonte).","Encontre o Arnold na estação de radar.","Persiga de carro e depois a pé."],
 e:"Escolha: matar ou poupar o Arnold. Poupar = US$ 10.000 chegam no capítulo 4 (1 fonte). Na dúvida, poupe.",d:"Recompensa: US$ 1.200 (1 fonte)."},
{c:1,n:"Island Dreams",p:"J",l:"Key Lento",r:"Passeio de mergulho do Kenton.",
 s:["Fale com o Kenton na loja dele.","Mergulhe e vasculhe o naufrágio.","Tubarão: atire com o arpão para salvar o Dobbs, ou deixe."],
 lib:"US$ 400 e a caça a tesouros submersos do Kenton (não some: volta depois)."},
{c:1,n:"Feng Shui",p:"J",l:"Casa do Jason",r:"Arrumar a casa com o Cal.",
 s:["Mova TV, mesa, sofá e poltrona.","Jogue videogame com o Cal."],
 lib:"Coming Home (espere a ligação da soltura da Lucia). Console JoySystem em casa."},
{c:1,n:"Coming Home",p:"J",l:"Casa do Jason",r:"Preparar a casa e buscar a Lucia.",
 s:["Antes de buscar a Lucia faça os preparativos opcionais — ver \"O que fazer agora\" depois de Feng Shui.","Busque a Lucia."],
 d:"Os preparativos sobem o relacionamento. Faça todos antes de buscá-la: depois de Coming Home eles fecham."},
{c:1,n:"Clean Up After Donnie",p:"J",l:"Grassrivers",r:"Limpar a bagunça do Donnie.",
 s:["Atenda a ligação do Donnie.","Comece no ponto de pesca perto de Hamlet.","Vá de barco para o sul até o barraco.","Entregue no trailer do Donnie."],lib:"6 granadas e o ponto de entrega do Donnie (1 fonte)."},
{c:1,n:"Buck Me",p:"J",l:"Fleeca Key Lento",r:"Abrir conta no app BuckMe.",
 s:["A Lucia liga depois de Coming Home.","O banco recusa a conta.","Abra a conta no BuckMe (vem com US$ 100).","Passe esse dinheiro para a Poupança da Família."],
 x:"Só a Poupança da Família passa para o capítulo 2. Meta do capítulo 1: US$ 5.000 lá dentro.",lib:"Apps BuckMe e RydeMe."},
{c:1,n:"Down to Earth",p:"J",l:"Casa do Jason",r:"Contrabando de hidroavião com a Lucia.",
 s:["Encontre o Brian na marina.","Faça 3 entregas: pouse nas 2 primeiras e passe voando na 3ª.","Esconda a droga na máquina de lavar."],
 e:"Desacordar ou matar inimigos muda o Perfil Criminal (1 fonte).",d:"Recompensa: US$ 500 + até US$ 800 (1 fonte)."},
{c:1,n:"Day Release",p:"B",l:"The Rusty Anchor",r:"Dia livre da Lucia: bar e iate.",
 s:["Peça uma bebida no Rusty Anchor.","No iate tem corrida de jet ski.","Converse com o casal perto da escada do deck do meio: ganha os óculos da Lucia (só agora)."],
 e:"Andar de jet ski junto com o Jason melhora o relacionamento (1 fonte).",lib:"Clock Out e Ring the Bell! (ver \"O que fazer agora\")."},
{c:1,n:"Clear Skies",p:"J",l:"Southwind",r:"Acompanhar o avião do Pilot Pete.",s:["Encontre o Brian e o Donnie em Southwind.","Voe logo acima do avião do Pilot Pete até a pista seguinte.","No fim, vá de moto até o avião do Donnie."],lib:"Building a Life começa sozinha em seguida.",d:"Recompensa: US$ 1.400 (1 fonte)."},
{c:1,n:"Building a Life",p:"J",l:"Casa do Jason",r:"Montar a mesa de centro com a Lucia.",s:["Monte a mesa com a Lucia.","Coloque o tampo de vidro."],lib:"Mesa nova em casa."},
{c:1,n:"Swamped",p:"J",l:"Acampamento Kingfishers",r:"Ir com o Brian ao acampamento dos Kingfishers.",s:["Comece na marina do Brian.","O Brian leva o Jason até o acampamento."],
 x:"Depois daqui o trailer do Donnie para de comprar mercadoria roubada (um guia diz que para já em Clear Skies — venda antes).",d:"Recompensa: US$ 1.000 (1 fonte)."},
{c:1,n:"Don Gone",p:"J",l:"Corsair Key",r:"Sumir com as coisas do Donnie.",
 s:["Comece no trailer do Donnie.","Banheiro do trailer: pegue os óculos aviador do Donnie na prateleira (só agora).","Pegue a bolsa na cama e ponha no carro do Donnie.","ANTES de afundar ou queimar o carro, abra o porta-malas: revólver único H&L .38.","Afunde ou queime o carro."],
 x:"Óculos e revólver só nesta missão.",lib:"Recalibration. Recompensa: US$ 200 (1 fonte)."},
{c:1,n:"Recalibration",p:"J",l:"Cabanas de pesca",r:"Pescaria com o Cal.",
 s:["Encontre o Cal no píer dele.","Tutorial de pesca."],
 x:"ÚLTIMA vez no mundo aberto como Jason no capítulo 1. Confira a lista em \"O que fazer agora\" antes de seguir.",d:"Faça um save manual em outro slot."},
{c:1,n:"Tourist Trap",p:"B",l:"Grassrivers Visitor Center",r:"Buscar a bolsa do Mattia — ponto sem volta.",
 s:["Começa com o Jason e passa para a Lucia.","Ache o armário no Visitor Center."],x:"Ponto sem volta: perde dinheiro da carteira, conta corrente do BuckMe, a casa de Key Lento e os carros do Jason."},
{c:1,n:"Home Sweet Home",p:"L",l:"Casa do Jason",r:"Fugir da casa em chamas.",
 s:["Enfrente os atacantes.","Saia da casa pegando fogo.","Saia escondida do bairro."],
 x:"Jaqueta da Andy: ligue para a Andy vir buscar e chegue ao carro dela sem ser vista (só agora). Foto do Tomas na prateleira perto da porta da frente (1 fonte)."},
{c:1,n:"Discharge Time",p:"B",l:"Hospital de Vice City",r:"Tirar o Jason do hospital.",
 s:["Suba ao 2º andar, ache o Jason e leve na cadeira de rodas.","Fuja de ambulância."],lib:"Capítulo 2."},
// ---------------- CAPÍTULO 2 ----------------
// Revisado em 14/12/2026 contra finalboss, games.gg, buffbuff, gamertagmythras, keengamer, beebom, techwiser e meowdb.
// Várias missões do motel podem sair em outra ordem: siga a aba Story do jogo.
{c:2,n:"What's in the Bag?",p:"L",l:"Starlet Motel",r:"Abre o capítulo 2 no Starlet Motel (Lucia).",s:["Vire a estátua e leia o bilhete.","Olhe o HD."],lib:"As tarefas do motel (cuidar do Jason, conta do quarto, compras)."},
{c:2,n:"Take Care of Jason",p:"L",l:"Starlet Motel",r:"Cuidar do Jason (Play Nurse).",s:["Volte ao quarto entre um trabalho e outro, quando o ícone do motel ficar rosa.","Use Play Nurse."],d:"Acelera a recuperação dele e melhora o relacionamento. Termina sozinha em Breakfast Run."},
{c:2,n:"Overnight Charges",p:"L",l:"Starlet Motel",r:"Acertar a conta do quarto com a Linda.",s:["Vá à recepção e fale com a Linda.","Sem dinheiro, ela fica com o colar da Lucia como garantia (devolve quando você paga)."],d:"O mapa na parede revela Port Gellhorn (1 fonte)."},
{c:2,n:"Just Moved In",p:"L",l:"Starlet Motel",r:"8 compras na loja Alpha perto do motel.",s:["Pegue: refrigerante, barras de proteína, fruta, sopa, gaze, bandanas, máquina de cabelo e nécessaire.","Cada item é pago na própria prateleira — não precisa ir ao caixa.","Volte ao quarto."]},
{c:2,n:"Girls' Trip",p:"L",l:"Starlet Motel",r:"Passeio com a Vicki.",s:["Encontre a Vicki no quarto 10.","Pague US$ 50 a ela pelos comprimidos.","Trailer, estaleiro e lava-jato, depois uma perseguição.","No lava-jato: escolher acalmar (Defuse) duas vezes evita a briga com os Kolts (os guias divergem)."]},
{c:2,n:"Moses",p:"L",l:"Oficina do Moses",r:"Carro próprio e ferramentas de roubo.",
 s:["Vá à oficina do Moses.","Entre com um carro e escaneie com o WAiNK.","Se ele recusar (carro com rastreador), traga outro."],
 lib:"Slim Jim, registro de carro (o carro da Lucia; o 1º registro é grátis), venda de carros e app Scooter Bros (1 fonte).",d:"Registro no Moses só se paga pelo BuckMe — dinheiro na mão não serve. Antes dá para fazer a opcional Pick Up A Gun (Gellhorn Outfitters ou armário de armas)."},
{c:2,n:"New Look",p:"L",l:"Pearl House",r:"Cortar o cabelo.",s:["Vá ao salão Pearl House e compre qualquer corte.","Se só olhar a prévia e sair, a tarefa continua aberta."]},
{c:2,n:"How Do I Look?",p:"L",l:"Bargain World",r:"Comprar roupas.",s:["Compre uma blusa e uma calça ou short no Bargain World."]},
{c:2,n:"Painkiller Supplier",p:"L",l:"Starlet Motel",r:"Esperar as ligações do Dunk.",s:["Deixe as notificações do celular ligadas.","Faça os outros trabalhos enquanto espera.","Depois da 1ª ligação vem a 2ª."],lib:"Slam Dunk."},
{c:2,n:"Ambulance Chaser",p:"L",l:"Starlet Motel",r:"Destruir uma ambulância.",
 s:["Vá ao celeiro a leste do motel e pegue o quadriciclo.","Persiga a ambulância.","Pegue o galão vermelho, despeje combustível (segure RB) e use Ignite (Y)."],d:"Um guia diz que atirar nos pneus também funciona."},
{c:2,n:"Behind on Payments",p:"L",l:"Starlet Motel",r:"Pagar o quarto: US$ 900.",s:["Pague a Linda na recepção."],d:"Um guia diz que vira US$ 1.080 se você deixar para depois das compras."},
{c:2,n:"Slam Dunk",p:"L",l:"Port Gellhorn",r:"Remédios do Jason com o Dunk.",s:["Trailer do Dunk, docas (saia de ré pelo portão) e pista de pouso a sudoeste de Port Gellhorn.","Revista o Dr. Bill antes de ir embora: ele carrega dinheiro extra."],lib:"Remédios do Jason. O Dunk vira receptador."},
{c:2,n:"Daily Driver",p:"L",l:"Oficina do Moses",r:"Recuperar um '82 Canis Crawler para o Moses.",s:["Roube o Canis Crawler.","Entregue sem estragar."],lib:"Mais entregas de carro para o Moses (Yosemite US$ 1.850, Futo US$ 1.500, Hellion US$ 1.400 — 1 fonte).",d:"Pagamento: US$ 1.250 + 500 sem dano (1 fonte; outro guia diz até US$ 1.375). Garagem em Port Gellhorn (1 fonte)."},
{c:2,n:"Breakfast Run",p:"B",l:"Hank's Waffles",r:"Sequência de roubos com o casal.",s:["Espere a ligação do Jason.","Roube o Hank's Waffles, depois a loja de bebidas e o brechó.","Fuja de 2 estrelas."],lib:"Jason jogável de novo. Conquista Trust."},
{c:2,n:"Coffee Break",p:"B",l:"Starlet Motel",r:"Café de US$ 2 na máquina da cozinha do motel.",s:["Compre o café na cozinha do motel."],
 lib:"Troca livre Jason/Lucia. Thrillbillies (Billy), Veteran Hunted (Bret, só Jason), Hit Avery Pawn, Hit Kingpin Bowling e Impounded Vehicle."},
{c:2,n:"Prepare for Vice City",p:"B",l:"Starlet Motel",r:"Juntar US$ 15.000 no BuckMe.",s:["Junte 15 mil na conta do BuckMe.","Termine os trabalhos principais.","O Cal liga e aparece o marcador no quarto: é Checking Out."],d:"Fontes de grana: Afternoon Delight (10.000), Thrillbillies (2.500), Twist Wrist, Smash, Grab (2.000), entregas de carro ao Moses, vender loot ao Dunk."},
{c:2,n:"Afternoon Delight",p:"B",l:"Delights",r:"Roubo no clube Delights.",s:["A Vicki liga.","Vá ao Delights.","Escolha: dançar (ajudar) ou não. O pagamento é o mesmo; não ajudar vira tiroteio."],lib:"US$ 10.000 da Vicki pelo BuckMe no dia seguinte."},
{c:2,n:"Checking Out",p:"B",l:"Starlet Motel",r:"Mudança para Vice City — ponto sem volta.",s:["Faça um save manual em outro slot.","A porta do banheiro do quarto começa a missão.","Pegue a escopeta (Gutterball Moreland 850) em cima da cama antes de sair."],x:"Perde o quarto do motel (cama, armário, ponto de save). Port Gellhorn continua aberto. Os carros registrados começam o capítulo 3 no pátio da polícia: a missão opcional Get Your Wheels devolve um."},
// ---------------- CAPÍTULO 3 ----------------
// Revisado em 14/12/2026 contra finalboss, gamertagmythras, meowdb, u7buy, beebom, keengamer, gameriv e techwiser.
// A ordem varia: siga a aba Story do jogo. "(1 fonte)" = só um guia fala disso.
{c:3,n:"Welcome to Vice City",p:"B",l:"Jack of Hearts",r:"Primeiro dia em Vice City.",
 s:["Vá ao Jack of Hearts: o segurança manda você para os fundos.","O Dre'Quan recebe vocês e o Boobie está lá em cima.","Vá ao apartamento de Bayside (2º andar, o primeiro)."],e:"Aceitar ou recusar o dinheiro para as dançarinas (1 fonte).",lib:"Apartamento de Bayside (base do capítulo 3)."},
{c:3,n:"Dealer's Choice",p:"J",l:"Jack of Hearts",r:"Primeira venda de droga.",
 s:["Fale com o Dre'Quan.","Vá de carro até o ponto marcado e pegue o produto com o Tyrone.","Faça a venda."],e:"Pure ou Cut: os guias discordam se muda o pagamento. Com Cut você precisa aceitar meio preço para evitar briga.",lib:"US$ 1.500 (1 fonte). Abra a mensagem do Manuel: começa a linha de rachas do Yago."},
{c:3,n:"Meet the Heders",p:"B",l:"Vice City",r:"Jantar com o Brian e a esposa.",s:["Suba de elevador ao bar/restaurante do terraço.","A missão troca para a Lucia no meio."],lib:"Cortador para abrir os contêineres SCOOP."},
{c:3,n:"Dubious Provenance",p:"-",l:"Capri",r:"Vender a estátua — começa a linha do Halifax.",s:["Pegue a bolsa no armário do apartamento de Bayside.","Leve a estátua à Evelyn Andrews Antiques, em Capri.","Escolha: entregar a estátua ao Halifax ou recusar."],
 x:"Entregar a estátua dá o relógio Crowex Octane \"Bobby Ambrose\" — é o único jeito de ganhá-lo (1 fonte). A continuação do Halifax some no fim do capítulo 3.",lib:"Continuação do Halifax: ver \"O que fazer agora\"."},
{c:3,n:"Mami Knows Best",p:"L",l:"Peacock Bay",r:"Ajudar a Mia em Hamlet.",s:["Dirija até a casa e ajude a Mia.","Tire o lixo do gramado e o colchão da piscina.","Tem um jacaré: atire.","Use a escavadeira (do outro lado da rua)."]},
{c:3,n:"South Leonida Real Estate",p:"L",l:"Hamlet",r:"Trabalho para a imobiliária da Mia.",s:["Comece no escritório da Mia em Hamlet.","Dirija entre os imóveis.","Limpe a frente e os fundos da casa e volte à Mia."],d:"Os US$ 2.000 da Mia chegam alguns dias depois."},
{c:3,n:"Tyrone",p:"J",l:"La Perle",r:"Trabalho com o Tyrone.",s:["Vá com o Jason ao conjunto de apartamentos de La Perle e fale com o Tyrone."]},
{c:3,n:"Here, Kitty Kitty",p:"J",l:"La Perle",r:"Achar o Charles.",s:["Fale com o Tyrone.","Para descobrir o destino: suborno de US$ 20 na porta ou o recibo no quarto.","Vá ao acampamento no noroeste de La Perle."],
 lib:"Tyrone compra mercadoria roubada. Laboratórios Kitty Litter."},
{c:3,n:"Kitty Litter Labs",p:"J",l:"La Perle",r:"Destruir os laboratórios do Tyrone.",s:["Procure nas áreas roxas do mapa.","Sinais: fumaça rosa ou canos amarelos."],lib:"Depois de vários: Spin On This, no Grayson Motel, a leste do diner perto de Grayson (US$ 10.000 — 1 fonte)."},
{c:3,n:"Car Service",p:"L",l:"Salton",r:"Roubar um Schafter V12 para o Raul.",s:["Vá ao desmanche em Salton.","Roube o Schafter V12 e entregue."],lib:"Randy passa a comprar carros. US$ 3.000 (1 fonte)."},
{c:3,n:"Top Billing",p:"B",l:"Jack of Hearts",r:"Festa das Real Dimez.",s:["Bastidores do Jack of Hearts (à direita da escada).","Siga a Roxy e passe no Peewees.","Na festa, solte o cachorro para tirar a Jacki da porta.","Como Jason, desligue a caixa de energia."]},
{c:3,n:"Boobie Time",p:"J",l:"Little Cuba",r:"Recuperar a bolsa e conhecer o Yasmani.",s:["Pegue a bolsa na água.","Vá com o Boobie até a tabacaria."],
 lib:"Yasmani compra mercadoria roubada e passa trabalhos em joalherias. A Snap Gun vem depois que você entregar o 1º item a ele."},
{c:3,n:"First Impressions",p:"-",l:"Waxman Island",r:"Trabalho com o Raul.",s:["Dirija com o Raul (garagem de Waxman Island, código 2404).","Troque para a van.","Deixe o Raul em Bayside."],lib:"US$ 3.000 (1 fonte)."},
{c:3,n:"Caught Slipping",p:"-",l:"Bayside",r:"Perseguição a partir do apartamento.",s:["Siga a perseguição até o Big House Storage."]},
{c:3,n:"Crosstown Traffic",p:"B",l:"Crosstown",r:"Metrô e barco.",s:["Lucia: começa no Courtyard Bar em Stockyard e enfrenta um dos irmãos Guardia no trem.","Jason: começa no estaleiro de La Perle, no barco; siga a virada do Karim na ponte."],lib:"US$ 3.000 (1 fonte)."},
{c:3,n:"Credit Check",p:"-",l:"Stockyard",r:"Buscar máscaras e o Dye Pack Jammer.",s:["Interfone perto da Vice Vinyl.","O jammer está na mesa do Karim."],lib:"Dye Pack Jammer: libera assaltos a bancos e Payday Loans. US$ 6.000 ou 9.000 (os guias discordam)."},
{c:3,n:"Clonin' Keys, Makin' GS",p:"-",l:"Ocean Beach",r:"Roubar o Zorrusso para o Randy.",s:["Fale com o Randy no Hathaway Apartments, em Ocean Beach.","Instale o app Key Cloner.","Entregue o carro sem dano: bônus de US$ 10.000."],
 lib:"Lista de desejos do Randy (Wish List): carros para roubar e vender."},
{c:3,n:"Sinfrontera National Bank",p:"-",l:"Vice City",r:"Reconhecimento do banco.",s:["Fotografe os 4 alvos: câmeras em cima do balcão, homem de terno rosa, dois seguranças perto dos elevadores e o painel entre os elevadores."],lib:"Security Expert."},
{c:3,n:"Security Expert",p:"B",l:"Waning Sands",r:"Sequestrar a Nicole.",s:["Casa em Waning Sands: entre pelos fundos com o Jason.","Pegue a Nicole no quarto nordeste.","Saia pelos fundos e leve-a à sala de planejamento em Stockyard."]},
{c:3,n:"Ride or Die",p:"J",l:"Loja Eris",r:"Recuperar o carro do DWNPLY.",s:["Vá ao marcador do Dre'Quan.","Leve o carro do DWNPLY à Stockyard Speedshop."],e:"O revendedor de tênis pede US$ 1.580, mas dá para pegar a bolsa sem pagar.",lib:"Cooties."},
{c:3,n:"Company Property",p:"B",l:"Skeeter's",r:"Roubo de armas com o Brian.",
 s:["Encontre o Brian no Skeeter's.","No aeródromo, carregue as caixas.","A Lucia protege a carga com a metralhadora.","O jogo volta para o Jason, que pousa (com batida) o avião."],e:"Caixas perdidas reduzem as cargas do golpe final."},
{c:3,n:"The Missing Link",p:"L",l:"Watson Bay",r:"Pegar o Monty.",s:["Comece no Sloppy Molly's, em Watson Bay.","Depois de derrubar o Monty, volte à sala de fotos e pegue a pistola 1992 do chão (só agora).","No interrogatório, mantenha o Monty acima da água: bônus Profissional."]},
{c:3,n:"Safe Word",p:"-",l:"Stockyard",r:"Roubar o cofre do Gil para treinar.",s:["Tire o cofre da mansão do Gil em Peacock Estates.","Treine: fure a fechadura, guie o cabo e segure a porta.","Dentro: pistola Kalinga .50 (+ US$ 1.500, 1 fonte). Sair antes do fim perde tudo."],e:"Recusar o tiro sobe o relacionamento da Lucia (1 fonte)."},
{c:3,n:"Cooties",p:"L",l:"Crosstown",r:"Clipe das Real Dimez.",s:["Grave o clipe.","Pinte o carro com spray.","Fuja da área vermelha e volte ao estúdio."],lib:"Taco da Bae-Luxe (1 fonte, não confirmado)."},
{c:3,n:"Bricked Up",p:"-",l:"Rockridge",r:"Achar o contato do Boobie.",s:["Vá ao Venture Apartments e estacione FORA da área vermelha.","Bata na porta vermelha: a polícia invade.","Pegue a bolsa vermelha no fim da mesa da 1ª sala: US$ 3.500 (só agora)."]},
{c:3,n:"Hidden Charges",p:"-",l:"Vice City",r:"Explosivos nas 3 torres.",s:["Leste: pelo prédio do heliponto a oeste da garagem.","Sul: passando pela piscina.","Oeste: porta norte do prédio em obras, depois a escada da torre cinza."],d:"\"Ask For Help\" troca de personagem."},
{c:3,n:"The Cartel Heist",p:"-",l:"Tequesta",r:"Golpe no banco do cartel — fim do capítulo 3.",s:["Faça um save manual em outro slot.","Comece pelo Raul.","O cofre tem tempo: uns 11 a 12 minutos com 3 cargas.","Fuja: encoste do lado esquerdo do ônibus."],lib:"Conquista Break the Bank. Uns US$ 120.000. O capítulo 4 começa em Ocean Beach.",x:"Só abre depois de todas as outras missões principais. Antes: Yago, Halifax, Growler da Vanessa e revistas do apartamento."},
// ---------------- CAPÍTULO 4 ----------------
// Revisado em 15/12/2026 contra finalboss, gamertagmythras, games.gg, u7buy, meowdb, beebom, gameriv e playday.
// A ordem do meio do capítulo varia: siga a aba Story do jogo. Muitos passos detalhados vêm só do FinalBoss.
{c:4,n:"Ocean Beach",p:"B",l:"Y Hotel",r:"Mudança para o Y Hotel.",s:["Saia do apartamento de Bayside e dirija até o Y Hotel; deixe o carro com o concierge.","Encontre a Valentina à direita no saguão.","Elevador até o 7º andar, quarto 701 no fim do corredor.","Pegue as duas taças de champanhe no balcão e leve uma para a Lucia na varanda."],x:"Ao começar, o apartamento de Bayside e o laptop da Vanessa se perdem."},
{c:4,n:"Another Life",p:"L",l:"Washington Beach",r:"Lembrança da Lucia com o Tomás.",s:["Pegue o telefone na mesa.","No fim do corredor, pegue o Tomás do berço e leve para a sala.","Use os comandos para acalmá-lo.","Ligue o rádio do balcão e aperte Y para dançar."]},
{c:4,n:"Company Cars",p:"B",l:"Status Auto Imports",r:"Um carro grátis para cada um.",s:["Fale com o concierge (Santino) no saguão do Y Hotel.","Na Status Auto Imports, fale com o Rob e cite a Valentina.","Sente no carro que quiser e confirme: um para o Jason, um para a Lucia.","Corra de volta ao Y Hotel (ganhar ou perder não muda nada)."],d:"O Comet S2 é o mais rápido; o Kamacho é melhor fora da estrada. Os dois carros ficam seus."},
{c:4,n:"Lawyer Up",p:"B",l:"Vice City",r:"Reunião com o advogado Abe.",s:["Vá ao escritório do Abe Gonzalez no centro.","Fale na recepção, depois com a Sandy nos fundos, e suba.","Termine a reunião."]},
{c:4,n:"Party Hard",p:"B",l:"Megamundo",r:"Segurança do Andrés na Megamundo.",s:["Encontre a Valentina no aeroporto e busque a bebida do Andrés em Little Cuba.","Siga o Andrés na sede da Megamundo e suba de elevador com a Petra.","Jason: derrube o guarda da sala de reunião no soco e pegue o rádio dele.","Lucia: entre pela ventilação e limpe os atiradores com a pistola silenciada (não tem munição extra).","Solte a Valentina no andar de baixo.","Jason: suba no helicóptero do terraço e puxe o Andrés para dentro."],d:"A escolha no helicóptero (atirar ou chutar) dá no mesmo."},
{c:4,n:"Heavy Lifting",p:"B",l:"Crosstown",r:"Seguir a equipe da Ajax Gym.",s:["Pegue o drive no depósito e leve à casa flutuante do Raul.","Vá de barco até o píer da Ajax Gym.","Jason: faça o tour com o J-Wang. Lucia: olhe a mochila da Raina nos armários.","Siga os fisiculturistas até o terraço do Grand Majestic Aparthotel."]},
{c:4,n:"Photo/Shoot",p:"B",l:"Tequesta",r:"Ensaio no terraço com as Real Dimez.",s:["Suba com o Dre'Quan até o terraço.","Lucia: fotografe as poses de dentro do helicóptero.","O Dre'Quan é levado: siga o carro pelo ar com o Jason.","Troque para a Lucia de moto e alcance o carro."],lib:"US$ 6.000 e duas versões da W-10 (1 fonte)."},
{c:4,n:"Making Gainz",p:"L",l:"Ajax Gym",r:"Lucia se infiltra na Ajax Gym.",s:["Comece na sala de planejamento do Raul.","Na academia: supinos no andar de cima, ajude o Nate, agachamento e levantamento terra.","Quando o Nate sair com o Kordell, use a bicicleta do outro lado da piscina.","O Nate leva você ao Trauma Floor.","Saia pela recepção e encontre o Jason ao norte da academia."],e:"Esteroide: aceitar sobe a Força da Lucia para 5/5 (recusar deixa o máximo em 4), mas muda o corpo dela. Um guia diz até o fim do capítulo, outro diz até o fim do jogo.",lib:"Blood Sweat and Gear."},
{c:4,n:"Watch It",p:"J",l:"Ocean Beach",r:"Dia com o Dre'Quan.",s:["Busque o Dre'Quan (estacionamento Cruda).","Leve-o à loja Doigt e entre com ele.","Leve-o à reunião e deixe o carro com o manobrista.","Siga-o até o Royce Jones e ouça a conversa sobre o Dante."],lib:"Fresh Evidence."},
{c:4,n:"Cash Injections",p:"L",l:"Ocean Beach",r:"Negócio de óleo com o Nate.",s:["Encontre o Nate em Ocean Beach.","Entre no carro marcado para a entrega.","Dê a volta e abra o porta-malas do Nate para pegar o pacote.","Termine o encontro."],d:"Outro guia descreve também uma perseguição para recuperar o carro do Nate num motel. Pode só abrir depois de Amateur Hour."},
{c:4,n:"Amateur Hour",p:"L",l:"Ajax Gym",r:"Ajudar o Cisco.",s:["Termine o treino na Ajax Gym e ouça o Cisco.","Mande a mensagem que ele pede pelo celular.","Troque de roupa no armário e leve o Cisco ao encontro.","Fique no carro até a deixa; ele enfrenta o diretor.","Siga a equipe e leve o Cisco de volta."],lib:"US$ 1.000."},
{c:4,n:"Dirty Work",p:"B",l:"Tequesta",r:"Fotografar a Raina no Velvet Palm Motel.",s:["Jason: marque o encontro com a Andrea.","Lucia: vá ao ponto de observação em frente ao quarto e use o binóculo.","Quando a Raina aparecer, tire as fotos pedidas.","Reagrupe e espere a ligação do Nate."]},
{c:4,n:"Too Much Baggage",p:"J",l:"Aeroporto (VCIA)",r:"Reconhecer o aeroporto trabalhando na bagagem.",s:["Faça a entrevista com o Omar e siga-o.","Dê ré no trator até engatar no carrinho e leve ao Omar.","Descarregue na esteira.","No intervalo: doca de carga, depois o corredor antes do elevador.","No banheiro ao lado da sala de segurança, coloque o clonador da Andrea.","Volte à equipe."]},
{c:4,n:"Adventures in Babysitting",p:"J",l:null,r:"Segurança do Andrés na boate The Vault.",s:["Encontre o Andrés e dirija até a The Vault.","Entre pelo corredor azul e pegue a bebida dele no bar.","Siga a Marti até o andar de cima e ache o Andrés no banheiro.","Leve-o até o elevador e o heliponto."],lib:"Avisam que o Rafa foi sequestrado: leva a Child's Play."},
{c:4,n:"Fresh Evidence",p:"J",l:"Jack of Hearts",r:"Invadir a mansão do Dante com o Dre'Quan.",s:["Busque o Dre'Quan no Jack of Hearts e vá à guarita do Dante.","Pule o muro baixo e rasteje pelo terraço.","Derrube o guarda da academia e esconda-o no armário.","Snap Gun na porta lateral; o cartão está no quarto. Distraia os guardas com uma garrafa.","Tigre: distraia com a carne crua da geladeira.","Desça de elevador até a sala do mural e copie os arquivos.","Fuja de lancha e entregue num café da Ocean Drive."],d:"Quebra-cabeça do mural: escolha o símbolo que NÃO está na parede. Um guia diz que é o brinquedo da mão segurando o microfone.",lib:"US$ 10.000."},
{c:4,n:"Power Play",p:"L",l:null,r:"Fotografar os planos e roubar o carro-forte.",s:["Siga até o prédio de serviços e entre.","Na sala de planejamento, vire o quadro branco e fotografe os planos.","Se o alarme tocar: saia, despiste a polícia e volte.","Ponha os cones na rua e espere o carro-forte.","Suba a escada da obra com o Kordell, pegue o carro de fuga e despiste a polícia."],x:"Começar Power Play APAGA o Bad Driver! do Felipe. Faça antes.",lib:"US$ 40.000."},
{c:4,n:"Child's Play",p:"B",l:null,r:"Resgatar o Rafa.",s:["Vá com o Andrés até o mirante e ache o Rafa com o binóculo.","Lucia: entre no complexo em silêncio até a sala atrás dos plásticos.","Use os sacos e a empilhadeira como cobertura.","Depois da entrega, persiga o Gustavo e proteja o Andrés.","Pegue a moto e alcance o Rafa."],lib:"US$ 30.000 (1 fonte). Conquista Family Matters."},
{c:4,n:"Headliners",p:"B",l:"Vice City",r:"Show das Real Dimez no VYB.",s:["Lucia: cuide das luzes na passagem de som.","Jason: na entrada com o Royce, confira a lista e aceite ou negue convidados.","Foto do grupo VIP e libere mesa para a Sexyy Red.","O DWNPLY invade: limpe o caminho no soco e vá atrás dele.","Leve as Dimez aos bastidores e assista ao show."],e:"Mesas VIP mudam o dinheiro: Donatello Lambrini tem mais seguidores, depois KD; os desenvolvedores pagam mais na hora. Até uns US$ 50.000 (1 fonte).",lib:"Conquista DWNFALL."},
{c:4,n:"Close Surveillance",p:"J",l:"Ocean Beach",r:"Vigiar o Nate e o Francisco (Cisco).",s:["Encontre o Karim num estacionamento em Ocean Beach.","Ache os dois com o binóculo e siga até o carro.","Entre com o drone pela janela aberta.","Vá ao apartamento 405 pela varanda.","Ponha as câmeras na estante e no quarto e ouça o interrogatório."]},
{c:4,n:"Delivery Method",p:"J",l:"Aeroporto (VCIA)",r:"Criar o disfarce da Lucia no aeroporto com a Andrea.",s:["Entre com o disfarce que a Andrea passar.","No escritório da Transport Security Services, use os arquivos e computadores marcados.","Faça a parte do autenticador de vinhos.","Termine a conversa com a Andrea."]},
{c:4,n:"Team Building",p:"L",l:"Ajax Gym",r:"Recrutar o Arlo com o Kordell.",s:["Encontre o Kordell e vá com ele ao galpão perto da Northwest 8th Avenue.","Na jaula: deixe o primeiro soco passar e contra-ataque.","Vença e o Arlo aceita.","Vá com o Kordell à Riverbank, na Northbrook Drive, em Little Cuba.","Encontre o Raul."]},
{c:4,n:"Fully Catered",p:"B",l:"Aeroporto (VCIA)",r:"Roubar o caminhão do bufê.",s:["Na área de carga do aeroporto, pegue um caminhão branco da Plane & Simple.","Despiste a polícia e entregue no Vanaro Shipping Terminal.","Volte à base e encha as bolsas marcadas com o dinheiro falso."]},
{c:4,n:"VCIA Takedown",p:"B",l:"Aeroporto (VCIA)",r:"Golpe no aeroporto.",s:["Save manual. Comece na sala de planejamento do Raul.","Lucia: siga o Nate e a Janice até o banheiro perto da esteira de bagagem.","Jason: no terraço, 5 minutos para pôr o aparelho no armário atrás da porta de luz verde.","Lucia: caixa de vinho e portão do cofre.","Jason: derrube o Omar na sala de bagagem, carregue as bolsas e leve o caminhão ao avião.","Pegue a Lucia na picape branca e persiga o avião.","Lucia: vença a Raina, chegue à cabine e pouse na água."],x:"LMG 6 do Francisco: está no chão perto do caminhão batido. Pegue antes de entrar na van de fuga.",lib:"US$ 250.000. Conquista Hi-Jacked. Cofres de banco do Yasmani."},
{c:4,n:"Sunset",p:"B",l:"Ocean Beach",r:"Fuga pela água — ponto sem volta.",s:["Pegue o bilhete na recepção do Y Hotel.","Vá à casa flutuante do Raul na marina.","A polícia chega: use o píer como cobertura.","Derrube primeiro o helicóptero; depois defenda o barco enquanto o parceiro dirige.","Passe sob as pontes, pelo canal, e deixe o barco."],x:"Ponto sem volta: sem mundo aberto e com a conta corrente do BuckMe congelada até Operation Savage Glory (capítulo 5)."},
{c:4,n:"Starting From Zero",p:"B",l:null,r:"Recuperar o drive e encontrar o Giorgio.",s:["Pegue um carro no ferro-velho.","Vá ao Aqua Stadium e ache a Andrea na arquibancada, lado sudoeste.","Pegue o drive e a estátua no Big House Storage, em Crosstown.","Siga a mensagem até o bar do terraço do Acai Dreams.","Termine a reunião com o Giorgio."],e:"Na escolha com a pistola a arma está descarregada dos dois jeitos. Atirar no Mattia marca o Jason como Ruthless (1 fonte).",lib:"Capítulo 5. Conquista Top of the World, Ma."},
// ---------------- CAPÍTULO 5 ----------------
// Revisado em 15/12/2026 contra finalboss, gamertagmythras, games.gg, vice, playday e meowdb.
{c:5,n:"Bird in the Hand",p:"B",l:"Guarda Costeira",r:"Roubar um helicóptero da base militar.",s:["Na cobertura do Giorgio, troque de roupa e vá à academia conhecer o Vinny, o Kevin e a Liz.","Embarque no helicóptero do terraço. Lucia: use o binóculo na base da Guarda Costeira e nas pontes.","Desça no barco do Kevin e vá até a base militar.","Visão noturna: siga o Vinny pela água e abra a grade de metal.","Suba a escada, entre pela escotilha do teto e abra o hangar pelos controles da passarela.","Segure os soldados enquanto o helicóptero sai e embarque.","Jason: use o lança-foguetes. Espere o alvo ficar vermelho e derrube os dois jatos."],d:"Começa logo depois de Starting From Zero. Não há escolhas aqui."},
{c:5,n:"Taking Liberties",p:"B",l:"Tequesta Retreat",r:"Conversa com o Giorgio.",s:["Vá ao spa da cobertura, ao lado da academia.","Fale com o Giorgio e siga-o até o escritório.","Fique até o fim da reunião com o Dardan."],d:"Sem combate. Libera dois marcadores: o Mattia (VC Baby) e o Vinny (Doggie Bag). Pode fazer em qualquer ordem."},
{c:5,n:"VC Baby",p:"B",l:"Tequesta Retreat",r:"Ajudar ou não o Mattia.",s:["Fale com o Mattia nos sofás brancos da cobertura.","Siga-o pelo corredor até a cena com a Kat.","Escolha ajudar ou recusar.","Se ajudar: a Lucia distrai o Dardan enquanto você pega a chave dele.","Desça pelo elevador de carros, pegue qualquer carro e leve o Mattia ao hospital em menos de 4 minutos."],e:"Recusar termina a missão em poucos minutos e a história segue igual. Ajudar muda uma cena dos créditos (1 fonte) e puxa o Jason para Professional (1 fonte): para o melhor final, ajude."},
{c:5,n:"Doggie Bag",p:"L",l:null,r:"Buscar o cachorro Rocco num navio de cruzeiro.",s:["Fale com o Vinny e entre no navio com ele.","Suba de elevador até o convés aberto.","Tire os guardas da escada e siga pela pista de corrida vermelha até o Rocco.","De perto, dê o petisco e pegue o cachorro.","Carregue-o pelas escadas, use cobertura antes da piscina e chegue ao ponto de saída."],d:"O ponto exato do Rocco e da saída muda de guia para guia: siga o marcador."},
{c:5,n:"Operation Savage Glory",p:"B",l:null,r:"Ataque à Guarda Costeira para pegar a carga.",s:["Abre na cobertura depois de VC Baby e Doggie Bag.","Lucia, na ponte: ponha a carga explosiva no pilar de luz roxa (mova até o sinal acertar) e depois as outras.","Jason, no navio: limpe a área de pouso com a mira, siga o Rocco entre os contêineres e plante os explosivos.","Embarque no helicóptero e exploda o navio.","Lucia: mergulhe da ponte e nade até a grade de luz verde; siga o túnel até a base.","Abra o portão para a equipe.","Fique perto da carga e proteja o Kevin do homem do RPG.","Na fuga pela rede de carga, atire nos barcos e helicópteros."],lib:"Mundo aberto de volta. Conquista Snow Storm. US$ 50.000 (1 fonte)."},
{c:5,n:"Protective Custody",p:"B",l:"Panos Plaza",r:"Prisão e fuga.",
 s:["Na porta de vidro do Lucretia Law Group, escolha Proceed.","Na cobertura: Lucia joga a tacada de sinuca; Jason leva o HD ao ponto de entrega.","Emboscada na água e prisão.","Jason sai da cela: barre a porta com os armários e vá ao arsenal.","Defenda a delegacia e abra caminho até o galpão.","Galpão: segure uma parede de cobertura contra a NOOSE em vez de avançar.","No blindado, com o Méndez ferido, ATIRE quando o comando aparecer."],e:"Não atirar no Méndez e esperar faz surgir \"Take the Deal\": é um final ruim e antecipado.",x:"PONTO SEM VOLTA: antes, pague US$ 150.000 ao Abe, deposite o resto na Poupança e faça save manual em outro slot.",d:"Postpone devolve você ao mundo aberto com o marcador no lugar."},
{c:5,n:"The End of the Road",p:"B",l:null,r:"Final.",s:["Começa sozinha depois de Protective Custody.","Voe até a torre e limpe os atiradores das varandas.","Jason: use o computador na mesa perto das janelas.","Lucia: cubra o Jason e atravesse o andar em chamas até o elevador.","Pegue o carro esportivo azul, suba a rampa e desça pelo elevador da obra.","Vá de conversível até Flemming Key.","No bloqueio da ponte, escolha entre Swim for It e No Surrender."],e:"Para o melhor final: Swim for It (e confirme a saída se o comando aparecer). As condições estão no cartão Final do jogo.",lib:"Conquista You Gotta Know When to Get Off. Lista de 100%. O jogo volta ao mundo aberto."},
];

// Histórias paralelas e Strangers & Freaks
// {n, quem, cap, l, sf (conta p/ Strangers & Freaks), m:[missões], rec, ach}
const S = [
{n:"Kenton — mergulhos",quem:"Jason",cap:"Cap. 1 (Island Dreams)",l:"Key Lento",sf:0,m:["Search the Dive Sites (7 sets; 5 para o 100%)","Check in with Kenton","Maritime Dispute (cap. 3)"],rec:"Tesouros",ach:"This Was No Boat Accident"},
{n:"Cal — pesca",quem:"Jason",cap:"Cap. 1 (Feng Shui)",l:"Cabanas de pesca",sf:0,m:["Catch a Bigger Fish — desafio de pesca a oeste de Key Lento"],ach:"Baited My Tackle"},
{n:"Shirley",quem:"Jason",cap:"Cap. 1 — PERDÍVEL",l:"Key Lento",sf:0,m:["Get Shirley's Rum","Steal the Scooter"],rec:"Não conta para nada"},
{n:"Kirk — Skunk Ape",quem:"Ambos",cap:"Cap. 1",l:"Hamlet",sf:1,m:["Search for the Skunk Ape (só à noite)","Search for Tree Effigies","Help Kirk Find Mr. Mangrove (só à noite)"]},
{n:"Kyle — Fazenda McKittrick",quem:"Lucia",cap:"Cap. 2 (Slam Dunk)",l:"Fazenda McKittrick",sf:1,m:["Check Out McKittrick Farm","Collect Chemicals for Kyle","Buddy? (Check on Kyle)"]},
{n:"Alvan — turistas desaparecidos",quem:"Ambos",cap:"Cap. 2",l:"Port Gellhorn",sf:1,m:["Gellhorn's Missing Tourists","Missing Person (Return to the Trophy Room)"]},
{n:"Billy — Thrillbillies",quem:"Ambos",cap:"Cap. 2 (Coffee Break)",l:"Thrillbilly Mud Club",sf:0,m:["Thrillbillies (até US$ 2.500)","Twist Wrist, Smash, Grab (US$ 2.000)","Mall Rats — cap. 3, Ocean Beach (US$ 12.000)","The Impaler — cap. 3, Ambrosia","Hometown Heroes (US$ 10.000)"],rec:"~US$ 26.500",ach:"The Lone Rider"},
{n:"Bret — caça",quem:"Jason",cap:"Cap. 2 (Coffee Break)",l:"Lummox County",sf:0,m:["Veteran Hunted (Meet Bret)","15 Target Decks de caça"],rec:"Rifle único Killtelligence SM-69",ach:"Fair Game"},
{n:"Moses — carros",quem:"Lucia",cap:"Cap. 2",l:"Oficina do Moses",sf:0,m:["Steal Vehicles for Moses","Collect Moses' Gift"]},
{n:"Roubos opcionais do cap. 2",quem:"Ambos",cap:"Cap. 2 (Coffee Break)",l:"Port Gellhorn",sf:0,m:["Hit Avery Pawn","Hit Kingpin Bowling (Let's Go Bowling: relógio, escopeta, cofre e fuga)","Impounded Vehicle"]},
{n:"Yago — rachas",quem:"Jason",cap:"Cap. 3 (Dealer's Choice)",l:"Little Cuba",sf:1,m:["Join a Street Race (1º lugar US$ 3.000)","Bumper to Bumper (kit nitro)","Race Against Yago — Freeway Run, COM TEMPO LIMITE, faça logo","Brother to Brother (ganha o carro do Yago)"],rec:"Carro do Yago"},
{n:"Yasmani — joias e bancos",quem:"Ambos",cap:"Cap. 3 (Boobie Time)",l:"Little Cuba",sf:0,m:["Jewelry Jobs (Snap Gun)","ATM Jobs","Payday Loan Jobs","Steal the Gold Blammer","Bank Jobs","That's Where the Money Is... (cap. 4 — cofres grandes)","Tail the Security Van"],ach:"Sneakthief / Maximum Withdrawal"},
{n:"Randy — lista de carros",quem:"Ambos",cap:"Cap. 3 (Clonin' Keys)",l:"Ocean Beach",sf:0,m:["Randy's Wish List (16 carros)","Steal the Coquette D10","Dale Mamba","Mansion Thrax","Delivery Day","Collect the Tempesta"],rec:"Até ~US$ 35.000 por carro esportivo intacto",ach:"Supply & Demand"},
{n:"Tyrone — Kitty Litter",quem:"Jason",cap:"Cap. 3 (Here, Kitty Kitty)",l:"Grayson",sf:0,m:["Take Out Kitty Litter (labs, US$ 2.000–2.500 cada)","Spin On This — bar perto de Grayson (US$ 10.000)"],ach:"Spin On This!"},
{n:"Andy — Cellerica",quem:"Lucia",cap:"Cap. 3",l:"Belville",sf:0,m:["Climbing the Cellerichain (3 partes)","Pay the Cellerica Fee","Peach!","Read the Label","Puff Puff Pass"],ach:"Road to Rehabilitation"},
{n:"Papa Audacity — dublê",quem:"Ambos",cap:"Cap. 3",l:"Vice City",sf:1,m:["The Unknown Stuntman","Trial by Tire","Quit Your Job Sell Your House","AudaCity Stunts","Catching a Whale","The Audacity"]},
{n:"Dunk — dicas de roubo",quem:"Ambos",cap:"Cap. 3",l:"Vice City",sf:0,m:["Dunk's Robbery Tips"]},
{n:"Dr. Merle — No Flushers",quem:"Ambos",cap:"Qualquer",l:"Vice City",sf:1,m:["The Final Flush"]},
{n:"Freddie",quem:"Ambos",cap:"Qualquer",l:"Vice City",sf:1,m:["Retest Freddie's Defenses"]},
{n:"Dodos Rising (manifestantes)",quem:"Ambos",cap:"Qualquer",l:"Vice City",sf:1,m:["Bring Out the Chimp","Sisters of the Sea","Twin Flames","Dodo Rise"]},
{n:"Scarlet",quem:"Ambos",cap:"Qualquer",l:"Vice City",sf:0,m:["Scarlet Sun"]},
{n:"Pilot Pete",quem:"Jason",cap:"Cap. 4",l:"Hamlet",sf:1,m:["The Last Mile (x2)","Pete's Deliveries (x2)","Deliver Packages"]},
{n:"Eddie Acosta",quem:"Ambos",cap:"Cap. 4",l:"Vice City",sf:0,m:["Attend Eddie Acosta's Party"]},
{n:"Shayna",quem:"Lucia",cap:"Cap. 4 — COM TEMPO LIMITE, perdível",l:"Vice City",sf:0,m:["Pick up Shayna"],rec:"Não conta para nada"},
];

// Roteiro: fases em ordem, cada passo pode abrir algo no guia
// link: {m:"missão"} | {s:"história paralela"} | {a:"conquista"} | {p:"local" → abre o painel de pendências da área}
const ROTEIRO = [
{t:"Regras de ouro",q:"Valem o jogo inteiro",i:"⭐",p:[
 {t:"Nunca ative cheats: eles desativam conquistas e o salvamento."},
 {t:"Faça um save manual no começo e no fim de cada capítulo."},
 {t:"Escaneie todo carro diferente com o WAiNK (conta para Whip It Good e para o 100%).",l:{a:"Whip It Good"}},
 {t:"Estude os animais com o binóculo sempre que vir um bicho novo (100%)."},
 {t:"Antes de um ponto sem volta, deposite o dinheiro da mão no BuckMe."}]},
{t:"Capítulo 1 — Key Lento",q:"Do começo até Recalibration (Tourist Trap é ponto sem volta)",i:"🌴",p:[
 {t:"Faça os 5 reparos da casa do Jason antes de buscar a Lucia (fecham em Coming Home).",l:{sys:"casa"}},
 {t:"Depois de Feng Shui: os 5 recados para a Lucia (roupas da Andy, compras, flores, colar, cabelo) ANTES de buscá-la: sobem o relacionamento e depois fecham.",l:{m:"Coming Home"}},
 {t:"Treine na varanda do Jason a cada janela de treino (força e fôlego).",l:{sys:"fit"}},
 {t:"Shirley: rum e scooter — só existe no capítulo 1.",l:{s:"Shirley"}},
 {t:"Meditação da varanda com a Lucia depois de Down to Earth (perdível).",l:{sys:"medit"}},
 {t:"Desafio de pesca do Cal (não some: volta depois).",l:{a:"Baited My Tackle"}},
 {t:"Termine um dos games da TV de casa.",l:{a:"Stick Fiddler"}},
 {t:"Comece os mergulhos do Kenton.",l:{s:"Kenton — mergulhos"}},
 {t:"À noite, comece a linha do Kirk (Skunk Ape) — conta para Strangers & Freaks.",l:{s:"Kirk — Skunk Ape"}},
 {t:"Medite em cada ponto roxo que aparecer.",l:{a:"Positive Mental Attitude"}},
 {t:"Limpe a grana e o loot de Key Lento antes de sair.",l:{p:"Key Lento"}},
 {t:"Em Recalibration: save manual + deposite o dinheiro. Depois vem o ponto sem volta.",l:{m:"Recalibration"}}]},
{t:"Capítulo 2 — Port Gellhorn",q:"Do motel até Checking Out (ponto sem volta)",i:"🏍️",p:[
 {t:"Depois de Coffee Break, comece o Billy (Thrillbillies).",l:{s:"Billy — Thrillbillies"}},
 {t:"Veteran Hunted: caça com o Bret (só Jason).",l:{s:"Bret — caça"}},
 {t:"Pegue as 3 cartas e 2 revistas do Starlet Motel antes de Checking Out.",l:{m:"Checking Out"}},
 {t:"No dia de Girls' Trip, vá ao Delights entre 15h e 18h: show da Vicki.",l:{m:"Girls' Trip"}},
 {t:"Roube o Kingpin Bowling: relógio, escopeta, cofre e fuja.",l:{a:"Let's Go Bowling"}},
 {t:"Faça Kyle e Alvan — os dois contam para Strangers & Freaks. Save antes do Kyle: se ele morrer, a linha pode quebrar.",l:{s:"Kyle — Fazenda McKittrick"}},
 {t:"Com o casal junto: perca 4 estrelas e roube 3 lojas seguidas.",l:{a:"Hot Together"}},
 {t:"Registre 10 carros no Scooter Bros.",l:{a:"On the Spot"}},
 {t:"Limpe a grana e o loot de Port Gellhorn.",l:{p:"Port Gellhorn"}},
 {t:"Junte US$ 15.000 e faça Afternoon Delight antes de Checking Out.",l:{m:"Prepare for Vice City"}}]},
{t:"Capítulo 3 — Vice City",q:"De Welcome to Vice City até The Cartel Heist",i:"🌆",p:[
 {t:"Faça LOGO a corrida Race Against Yago: tem tempo limite.",l:{s:"Yago — rachas"}},
 {t:"Ligue para o Halifax antes do fim do capítulo (partes 2 e 3 de Dubious Provenance).",l:{m:"Dubious Provenance"}},
 {t:"Em Company Property, não perca nenhuma caixa.",l:{m:"Company Property"}},
 {t:"Yasmani: assalte uma joalheria sem ser visto com a Snap Gun.",l:{a:"Sneakthief"}},
 {t:"Depois de Credit Check, use o Dye Pack Jammer e comece a lavar notas.",l:{a:"Dime on the Dollar"}},
 {t:"Randy: comece a lista de 16 carros (entregue sem amassar).",l:{s:"Randy — lista de carros"}},
 {t:"Jason: labs do Tyrone. Lucia: linha do Andy.",l:{s:"Tyrone — Kitty Litter"}},
 {t:"Papa Audacity (dublê) — conta para Strangers & Freaks.",l:{s:"Papa Audacity — dublê"}},
 {t:"Limpe a grana e o loot de Vice City.",l:{p:"Vice City"}}]},
{t:"Capítulos 4 e 5 — Ocean Beach",q:"De Ocean Beach até Protective Custody (ponto sem volta)",i:"🏝️",p:[
 {t:"Pegue os 2 carros grátis da Valentina no começo do capítulo 4.",l:{m:"Company Cars"}},
 {t:"Faça o Bad Driver! do Felipe antes de Power Play: ele some quando a missão começa.",l:{m:"Power Play"}},
 {t:"Antes de Sunset: save manual, colete, munição e dinheiro na mão. O mundo aberto só volta depois de Operation Savage Glory.",l:{m:"Sunset"}},
 {t:"Yasmani: That's Where the Money Is... libera os cofres grandes.",l:{a:"Maximum Withdrawal"}},
 {t:"Pilot Pete (só Jason) — conta para Strangers & Freaks.",l:{s:"Pilot Pete"}},
 {t:"Shayna tem tempo limite (não conta para nada — opcional).",l:{s:"Shayna"}},
 {t:"Limpe a grana e o loot de Ocean Beach.",l:{p:"Ocean Beach"}},
 {t:"Junte US$ 150.000 no BuckMe para a taxa do Abe.",l:{m:"Protective Custody"}},
 {t:"Faça tudo o que quiser do capítulo 5 ANTES de Protective Custody.",l:{m:"Protective Custody"}}]},
{t:"Depois da história — 100%",q:"O jogo volta ao mundo aberto; nada do 100% se perde",i:"🏆",p:[
 {t:"Abra no jogo Progresso > Estatísticas > 100% e use a aba 100% deste guia."},
 {t:"Limpe Hamlet e Grassrivers.",l:{p:"Hamlet"}},
 {t:"Limpe Ambrosia e o Thrillbilly Mud Club.",l:{p:"Thrillbilly Mud Club"}},
 {t:"Limpe Mount Kalaga e Lummox County.",l:{p:"Mount Kalaga"}},
 {t:"Limpe Capri e Watson Bay.",l:{p:"Watson Bay"}},
 {t:"Feche as contagens: manobras, estandes, corridas, drones, gangues, cartas, WAiNK, flamingos.",l:{a:"Cunning Stunts"}},
 {t:"Termine as Strangers & Freaks que faltarem (precisa de 8).",l:{a:"Strangers & Freaks"}},
 {t:"Conquistas secretas: jato do VCIA, tanque, drink em Ocean Beach, showroom, OVNI.",l:{a:"Catch Me If You Can"}},
 {t:"Por último: Vice Got a Price!",l:{a:"Vice Got a Price!"}}]},
];

// Itens do 100% (Progresso > Estatísticas > 100% Completion, segundo a PowerPyx)
const CEM = [
["História","Concluir a história"],["História","100 tarefas opcionais"],["Crime","39 de 39 operações de gangue"],["Crime","22 de 22 trabalhos de banco"],
["Crime","7 de 7 Payday Loans"],["Crime","34 de 35 Smash 'n' Grabs"],["Crime","50 de 91 assaltos a lojas"],["Crime","8 de 8 cofres roubados"],
["Crime","US$ 100.000 em drogas vendidas a receptadores"],["Crime","US$ 100.000 em joias vendidas"],["Crime","US$ 250.000 em notas marcadas"],["Crime","US$ 200.000 em veículos vendidos"],
["Exploração","5 de 7 sets do Kenton"],["Exploração","15 de 18 coleções de cartas"],["Exploração","100 locais WAiNK"],["Exploração","33 de 33 descobertas subaquáticas"],
["Exploração","30 de 34 revistas, livros e HQs (7 trocas de livros)"],["Exploração","15 de 18 pontos de meditação"],["Exploração","100 de 125 flamingos de cocaína"],["Exploração","2 de 2 playlists únicas"],
["Exploração","70 de 79 estilos descobertos"],["Atividades","30 de 40 corridas únicas"],["Atividades","10 de 13 ouros em desafios de corrida"],["Atividades","42 de 42 ouros nos estandes de tiro"],
["Atividades","4 de 4 videogames"],["Atividades","5 de 7 adversários de sinuca"],["Atividades","2 de 3 minigolfes"],["Atividades","90 de 100 cestas de basquete"],
["Atividades","42 de 42 provas de drone"],["Atividades","300 de 397 manobras"],["Atividades","70 de 80 desafios"],["Atividades","15 de 15 Target Decks do Bret"],
["Descoberta","200 de 277 modelos de veículo escaneados"],["Descoberta","50 de 66 armas padrão"],["Descoberta","100 de 255 animais estudados"],
];

// Conquistas: [nome, G, requisito, como fazer, oculta, link]
// link: {k:[categorias do mapa]} | {t:[tipos]} | {m:"missão"} | {p:"local"}
const ACT = ["race","drone","range","arcade","fishing","hunting","hoop","knife","basejump","meditation","stunt"];
const A = [
["Vice Got a Price!",0,"Desbloquear todas as outras","Sai sozinha quando as outras 54 estiverem feitas.",0,null],
["A Long Road",100,"100% de conclusão","A lista aparece depois da história em Progresso > Estatísticas. Veja a aba 100% deste guia.",0,null],
["Cunning Stunts",40,"Completar 250 manobras","Somam: saltos de dublê (130), passar sob pontes (202 — as mais rápidas), voos de faca (40) e saltos BASE (25). Uma vez cada basta.",0,{k:["stunt","bridge","knife","basejump"]}],
["The Shootist",40,"Ouro em todos os desafios de tiro","Dois estandes: Griffin (Vice City) e Rodgers Ranch (Port Gellhorn). Compre o Waiver Pass (US$ 5) e tire ouro em todos.",0,{k:["range"]}],
["Maximum Withdrawal",40,"Roubar 5 cofres de banco e fugir","Libera em That's Where the Money Is... (cap. 4). Siga o carro-forte até o banco, abra o cofre e fuja de moto, trocando de carro (4 estrelas).",0,{k:["bank"]}],
["Strangers & Freaks",30,"Completar 8 linhas de estranhos","Contam: Dr. Merle, Freddie, Dodos Rising, Kirk, Kyle, Alvan, Yago, Papa Audacity e Pilot Pete. Veja a aba Paralelas.",0,{t:["Side Mission"]}],
["Don't Touch My Deck",30,"Completar 3 coleções de cartas","Escolha as 3 coleções menores (veja a lista na aba Mapa).",0,{k:["card"]}],
["You WAiNKer!",30,"Escanear 100 locais com o WAiNK","A pé, segure cima + RB perto de pontos de interesse. Há 108 no total.",0,{k:["waink"]}],
["Master of None",20,"Fazer cada tipo de atividade uma vez","Pesca, caça, golfe, estande de tiro, sinuca, basquete, videogame, corrida e manobra.",0,{k:ACT}],
["Earn Cash, Not Kudos",20,"Vencer 20 corridas diferentes","Ícones azuis. Há 40 corridas únicas.",0,{k:["race"]}],
["Hot Together",20,"Perder 4 estrelas com o parceiro e escapar","Com Jason e Lucia juntos (a partir de Coffee Break), arrume 4 estrelas e fujam até sumir.",0,null],
["Retail Therapy",20,"Roubar 3 lojas seguidas com o parceiro","Com os dois juntos, roubem 3 lojas em sequência sem perder a estrela.",0,{k:["store"]}],
["Whip It Good",20,"Descobrir 100 veículos","Escanear com o WAiNK basta. Supercarros em Ocean Beach, vans em Port Gellhorn.",0,{k:["vehicle"]}],
["The Goodtime State",20,"Explorar todo Leonida","Revele o mapa todo — de avião é mais rápido.",0,null],
["Pest Control",20,"Roubar uma operação de cada gangue","9 gangues. Ícones amarelos; pegue todos os valiosos do local.",0,{k:["gang"]}],
["Dime on the Dollar",20,"Lavar US$ 250.000 em notas marcadas","Depois de Credit Check use o Dye Pack Jammer, roube bancos e Payday Loans e venda as notas a um receptador.",0,{t:["Fence"]}],
["Top Fun",15,"Vencer um drone Top Fun em cada local","14 locais de drone.",0,{k:["drone"]}],
["Treat Yo Self",15,"Gastar US$ 100.000 em lojas","Acumulativo. Roupas, carros e armas contam.",0,null],
["Little Boxes",15,"Comprar todas as garagens","8 garagens (~US$ 160.000), depois de Daily Driver.",0,{t:["Garage","Parking Garage"]}],
["On the Spot",15,"Registrar 10 veículos no Scooter Bros","Depois de Moses, pelo app.",0,null],
["Baited My Tackle",10,"Vencer o Cal na pesca","Depois de Feng Shui, ponto roxo a oeste de Key Lento.",0,{k:["fishing"]}],
["Stick Fiddler",10,"Terminar um videogame","3 na TV de casa (Tenebrae Lux, Street Trash III, Time Jackers Rewind) e 1 no arcade.",0,{k:["arcade"]}],
["Positive Mental Attitude",10,"Meditar em todos os pontos","18 pontos (ícone roxo). Com os dois juntos conta duplo. Pode ser perdível — faça cedo.",0,{k:["meditation"]}],
["Gunslinger",10,"5 abates num só Combat Focus","Ative o Combat Focus num tiroteio e derrube 5.",0,null],
["Sneakthief",10,"Roubar uma joalheria sem ser visto","Depois dos Jewelry Jobs do Yasmani: Snap Gun na porta dos fundos, ache o código do cofre e saia sem ser visto.",0,{k:["smash"]}],
["A Classic Blitz Play",10,"Roubar um carro-forte e fugir","Acontece no cap. 4.",0,null],
["One Last Thing",5,"Completar 50 desafios","Progresso > Desafios. Comece pelos mais fáceis.",0,null],
["Just Like Paradise",5,"Completar Gone Fishing","História.",1,{m:"Gone Fishing"}],
["Paradise Lost",20,"Completar o capítulo 1","História.",1,{m:"Discharge Time"}],
["T**s Ass Drug Money",20,"Completar o capítulo 2","História.",1,{m:"Checking Out"}],
["Vice City, Baby!",20,"Completar o capítulo 3","História.",1,{m:"Another Life"}],
["Top Of The World, Ma",20,"Completar o capítulo 4","História.",1,{m:"Starting From Zero"}],
["You Gotta Know When to Get Off",50,"Completar a missão final","História.",1,{m:"The End of the Road"}],
["Trust",10,"Completar Breakfast Run","História.",1,{m:"Breakfast Run"}],
["Break the Bank",25,"Completar The Cartel Heist","História.",1,{m:"The Cartel Heist"}],
["Family Matters",15,"Completar Child's Play","História.",1,{m:"Child's Play"}],
["DWNFALL",15,"Completar Headliners","História.",1,{m:"Headliners"}],
["Hi-Jacked",25,"Completar VCIA Takedown","História.",1,{m:"VCIA Takedown"}],
["Snow Storm",25,"Completar Operation Savage Glory","História.",1,{m:"Operation Savage Glory"}],
["Road to Rehabilitation",15,"Final da linha do Andy","Só Lucia, cap. 3, Belville: 5 missões até Puff Puff Pass.",1,{p:"Belville"}],
["This Was No Boat Accident",15,"Final da linha do Kenton","Mergulhos do Kenton até Maritime Dispute.",1,{p:"Key Lento"}],
["The Lone Rider",15,"Final da linha do Billy","Thrillbilly Mud Club: 5 missões até Hometown Heroes.",1,{p:"Thrillbilly Mud Club"}],
["Supply & Demand",20,"Final da linha do Randy","Lista de carros do Randy até Delivery Day.",1,null],
["Spin On This!",15,"Final da linha do Tyrone","Feche labs Kitty Litter e vá ao bar perto de Grayson.",1,{p:"Grayson"}],
["Fair Game",15,"Caçar um animal único para o Bret","Só Jason, depois de Coffee Break. Lummox County.",1,{k:["hunting"]}],
["Catch Me If You Can",10,"Partida não programada no VCIA","Roube um jato na ponte de embarque, decole e voe 1 km.",1,{p:"Aeroporto (VCIA)"}],
["Challenging Tank",10,"Ficar 'kinda hot' nos Rhinos","Roube um tanque no lado sul da Mile Zero Air Station.",1,{p:"Mile Zero Air Station"}],
["In The Beginning…",5,"Drink com vista em Ocean Beach","Ocean View Rooftop Bar: peça um Apple Martini (?).",1,{p:"Ocean View Rooftop Bar"}],
["Capital Offense",5,"Sair quebrando um showroom","Com o clonador (cap. 3), dirija um Banshee azul pela vitrine de uma concessionária no sul de Vice City (?).",1,null],
["Let's Go Bowling",5,"Roubo no boliche","Kingpin Bowling: relógio, escopeta, cofre do escritório e fuja.",1,{p:"Kingpin Bowling"}],
["Personal Best",5,"Uma parceria com apelo popular","Relacionada ao casal; requisito exato não confirmado (?).",1,null],
["Actions Speak Louder",5,"Escolhas feitas","Ligada ao perfil criminal; sai jogando normalmente (?).",1,null],
["Bad Luck, I Guess",5,"A segunda vez é a que vale","Como Lucia, roube de novo a Payday Loans do prólogo e fuja a pé (?).",1,null],
["The Truth Is Out There",5,"Que diabos aconteceu?","Sozinho, depois das 2h, na estrada a noroeste do Starlet Motel (?).",1,{p:"Starlet Motel"}],
["Ten Pin",5,"Drive-by corpo a corpo","Derrube 10 pedestres num drive-by de moto em 60 s (?).",1,null],
];

// Categorias do painel "Perto daqui"
const GRANA = ["safe","loot","towatm","treasure","doubloon","watch","package","bank","payday","store","smash","weapon","gang","kittylab","fence"];
const COLEC = ["card","flamingo","scoop","waink","magazine","meteorite","underwater","bottle","bookswap","mural","streetart","playlist","clothing","vehicle","meditation","easteregg","kenton"];
const ATIV  = ["race","drone","stunt","bridge","knife","basejump","hoop","range","arcade","fishing","hunting","bret","event"];

// ===== Entre missões: o que aparece / o que fazer DEPOIS de cada missão =====
// tp: rel (relacionamento) | perde (some depois) | grana | fit (academia/boost) | side (paralela) | info
// l: {sys:"casa|rel|fit|grana|boost|medit"} abre a aba Como funciona | {s:..} | {m:..} | {a:..}
const ENTRE = {
"Gone Fishing":[
 {i:"🏠",tp:"info",t:"Você volta para a casa do Jason em Key Lento: é a base do capítulo 1. As missões 3 a 7 podem ser feitas em qualquer ordem."},
 {i:"🔨",tp:"rel",t:"Reparos da casa: degraus da frente, telhado com goteira, grade, buraco na parede e pintura da parede. Um marcador na casa mostra a lista. Termine ANTES de buscar a Lucia (Coming Home): depois fecham.",l:{sys:"casa"}},
 {i:"📚",tp:"perde",t:"Leia as revistas da casa: \"Body Copy\" no deck dos fundos, perto da churrasqueira e dos pesos; \"Off the Hook\" no balcão do depósito/galpão de baixo. Ao todo são 5 leituras na casa (Ashes of Glory, Lethal By Design, Orca, Body Copy, Off the Hook)."},
 {i:"🔫",tp:"grana",t:"Arma única Assassin Nipper .38: alçapão escondido no chão, sudeste de Permit Keys. Use o modo foco para achar (1 fonte)."}],
"Unwanted Attention":[
 {i:"🥃",tp:"perde",t:"Shirley (vizinha): compre rum na Three Sheets e leve para ela. Mais ou menos um dia depois, roube a scooter da Peggy. Ela libera o carro dela para você usar. Some no fim do capítulo.",l:{s:"Shirley"}},
 {i:"🦜",tp:"side",t:"Na Three Sheets, pergunte ao atendente sobre o barulho de pássaros: começa a atividade Exotic Animals Front."}],
"Island Dreams":[
 {i:"🤿",tp:"grana",t:"Tesouros submersos do Kenton liberados. Não é perdível: dá para continuar nos capítulos seguintes.",l:{s:"Kenton — mergulhos"}}],
"Feng Shui":[
 {i:"📞",tp:"rel",t:"A Lucia vai ser solta. Antes de buscá-la (Coming Home), faça os preparativos abaixo — depois eles fecham."},
 {i:"👕",tp:"rel",t:"Roupas da Lucia: a Andy liga depois de Feng Shui. Encontre-a no Manatee's Rest."},
 {i:"🛒",tp:"rel",t:"Mercado: compre e deixe as compras em casa."},
 {i:"💐",tp:"rel",t:"Flores: compre para entrega."},
 {i:"📿",tp:"rel",t:"Colar na The Siren's Chest, US$ 475. No capítulo 2 a Linda do motel pega o colar como garantia: pague os US$ 900 na recepção e ele volta."},
 {i:"💈",tp:"rel",t:"Cabelo ou barba do Jason na Barnacle Beauties."},
 {i:"🔨",tp:"perde",t:"Termine os reparos da casa agora, se faltou algum.",l:{sys:"casa"}},
 {i:"💾",tp:"perde",t:"Faça um save manual antes de buscar a Lucia."}],
"Buck Me":[
 {i:"🏦",tp:"grana",t:"Meta do capítulo 1: US$ 5.000 na Poupança da Família. É o dinheiro que passa para o capítulo 2; carteira e conta corrente se perdem.",l:{sys:"grana"}},
 {i:"📦",tp:"grana",t:"Lost Drugs do Donnie: 4 pacotes espalhados por Mariana County (um guia fala em 8, na região do Cotton Mouth Lake). Venda no trailer do Donnie: paga melhor que o depósito do Brian. Um jogador entregou os 4 de uma vez e não recebeu nada — entregue aos poucos."}],
"Down to Earth":[
 {i:"🧘",tp:"perde",t:"Meditação com a Lucia: depois desta missão, de manhã ela puxa conversa na cozinha. Vá com ela até a varanda e aceite. Só existe no capítulo 1. Para a conquista os guias discordam: um diz que precisa de todos os pontos, outro diz 15 de 18. Faça para não arriscar.",l:{a:"Positive Mental Attitude"}}],
"Day Release":[
 {i:"🚗",tp:"rel",t:"Clock Out: a Lucia liga pedindo carona. Busque-a antes das 16h (hora do jogo) no Key Lento Community Center. Se recusar, perde."},
 {i:"🍺",tp:"perde",t:"Ring the Bell!: o Cal chama para o Rusty Anchor. Dê carona para ele até em casa: libera a camiseta branca e o boné do Rusty Anchor para comprar. Perdível."}],
"Clear Skies":[
 {i:"💰",tp:"perde",t:"Venda agora toda droga e mercadoria roubada ao Donnie. Um guia diz que ele para de comprar já em Clear Skies, outros dizem depois de Swamped."}],
"Building a Life":[
 {i:"💬",tp:"rel",t:"Na próxima missão (Swamped) o Brian fala da aposentadoria. Conte para a Lucia: sobe o relacionamento. Ficar quieto faz cair depois (1 fonte)."}],
"Swamped":[
 {i:"🕶️",tp:"perde",t:"Na próxima missão (Don Gone): pegue os óculos aviador no banheiro do trailer e abra o porta-malas do carro do Donnie (revólver H&L .38) ANTES de se livrar do carro."}],
"Recalibration":[
 {i:"⛔",tp:"perde",t:"PONTO SEM VOLTA: Tourist Trap, Home Sweet Home e Discharge Time vêm em seguida. Faça um save manual em outro slot."},
 {i:"💰",tp:"perde",t:"Você perde: dinheiro da carteira, conta corrente do BuckMe, a casa de Key Lento e os carros do Jason. Fica: a Poupança da Família. Deposite tudo antes e pegue os pagamentos pendentes do Brian.",l:{sys:"grana"}},
 {i:"📋",tp:"perde",t:"Confira: Shirley (rum e scooter), meditação com a Lucia, revistas da casa, esconderijo sob o assoalho da casa esvaziado, Ring the Bell!, Clock Out, vendas ao Donnie, US$ 5.000 na Poupança."},
 {i:"🧥",tp:"perde",t:"Em Home Sweet Home (com a Lucia): ligue para a Andy e chegue ao carro dela sem ser vista para ganhar a jaqueta da Andy."}],
"What's in the Bag?":[
 {i:"🏨",tp:"perde",t:"Pegue as 5 coisas do Starlet Motel antes de Checking Out: carta Vicki (banheiro do escritório, no chão ao lado do vaso), carta Bryson Powers (lavanderia, em cima da máquina), carta Victor Maravilla (porta da geladeira da cozinha), revista na mesa da recepção e \"Children of Wizard Wang\" no balcão da cafeteria. Existem cópias em outros lugares e o 100% não depende delas."},
 {i:"🔍",tp:"side",t:"Examine os pôsteres de desaparecidos na parede da recepção: abre a Kelly County Tip Line (dá para terminar depois da mudança)."},
 {i:"🐈",tp:"fit",t:"Gatos perto do motel e os pesos perto da piscina dão Foco e força."}],
"Overnight Charges":[
 {i:"💵",tp:"grana",t:"Pague a Linda logo: US$ 900 se for à recepção antes. Um guia diz que vira US$ 1.080 se ela tiver que ir ao quarto e que é para pagar em dinheiro antes de Slam Dunk. Sem pagamento, ela segura o colar da Lucia."}],
"Just Moved In":[
 {i:"🔧",tp:"side",t:"Wyman no estacionamento do motel, de capô aberto: fale com ele como Lucia (\"Car Trouble?\"). Dá Foco e ele manda US$ 50 pelo BuckMe depois. Só no motel; a história dele no Mud Club continua depois."},
 {i:"❤️",tp:"rel",t:"Volte ao quarto sempre que o ícone do motel ficar rosa (cuidar do Jason).",l:{sys:"rel"}}],
"Girls' Trip":[
 {i:"💃",tp:"perde",t:"Vá ao Delights NO MESMO DIA, entre 15h e 18h do jogo, sem dormir nem começar outra missão: o show da Vicki só acontece agora."}],
"Behind on Payments":[
 {i:"💰",tp:"grana",t:"(Próxima: Slam Dunk) Revista o Dr. Bill antes de sair com os remédios: ele carrega dinheiro extra."}],
"Coffee Break":[
 {i:"★",tp:"side",t:"Abre o Billy (Thrillbillies: US$ 2.500 em 1º lugar) e depois Twist Wrist, Smash, Grab (US$ 2.000).",l:{s:"Billy — Thrillbillies"}},
 {i:"🦌",tp:"side",t:"Veteran Hunted: caça com o Bret, só com o Jason.",l:{s:"Bret — caça"}},
 {i:"🔫",tp:"grana",t:"Gellhorn Outfitters vende a escopeta Darknite Drifter (~US$ 2.400), só lá."},
 {i:"👽",tp:"fit",t:"Sonho dos alienígenas (boost permanente) e estande do Rodgers Ranch para Foco: não achei confirmação nestes guias — veja na aba Como funciona.",l:{sys:"boost"}}],
"Prepare for Vice City":[
 {i:"💰",tp:"grana",t:"Precisa de US$ 15.000 no BuckMe. Afternoon Delight: a Vicki manda 10.000 no dia seguinte. Faltou? Venda carros ao Moses ou loot ao Dunk. Dinheiro na mão some se você morrer ou for preso: deposite."},
 {i:"🍓",tp:"side",t:"Panfleto \"Pilot Wanted\" na frente do escritório do motel: começa o Kyle (Check Out McKittrick Farm, US$ 400). Faça um save antes: se o Kyle morrer ou o avião cair, a linha dele pode quebrar (e a conquista Strangers & Freaks).",l:{s:"Kyle — Fazenda McKittrick"}}],
"Afternoon Delight":[
 {i:"⛔",tp:"perde",t:"Checking Out começa na porta do banheiro do quarto. Save antes. Pegue a escopeta Gutterball Moreland 850 em cima da cama antes de sair."},
 {i:"🎱",tp:"side",t:"Sinuca no Delights e carta Harley numa mesa da parede leste: um guia diz que somem, outro diz que o clube reabre no capítulo 3. Faça agora por garantia."}],
"Checking Out":[
 {i:"🏁",tp:"perde",t:"Faça LOGO a Race Against Yago: tem ampulheta.",l:{s:"Yago — rachas"}},
 {i:"📞",tp:"perde",t:"Ligue para o Halifax antes do fim do capítulo 3 (trabalhos da estátua de Dubious Provenance).",l:{m:"Dubious Provenance"}}],
"Company Property":[
 {i:"🔫",tp:"perde",t:"(Próxima: The Missing Link) Pegue a pistola dourada do Monty durante a missão."}],
"The Missing Link":[
 {i:"🔫",tp:"perde",t:"(Próxima: Safe Word) Pegue a Kalinga .50 do Gil durante a missão."}],
"Cooties":[
 {i:"💰",tp:"perde",t:"(Próxima: Bricked Up) Pegue a bolsa vermelha do Boobie: US$ 3.500."}],
"Hidden Charges":[
 {i:"⛔",tp:"perde",t:"The Cartel Heist fecha o capítulo 3. Antes: garagem do Del Rio Boulevard (código 92665), revistas do apartamento, Yago e Halifax. Save manual."}],
"Watch It":[],
"Photo/Shoot":[
 {i:"💉",tp:"fit",t:"(Próxima: Making Gainz) Aceite o esteroide com Y: a Lucia ganha um 5º nível de força. Se não escolher a tempo, o jogo recusa.",l:{sys:"fit"}}],
"Fully Catered":[
 {i:"🔫",tp:"perde",t:"(Próxima: VCIA Takedown) No último tiroteio, pegue a LMG 6 do Francisco."}],
"VCIA Takedown":[
 {i:"⛔",tp:"perde",t:"Sunset fecha o capítulo 4. Antes: registre o Impaler 80 do Felipe, atenda a ligação da Shayna (ampulheta) e faça Bad Driver!. Save manual."}],
"Taking Liberties":[
 {i:"⚠",tp:"perde",t:"VC Baby é perdível: faça agora.",l:{m:"VC Baby"}}],
"Operation Savage Glory":[
 {i:"⛔",tp:"perde",t:"A porta do Lucretia Law Group (\"Proceed or Postpone\") trava o fim do jogo. Junte US$ 150.000 no BuckMe para o Abe e faça tudo que quiser antes.",l:{m:"Protective Custody"}}],
};

// ===== Como funciona: sistemas do jogo =====
const SIS = [
{k:"casa",i:"🔨",t:"Reparos da casa do Jason",q:"Capítulo 1 · grátis · fecha ao buscar a Lucia",b:[
 "Um marcador na casa do Jason mostra a lista. Dá para fazer em visitas separadas.",
 "1. Escada da frente (perto do carro): puxe a tábua quebrada (LT+RT) e martele a nova (RT). Faça primeiro.",
 "2. Telhado com goteira: suba a escada ao lado da entrada e pregue as telhas novas.",
 "3. Grade da varanda dos fundos (onde ficam os pesos): desça para o deck de baixo, de frente para a casa, e use a pistola de pregos.",
 "4. Parede do quarto: ao lado da cama, parafuse os painéis com a furadeira nos pontos marcados.",
 "5. Pintar a parede do quarto: só aparece perto da saída da Lucia. Latas aos pés da cama, rolo no analógico esquerdo. Verde, azul ou pêssego — a cor não importa.",
 "Recompensa: nenhum dinheiro; a Lucia reage à casa arrumada. Os passos 1 a 5 acima vêm de 1 fonte — a lista dos 5 reparos foi confirmada por 2.",
 "Três guias dizem que os reparos fecham com a volta da Lucia: faça tudo antes de buscá-la."]},
{k:"rel",i:"❤️",t:"Relacionamento Jason & Lucia",q:"4 níveis · menu de pausa > Jason & Lucia",b:[
 "Níveis: 1 Running on Empty · 2 Not So Hot · 3 Crazy in Love · 4 Hot Together. Nunca cai abaixo do 1. Um coração com som aparece quando algo conta.",
 "Início: com os 5 recados do capítulo 1 (roupas da Andy, compras, flores, colar, cabelo) + reparos + carro no Joey, a Lucia já começa com 3 de 4.",
 "Sobe mais: roubos e missões juntos (o que mais rende), atividades juntos (minigolfe, mergulho, academia, praia, compras, sinuca, basquete, jet ski) pelo menu do parceiro (segure ► no direcional).",
 "Gestos pequenos: segurar a mão (RT), beijo e abraço ao se encontrar, pagar comida e bebida, responder mensagens e ligações rápido, dormir juntos, depositar na Poupança da Família.",
 "Alterne para a Lucia com frequência: se só um personagem joga, o nível trava antes do Hot Together.",
 "Desce: ignorar mensagens, ficar muito tempo separado, abandonar o parceiro numa atividade, atropelar o parceiro, falhar missão junta, deixá-lo sozinho com a polícia, perfil Brutal.",
 "Recompensa: não dá bônus de atributo nem desconto. Hot Together libera cenas íntimas (ícone de dois corações) e, segundo uma fonte, conta para o melhor final (junto com perfil Professional e US$ 2 milhões na poupança)."]},
{k:"fit",i:"💪",t:"Academia: Força, Fôlego e Foco",q:"3 atributos · 4 níveis cada · Jason e Lucia separados",b:[
 "Força (coração rosa) = vida máxima. Só sobe com pesos: levantamento terra (5 reps), agachamento (5), barra fixa (12), kettlebell (14), supino e crucifixo.",
 "Fôlego (raio) = estamina para correr, nadar e pedalar. Sobe com saco de pancada, esteira, bicicleta, e também correndo, pedalando e nadando na rua.",
 "Foco (olho) = duração da câmera lenta ao mirar. Não usa janela de treino e nunca cai.",
 "JANELA DE TREINO: Força e Fôlego só contam se você terminar o treino com uma janela aberta (veja no app Fitness). Sair no meio perde o ganho. Pular várias janelas faz o nível cair.",
 "Comando: segure LT+RT para subir, solte devagar para descer, B larga a barra. Não fique martelando os gatilhos. No saco de pancada, aperte quando a marca rosa alinhar — mire em 90+.",
 "Onde: academia de casa na varanda do Jason (cap. 1, de graça; proteína na geladeira). Academias pagam uma vez na recepção (ícone de halter azul): Muscle Sands em Ocean Beach é grátis; as outras vão de US$ 250 a 1.800.",
 "Atalho: depois de Coffee Break, treinar com um personagem treinaria o outro também, e cada nível leva 3 a 4 treinos (1 fonte, não confirmado na revisão).",
 "Corpo: comer mais do que gasta engorda, menos emagrece; treinar ganha músculo, parar perde. Fome, músculo e gordura aparecem no app Fitness. Dormir bem recupera vida e foco.",
 "Foco rápido: Rodgers Ranch (nordeste de Port Gellhorn), passe de US$ 5, desafio Market Range Beginner de ~5 segundos — reinicie até o nível 4. Também há o Griffin Shooting Range em Vice City.",
 "Também dão foco: meditação, basquete, sinuca, golfe, pesca."]},
{k:"boost",i:"👽",t:"Bônus permanentes de atributo",q:"Easter eggs que aumentam o máximo · só para quem fez",b:[
 "Mushroom Maze (cap. 1): caixa com olho num contêiner no Lake Tallaloko, ao norte de Millport → +Fôlego.",
 "The Final Flush (cap. 1): pôster com QR no banheiro masculino de Corsair Key → Dr. Merle no Frank's Waffles → estação de esgoto → +Fôlego.",
 "Morango do Kyle (cap. 2): panfleto Pilot Wanted no Starlet Motel; coma o primeiro morango no celeiro → +Fôlego. Não recuse.",
 "Resgate alienígena (OVNI): sonho só depois de Coffee Break → +Vida, +Fôlego e +Foco.",
 "Circles of Hell (cap. 2+): garagem vermelha \"Hell Hole\" no norte de Port Gellhorn, perto de Draper Bay, entre meia-noite e 4h, sozinho → +Vida.",
 "Concurso de tiro às iguanas: evento aleatório no mato a leste de Port Gellhorn, aposta de US$ 250 → +Foco. Não vá embora no meio.",
 "Lavagem cerebral: depois dos dois bunkers do Presidente, memorial Friends of Freedom no centro de Vice City → +Foco.",
 "Making Gainz (cap. 4): aceite o esteroide (Y) → 5º nível de força só para a Lucia.",
 "Faça um save antes do celeiro do Kyle, da garagem do inferno e da base alienígena. Fonte única (ConquestCapped) — trate como (?)."]},
{k:"grana",i:"🏦",t:"Dinheiro, BuckMe e pontos sem volta",q:"O que passa de um capítulo para o outro",b:[
 "Cap. 1: a Poupança da Família (aberta em Buck Me) é o único dinheiro que sobrevive. Meta do capítulo: US$ 5.000 (os guias discordam se é limite ou só meta).",
 "Fim do cap. 1 (Tourist Trap): perde carteira, conta corrente do BuckMe, a casa e os carros do Jason. Fica a Poupança da Família.",
 "Cap. 2: US$ 15.000 na conta corrente para Prepare for Vice City. A Vicki manda 10.000 depois de Afternoon Delight; complete vendendo carros ao Moses.",
 "Fim do cap. 2 (Checking Out): perde o quarto do motel; Port Gellhorn continua aberto. Os carros registrados vão para o pátio da polícia (Get Your Wheels devolve um).",
 "Abe: US$ 75.000 no cap. 4 e mais US$ 150.000 no cap. 5, os dois pelo BuckMe.",
 "Sunset congela a conta corrente até Operation Savage Glory. No fim do jogo, o que não estiver na Poupança pode se perder.",
 "Vender: Donnie paga mais que o Brian no cap. 1, mas para de comprar depois de Swamped (um guia diz já em Clear Skies)."]},
{k:"medit",i:"🧘",t:"Meditação",q:"18 meditações em 10 pontos · conquista Positive Mental Attitude",b:[
 "Ícone roxo no mapa. Cada ponto vale uma vez por personagem; com os dois juntos conta para os dois.",
 "A primeira é na varanda da casa do Jason, no cap. 1, depois de Down to Earth: siga a Lucia depois da conversa de manhã na cozinha. Só existe no cap. 1. Se ela é obrigatória para a conquista, os guias discordam (um diz 15 de 18 bastam) — faça para não arriscar.",
 "O último ponto só aparece depois de todos os outros e precisa do Jason e da Lucia.",
 "Meditar também sobe o Foco."]},
];

// ===== Capítulos 3 a 5 (substitui as entradas curtas acima) =====
Object.assign(ENTRE,{
"Checking Out":[
 {i:"🏁",tp:"perde",t:"Yago (só Jason): depois de Dealer's Choice abra a mensagem do Manuel. Faça \"Join a Street Race in Salton\" e \"Bumper to Bumper\" (US$ 500). Alguns dias depois aparece a corrida com AMPULHETA: em Salton fale com o Santiago, escolha a 2ª corrida (Freeway Run) e alugue um carro. Vitória = US$ 3.800 e libera Brother to Brother. Se o tempo acabar, perde o fim da história dele (pode afetar Strangers & Freaks).",l:{s:"Yago — rachas"}},
 {i:"🚗",tp:"grana",t:"Carros parados na frente do Y Hotel (Vice Beach): vários valem mais de US$ 10.000 vendidos. Somem no capítulo 4. (Uma fonte diz que não dá para roubar.)"}],
"Welcome to Vice City":[
 {i:"📚",tp:"perde",t:"Revistas do apartamento de Bayside: \"Passion B.C.\" ao lado da banheira e \"Two Pricks in the Bush\" na mesa em frente à TV. Somem com o apartamento."},
 {i:"💻",tp:"perde",t:"Laptop da Vanessa: a senha é MuffinsQueen15 (foto do cachorro Muffins + desenho \"Queen\" e \"Class of '15\"). A mensagem do \"Unknown\" traz o código 92665."},
 {i:"🚗",tp:"grana",t:"Garagem da Vanessa em La Perle: atravesse o estacionamento em frente à Twa Ponya Tattoo, garagem cinza com laço rosa pichado. Código 92665: Pfister Growler rosa de graça (vale uns US$ 22.660) e a garagem fica sua."},
 {i:"🎶",tp:"side",t:"Na boate, antes de conhecer as Dimez: aumente o grave na pista para o show do Dwnfly e passe no camarote VIP do térreo para ouvir a conversa do Boobie."}],
"Meet the Heders":[
 {i:"🗿",tp:"perde",t:"Bolsa no armário do apartamento: leve a estátua à Evelyn Andrews Antiques em Capri (Dubious Provenance). Entregar ao Halifax dá o relógio Crowex Octane (1 fonte).",l:{m:"Dubious Provenance"}}],
"Dubious Provenance":[
 {i:"⏳",tp:"perde",t:"A continuação do Halifax aparece alguns dias depois — comece cedo. No fim, no depósito dele: US$ 2.500 em dinheiro e joias, um '32 Hustler e a estátua de bronze. Tudo some no fim do capítulo 3. Se recusou a oferta, faça a ligação \"Call Halifax About the Statue\" antes."},
 {i:"💾",tp:"perde",t:"Save antes da escolha no Sweetbay Inn. 3 guias dizem: confie no Halifax para abrir a parte final (1 diz o contrário). Matar ou poupar no fim mexe no Perfil Criminal."}],
"Credit Check":[
 {i:"🎒",tp:"grana",t:"Com o Dye Pack Jammer você já pode assaltar bancos pequenos e Payday Loans. Códigos dos cofres do Yasmani: Casa de Empeño 1680, Richardson Jewelry 6815, Donovan Banks & Co. 0104."}],
"Company Property":[
 {i:"🔫",tp:"perde",t:"(Próxima: The Missing Link) Depois de derrubar o Monty, volte à sala de fotos e pegue a pistola 1992 do chão antes de sair. No interrogatório, Monty acima da água = bônus Profissional."}],
"The Missing Link":[
 {i:"🔫",tp:"perde",t:"(Próxima: Safe Word) Termine o treino do cofre do Gil até o fim: dentro tem a Kalinga .50 (e uns US$ 1.500). Sair antes perde tudo."}],
"Cooties":[
 {i:"💰",tp:"perde",t:"(Bricked Up) Estacione FORA da área vermelha no Venture Apartments. Depois de bater na porta vermelha a polícia invade: pegue a bolsa vermelha do Boobie no fim da mesa da 1ª sala. US$ 3.500."}],
"Hidden Charges":[
 {i:"⛔",tp:"perde",t:"The Cartel Heist fecha o capítulo 3. Antes: laptop/Growler e revistas do apartamento, Yago, Halifax. Save manual em outro slot."}],
"The Cartel Heist":[
 {i:"✅",tp:"info",t:"Continuam no capítulo 4 (1 fonte): entregas do Randy e o Key Cloner, Cellerica da Andy, trabalhos do Yasmani, bancos pequenos e Payday Loans, Kingpin Bowling e operações de gangue."}],
"Ocean Beach":[
 {i:"🏨",tp:"info",t:"Base nova: Y Hotel. Às vezes um cliente acha que você é o manobrista e entrega um Grotti Furia: entre no carro e fique com ele (1 fonte: o Randy pagaria mais de US$ 25.000)."}],
"Another Life":[
 {i:"🚗",tp:"perde",t:"(Próxima: Company Cars) Fale com o concierge para ganhar um carro para cada um. Faça no começo do capítulo. O concierge também dá a garagem grátis da Thompson Court, com 2 vagas (1 fonte)."}],
"Lawyer Up":[
 {i:"📞",tp:"perde",t:"Shayna (só Lucia, com AMPULHETA): dirija perto de Hamlet para receber a ligação. Busque-a na prisão e leve à casa do Raph em Southside. Conversar ≈ US$ 1.200; brigar com os 3 ≈ US$ 5.000 a 6.500. Um guia diz que só aparece depois de Child's Play.",l:{s:"Shayna"}}],
"Party Hard":[
 {i:"💰",tp:"grana",t:"Taxa do Abe: US$ 75.000 pelo BuckMe. A história só anda depois de pagar."},
 {i:"🚗",tp:"perde",t:"Bad Driver! (mensagem da Andrea) — some quando Power Play começa. Ache o Felipe no fundo do bar em Millport; ele foge para o mato. Matar = US$ 20.000. Poupar = Collect Felipe's Gift: Impaler '80 preto na capela perto do cemitério Lost Heaven (registre por US$ 1.050, senão pode perder). Só dá um dos dois: em dinheiro, matar vale mais."},
 {i:"🔫",tp:"grana",t:"Na mesma viagem a Millport: revólver Jack Sheepe H&L .38 na Biff's Gun Supply, US$ 2.260 (1 fonte)."}],
"Heavy Lifting":[
 {i:"❤️",tp:"rel",t:"It's a Date!: encontro opcional no Courtyard Bar. Faça agora: depois de Making Gainz o casal não pode sair junto até VCIA Takedown.",l:{sys:"rel"}}],
"Photo/Shoot":[
 {i:"🏍️",tp:"perde",t:"Presente do Dre'Quan, alguns dias depois desta missão: moto Nagasaki SFB 1000 num beco em La Perle (atrás da funilaria / Pay 'n' Spray). Registre por US$ 3.150 ou venda por mais de US$ 5.000."},
 {i:"🎉",tp:"side",t:"Festa do Eddie Acosta em Heathcliff Heights: ele tenta vender um NFT. Não pague."},
 {i:"✈️",tp:"grana",t:"Pilot Pete chama o Jason: Passing the Torch. ANTES de entrar no avião, passe pela porta vermelha do hangar até a sala dos fundos: fuzil KZ-59 na mesa e cofre com código 3718. Paga US$ 12.000 e libera entregas de 7 pacotes (US$ 20.000 por rodada).",l:{s:"Pilot Pete"}},
 {i:"💉",tp:"fit",t:"(Próxima: Making Gainz) Decida sobre o esteroide: Força 5/5 para a Lucia, mas o corpo dela muda. Save antes.",l:{sys:"fit"}}],
"Making Gainz":[
 {i:"👔",tp:"info",t:"(Próxima: Watch It) O Dre'Quan oferece uma roupa da Nola; só dá para ficar com uma (não confirmado nesta revisão)."},
 {i:"🏋️",tp:"perde",t:"A área restrita da Ajax Gym (Three Plate Club) fecha quando VCIA Takedown começa. Termine o que quiser lá antes."}],
"Fresh Evidence":[
 {i:"⛔",tp:"perde",t:"Power Play apaga o Bad Driver! do Felipe. Faça antes e deixe um save."}],
"Child's Play":[
 {i:"🔫",tp:"perde",t:"(Headliners) Depois da briga com o DWNPLY, fique no clube e pegue a pistola K17 dele (não confirmado nesta revisão). Save antes."}],
"Fully Catered":[
 {i:"🔫",tp:"perde",t:"(Próxima: VCIA Takedown) No fim, com o Jason, perto do caminhão batido em La Perle: pegue a Goodwin LMG 6 do Francisco no chão enquanto a Andrea carrega a van. Única chance. Save antes."}],
"VCIA Takedown":[
 {i:"🏦",tp:"grana",t:"Yasmani: sente na janela do Café Orquídea (Ocean Beach) e escolha \"Wait at the Cafe\". Siga o carro-forte até o banco. Cofre do gerente: 8529. Leve o Dye Pack Jammer. São 8 cofres de uns US$ 65.000 a 205.000; 5 dão conquista. Não some: dá para fazer depois da história.",l:{a:"Maximum Withdrawal"}},
 {i:"🏦",tp:"grana",t:"Poupança da Família em US$ 500.000: 20% de desconto em Ride Meets e garagens. Próxima meta: US$ 1 milhão (1 fonte)."},
 {i:"❤️",tp:"rel",t:"O casal pode sair junto de novo. Relacionamento, Poupança da Família e Perfil Criminal pesam no final: veja a receita no cartão.",l:{sys:"fim"}},
 {i:"🚗",tp:"grana",t:"Lista do Randy: a Mamba GTC está na mansão de Leaf Links e a chave fica dentro da casa (o Key Cloner não funciona nela). Também faltam Thrax e Tempesta."},
 {i:"🚙",tp:"perde",t:"Pegassi Toros (lista do Randy): o que fica na frente do Pegassi Residences some quando você se muda para lá no capítulo 5. Há outro na orla de Vice Beach (1 fonte)."},
 {i:"⛔",tp:"perde",t:"O bilhete na recepção do Y Hotel inicia Sunset e fecha o mundo aberto até quase o fim do capítulo 5. Antes: Shayna, registro do Impaler, colete e munição cheios, DINHEIRO NA MÃO (a conta corrente congela) e save manual em outro slot."}],
"Sunset":[
 {i:"🚨",tp:"info",t:"Sem mundo aberto e com a conta corrente congelada até terminar Operation Savage Glory, no capítulo 5."}],
"Starting From Zero":[
 {i:"🔒",tp:"info",t:"As próximas missões vêm em sequência, sem mundo aberto, até terminar Operation Savage Glory."}],
"Taking Liberties":[
 {i:"🤝",tp:"info",t:"VC Baby (Mattia) e Doggie Bag (Vinny) abrem juntas. As duas são obrigatórias e nenhuma some: faça na ordem que quiser.",l:{m:"VC Baby"}}],
"Operation Savage Glory":[
 {i:"🗣️",tp:"info",t:"Honest Abe: vá ao escritório do Abe no centro e ouça o plano de saída. Depois vem Unfinished Business, que fica aberta enquanto ele trabalha no acordo: é a hora de limpar o mundo aberto."},
 {i:"🏦",tp:"grana",t:"Taxa do Abe: US$ 150.000 pelo BuckMe, ALÉM dos 75.000 do capítulo 4. Só depois de pagar Protective Custody abre."},
 {i:"🎬",tp:"perde",t:"Prepare o melhor final antes de escolher Proceed: US$ 2 milhões na Poupança da Família, relacionamento Hot Together e os dois com perfil Professional.",l:{sys:"fim"}},
 {i:"🌀",tp:"side",t:"Bunker do Freddie Gibbs (noroeste do Lake Leonida): completar o encontro libera furacões no clima, dinheiro e uma Benefactor Dubsta dourada. Ficar muito tempo com ele pode baixar o relacionamento (1 fonte)."},
 {i:"🗝️",tp:"side",t:"Bunkers do Presidente: memorial Friends of Freedom no centro de Vice City, Little Cuba, Shark Tooth Island e Big Pine. Dá o Pea Shooter, um fuzil da Guerra Fria e a Girardi ES9 (1 fonte).",l:{sys:"boost"}},
 {i:"🚗",tp:"side",t:"Penumbra FF verde numa garagem de Vespucci Island; Sunlite Motel (Shore Drive), 2º andar, toldo vermelho, entre meio-dia e 13h: arma Little Friend W-10; chapéu de cowboy num bazar em Port Gellhorn (1 fonte)."},
 {i:"⛔",tp:"perde",t:"\"Proceed\" na porta do Lucretia Law Group começa o fim e não tem volta. Antes: dinheiro todo na Poupança (o que estiver na mão ou na conta corrente pode se perder) e save manual em outro slot. Se o save ficar só depois disso, não dá para mudar perfil nem relacionamento.",l:{m:"Protective Custody"}}],
"The End of the Road":[
 {i:"🏆",tp:"info",t:"Depois dos créditos você volta ao mundo aberto, antes da parte final. Nada do 100% se perde: use a aba 100% e o Roteiro.",l:{sys:"fim"}}],
});
SIS.push({k:"fim",i:"🎬",t:"Final do jogo (SPOILER)",q:"Como pegar o melhor final · revisado em 15/12/2026 em 7 guias",b:[
 "RECEITA DO MELHOR FINAL: US$ 2 milhões na Poupança da Família + relacionamento Hot Together (4/4) + Jason e Lucia com perfil Professional + atirar no Méndez + Swim for It na ponte. A maioria dos guias concorda.",
 "Certeza: ninguém testou cada condição separada. O meowdb viu 5 vídeos desse final com US$ 2 milhões (em 4 deles, na Poupança da Família). Um guia fala em US$ 3 milhões; outro aceita perfil Hardened. Na dúvida, passe de 2 milhões.",
 "Tudo isso precisa estar pronto ANTES de escolher Proceed no escritório do Abe.",
 "Escolha 1 — Méndez (Protective Custody): atire. Esperar sem atirar abre Take the Deal, e os dois morrem no pântano.",
 "Escolha 2 — cobertura (só em alguns caminhos, ligados a relacionamento ruim): Stay Down = a Lucia vive e o Jason morre. Defend Jason = os dois morrem.",
 "Escolha 3 — ponte (The End of the Road): Swim for It ou No Surrender. No Surrender mata os dois sempre.",
 "Swim for It com menos de US$ 2 milhões: a Lucia escapa e o Jason vai preso.",
 "Swim for It com perfil Psycho ou pior: dá errado e os dois morrem.",
 "Perfil limpo: trabalhos com poucas mortes. Nenhum guia tem conserto rápido no fim: cuide disso desde já.",
 "Dinheiro: o que estiver fora da Poupança pode se perder quando o final começa. Deposite antes.",
 "Depois dos créditos o jogo volta à pergunta Proceed / Postpone (5 guias; 3 dizem que volta só antes da última missão). Para mudar perfil ou relacionamento, carregue um save manual antigo."]});

// ===== Itens que somem: onde, QUANDO, o que ganha e como (por id do mapa) =====
// d: só dá para pegar DURANTE essa missão | a/ate: aparece depois da missão a, até a missão ate
const FIX = {
"unique-weapon-039":{d:"Don Gone",
 quando:"Só durante a missão Don Gone, perto do fim do capítulo 1. Não fica parado no mapa: o pino só marca a região.",
 ganha:"Revólver único H&L .38 do Donnie, de graça. Ele vai junto para o capítulo 2 (armas únicas não se perdem na virada).",
 passos:["Jogue Don Gone: você põe a bolsa do Donnie no carro dele e depois precisa afundar ou queimar o carro.","ANTES de se livrar do carro, pare e vá até a traseira.","Abra o porta-malas: o revólver está lá dentro. Pegue.","Só depois termine a missão."]},
"meditation-002":{a:"Down to Earth",ate:"Tourist Trap",
 quando:"Capítulo 1, depois de Down to Earth, numa manhã na casa do Jason.",
 ganha:"Uma meditação (Foco) que só existe no capítulo 1. Os guias discordam se é obrigatória para a conquista Positive Mental Attitude — faça para não arriscar.",
 passos:["Durma na casa do Jason e acorde de manhã.","A Lucia puxa conversa na cozinha: ouça.","Siga a Lucia até a varanda.","Aceite quando ela oferecer para meditar.","Se não acontecer: durma de novo e repita."]},
"clothing-pickups-002":{a:"Unwanted Attention",ate:"Tourist Trap",
 quando:"Capítulo 1, mais ou menos na época do rum da Shirley (depois de Unwanted Attention). Nem sempre está montado — se não tiver ninguém, ainda não apareceu.",
 ganha:"3 roupas que não são vendidas em loja nenhuma: camiseta Gator Howling Moon (US$ 12), óculos redondos dourado e violeta (US$ 2) e tênis Second-Hand Classic (US$ 7).",
 passos:["Saia da casa do Jason e vá para o sul.","Passe pela casa da Shirley e atravesse a rua.","O bazar é na casa da esquina: tem balões quando está aberto e uma senhora numa poltrona com o jacaré de estimação dela (Gary).","Compre as 3 peças na mesma visita.","Se estiver vazio: faça mais uma missão ou durma para passar o dia e volte. O bazar some no fim do capítulo 1 (uma fonte diz que volta depois — não arrisque)."]},
"magazine-056":{a:"Checking Out",ate:"The Cartel Heist",
 quando:"Capítulo 3, enquanto o apartamento do Boobie em Bayside for sua base.",
 ganha:"Livro \"Passion B.C.\" — conta para o 100% (revistas, livros e HQs).",
 passos:["Entre no apartamento de Bayside.","Passe pelo quarto até o banheiro.","Está ao lado da banheira: aperte Examinar."]},
"magazine-057":{a:"Checking Out",ate:"The Cartel Heist",
 quando:"Capítulo 3, enquanto o apartamento de Bayside for sua base.",
 ganha:"Livro \"Two Pricks in the Bush\" — conta para o 100%.",
 passos:["Entre no apartamento de Bayside.","Está na mesa de vidro em frente à TV: aperte Examinar."]},
"unique-weapon-092":{d:"Headliners",
 quando:"Só durante a missão Headliners (capítulo 4). Não confirmado na revisão de 15/12: faça um save antes.",
 ganha:"Pistola única K17 do DWNPLY.",
 passos:["Depois da briga com o DWNPLY, escolha ficar no Club VYB (\"Stay in the Club\").","Passe pela cabine do DJ.","Entre no depósito à esquerda da escada e passe pela porta seguinte.","A pistola está no chão. Se sair da boate antes, perde."]},
"unique-weapon-093":{d:"VCIA Takedown",
 quando:"Só durante a missão VCIA Takedown (capítulo 4).",
 ganha:"Metralhadora única Goodwin LMG 6 do Francisco, com mira.",
 passos:["Na parte em que o caminhão bate em La Perle e o Francisco é resolvido, o controle passa para o Jason.","Enquanto a Andrea carrega a van, procure no chão ao lado do caminhão batido.","Pegue a LMG 6 antes de a Andrea chamar e antes de terminar a parte do Jason."]},
"clothing-pickups-033":{a:"Moses",
 quando:"Capítulo 2 em diante, em Port Gellhorn (um jogador só viu depois do começo da missão Moses). Nem sempre está montado.",
 ganha:"Chapéu de cowboy marrom do Arthur Morgan (referência a Red Dead Redemption 2), uns US$ 35 (um jogador viu por US$ 5).",
 passos:["Vá para a Orchard Avenue, no sudoeste de Port Gellhorn, a noroeste da Dirt Merchants.","Da garagem do Moses, desça para o sul passando o posto e olhe à esquerda: balões e placas \"Yard Sale\".","O chapéu fica em cima do estojo de violão no sofá, no fundo do quintal.","Compre o chapéu PRIMEIRO: segundo uma fonte, ao comprar qualquer coisa o bazar some.","Se não tiver ninguém: avance a história ou passe um dia e volte."]},
};

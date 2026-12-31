const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function go(id){$$('.screen').forEach(x=>x.classList.toggle('active',x.id===id));$$('.nav-item').forEach(x=>x.classList.toggle('selected',x.dataset.go===id));window.scrollTo(0,0)}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
const beliefs=[
["As Escrituras Sagradas","A Bíblia é a Palavra de Deus escrita, inspirada pelo Espírito Santo, e revela o conhecimento necessário para a salvação e orienta a fé e a vida cristã.","2 Timóteo 3:16–17; 2 Pedro 1:20–21; Salmos 119:105"],
["A Trindade","Há um só Deus: Pai, Filho e Espírito Santo, uma unidade de três Pessoas coeternas. Deus é amor e atua para salvar a humanidade.","Mateus 28:19; 2 Coríntios 13:13; 1 Pedro 1:2"],
["O Pai","Deus, o Pai eterno, é Criador, fonte, mantenedor e soberano de toda a criação. Seu caráter é revelado em Jesus Cristo.","Gênesis 1:1; João 3:16; 1 Coríntios 8:6"],
["O Filho","Jesus Cristo é o Filho eterno de Deus. Por meio dele tudo foi criado; tornou-se humano, viveu sem pecado, morreu, ressuscitou e ministra em favor da humanidade.","João 1:1–3,14; Colossenses 1:15–19; Hebreus 7:25"],
["O Espírito Santo","O Espírito Santo é uma Pessoa divina que inspirou as Escrituras, convence do pecado, transforma a vida e capacita a igreja para testemunhar.","João 14:16–18,26; Atos 1:8; Efésios 4:30"],
["A Criação","Deus é o Criador de todas as coisas e revelou nas Escrituras o relato autêntico de Sua atividade criadora. A criação é fundamento do sábado.","Gênesis 1–2; Êxodo 20:8–11; Salmos 33:6,9"],
["A Natureza da Humanidade","Homens e mulheres foram criados à imagem de Deus, como unidade de corpo, mente e espírito, com dignidade e responsabilidade diante do Criador.","Gênesis 1:26–28; Gênesis 2:7; Salmos 8:4–8"],
["O Grande Conflito","Toda a humanidade está envolvida no conflito entre Cristo e Satanás acerca do caráter de Deus, Sua lei e Seu governo. Cristo garante a vitória final.","Apocalipse 12:7–12; Efésios 6:12; 1 Pedro 5:8"],
["Vida, Morte e Ressurreição de Cristo","A vida perfeita de Jesus, Sua morte substitutiva e Sua ressurreição revelam o amor de Deus e oferecem reconciliação e esperança.","Isaías 53:4–6; Romanos 5:8–10; 1 Coríntios 15:3–4"],
["A Experiência da Salvação","A salvação é um dom da graça de Deus, recebido pela fé em Jesus. O Espírito Santo conduz ao arrependimento, novo nascimento e crescimento cristão.","Efésios 2:8–10; João 3:3–7; Tito 3:4–7"],
["Crescimento em Cristo","Pela vitória de Jesus, o cristão é chamado a viver em liberdade do poder do mal, cultivar comunhão com Deus e refletir Seu caráter.","2 Coríntios 5:17; Colossenses 2:6,14–15; Filipenses 2:12–13"],
["A Igreja","A igreja é a comunidade de pessoas que confessam Jesus como Senhor e Salvador, chamadas para adorar, servir e anunciar o evangelho.","Efésios 1:22–23; Atos 2:41–47; Mateus 28:19–20"],
["O Remanescente e sua Missão","A igreja é chamada a proclamar o evangelho eterno e as mensagens de Apocalipse 14, convidando todos à adoração do Criador e à fidelidade a Cristo.","Apocalipse 12:17; 14:6–12; 18:1–4"],
["Unidade no Corpo de Cristo","Em Cristo, os crentes formam um só corpo. A unidade bíblica respeita a diversidade e se fundamenta na fé e no amor.","João 17:20–23; 1 Coríntios 12:12–14; Efésios 4:1–6"],
["O Batismo","O batismo por imersão simboliza união com Cristo, perdão e compromisso com uma nova vida. É precedido por fé e instrução.","Mateus 28:19–20; Atos 2:38; Romanos 6:1–6"],
["A Ceia do Senhor","A Ceia celebra a memória da morte de Jesus, proclama Sua volta e expressa comunhão. O lava-pés acompanha a celebração como símbolo de humildade e serviço.","1 Coríntios 11:23–26; João 13:1–17"],
["Dons e Ministérios Espirituais","O Espírito concede dons aos membros para o bem comum, o serviço, a edificação da igreja e a missão.","Romanos 12:4–8; 1 Coríntios 12:4–11; Efésios 4:11–13"],
["O Dom de Profecia","A profecia é um dos dons do Espírito. Os adventistas entendem que o ministério de Ellen G. White manifestou esse dom, e que seus escritos conduzem à Bíblia, não a substituem.","Joel 2:28–29; Efésios 4:11–13; Apocalipse 19:10"],
["A Lei de Deus","Os Dez Mandamentos expressam princípios eternos de amor e justiça. A obediência é fruto da fé e não meio de comprar a salvação.","Êxodo 20:1–17; Mateus 22:37–40; Romanos 3:31"],
["O Sábado","O sétimo dia, sábado, é o repouso bíblico instituído na criação e lembrado no quarto mandamento. É tempo de adoração, descanso e comunhão com Deus.","Gênesis 2:1–3; Êxodo 20:8–11; Lucas 4:16; Marcos 2:27–28"],
["Mordomia","Somos administradores dos dons de Deus — tempo, capacidades, recursos e criação — e somos chamados à fidelidade, generosidade e cuidado.","Gênesis 1:26–28; Malaquias 3:10; 1 Pedro 4:10"],
["Conduta Cristã","A vida cristã deve expressar pureza, equilíbrio, respeito e amor. Corpo e mente são dons de Deus e devem ser cuidados.","Romanos 12:1–2; 1 Coríntios 6:19–20; Filipenses 4:8"],
["Casamento e Família","O casamento é apresentado na Bíblia como compromisso de amor e fidelidade. A família é chamada a cultivar respeito, cuidado e serviço mútuo.","Gênesis 2:18–24; Efésios 5:21–33; Deuteronômio 6:5–7"],
["O Ministério de Cristo no Santuário Celestial","A Bíblia apresenta Cristo como Sumo Sacerdote no santuário celestial. Os adventistas compreendem Daniel 8:14 e Hebreus como parte do ministério de Cristo em favor dos crentes.","Hebreus 4:14–16; 8:1–2; 9:23–28; Daniel 8:14"],
["A Segunda Vinda de Cristo","Jesus voltará pessoalmente, visivelmente e em glória. Essa esperança inspira vigilância, consolo e missão; a data não é revelada aos seres humanos.","João 14:1–3; Mateus 24:30,36; 1 Tessalonicenses 4:16–17"],
["Morte e Ressurreição","A morte é um estado de inconsciência comparado ao sono. Na volta de Cristo, os salvos que morreram serão ressuscitados para a vida.","Eclesiastes 9:5–6; João 11:11–14; 1 Tessalonicenses 4:13–18"],
["O Milênio e o Fim do Pecado","Segundo a interpretação adventista, o milênio ocorre após a volta de Cristo. Ao final, o pecado e Satanás serão definitivamente eliminados.","Apocalipse 20:1–10; 1 Coríntios 6:2–3; Naum 1:9"],
["A Nova Terra","Deus fará novos céus e nova Terra. O sofrimento e a morte não existirão, e os salvos viverão para sempre em comunhão com Ele.","Apocalipse 21:1–5; 22:1–5; Isaías 65:17–25"]
];
const studies=[
{title:"Conhecendo Jesus",level:"Iniciante · 4 etapas",intro:"Descubra quem é Jesus, o que ensinou e por que Sua vida, morte e ressurreição são centrais para a fé cristã.",sections:[["Quem é Jesus?","Leia João 1:1–14 e Colossenses 1:15–20. A Bíblia apresenta Jesus como o Filho de Deus, eterno, participante da criação e que Se tornou humano para revelar o Pai.","Quem João identifica como o Verbo?","João 1:1,14 apresenta o Verbo como Deus e afirma que Ele Se fez carne. A passagem identifica Jesus no contexto do evangelho."],["O que Jesus ensinou?","Leia Mateus 5:1–16. Jesus ensinou sobre o caráter do reino de Deus, a misericórdia, a justiça e o amor que alcança outras pessoas.","Segundo Mateus 5:14, como Jesus descreve Seus seguidores?","Como luz do mundo, chamados a viver de modo que Deus seja glorificado."],["Por que Jesus morreu e ressuscitou?","Leia Romanos 5:6–11 e 1 Coríntios 15:3–8. Sua morte revela o amor de Deus e Sua ressurreição é fundamento da esperança cristã.","Qual é a importância da ressurreição?","Paulo ensina em 1 Coríntios 15 que a ressurreição de Cristo é central para a fé e a esperança."],["Como seguir Jesus?","Leia João 15:1–12. Permanecer em Cristo envolve relacionamento, confiança e uma vida que produz fruto de amor.","Qual fruto deve marcar essa relação?","O amor, demonstrado em obediência aos ensinamentos de Jesus e cuidado com o próximo."]]},
{title:"A salvação pela graça",level:"Iniciante · 3 etapas",intro:"Entenda a graça, a fé, o arrependimento e a transformação na vida cristã.",sections:[["A salvação é um presente","Leia Efésios 2:8–10. A salvação é pela graça, mediante a fé; as boas obras são resultado da nova vida, não o preço da salvação.","As obras compram a salvação?","Não. Efésios 2:8–10 ensina que é dom de Deus, e que fomos criados em Cristo para boas obras."],["Arrependimento e nova vida","Leia Atos 3:19 e João 3:3–8. O arrependimento envolve voltar-se para Deus; Jesus descreve a necessidade de nascer do Espírito.","Quem opera a transformação?","O Espírito Santo atua no coração e conduz a uma vida renovada."],["Crescer na fé","Leia João 15:4–5 e Filipenses 2:12–13. A vida cristã cresce em comunhão com Cristo, com Deus atuando no querer e no realizar.","Como permanecer em Cristo?","Cultivando comunhão, confiando em Sua palavra e vivendo os princípios do amor."]]},
{title:"O sábado na Bíblia",level:"Intermediário · 3 etapas",intro:"Estude a origem do sábado, o mandamento e a prática de Jesus.",sections:[["O sábado na criação","Leia Gênesis 2:1–3. O relato bíblico diz que Deus descansou, abençoou e santificou o sétimo dia.","Quem abençoou o sétimo dia?","O próprio Deus, conforme Gênesis 2:3."],["O quarto mandamento","Leia Êxodo 20:8–11. O mandamento chama a lembrar do sábado e relaciona o descanso à criação.","Qual dia é identificado no mandamento?","O sétimo dia, chamado sábado."],["Jesus e o sábado","Leia Lucas 4:16 e Marcos 2:27–28. Jesus participava da adoração no sábado e ensinou que o sábado foi feito por causa da humanidade.","O sábado deve ser um fardo?","Jesus ensinou que ele foi feito para o ser humano; seu propósito inclui bênção e benefício."]]},
{title:"A volta de Jesus",level:"Intermediário · 3 etapas",intro:"Conheça a promessa da volta de Cristo e a esperança da ressurreição.",sections:[["A promessa","Leia João 14:1–3. Jesus prometeu voltar e receber Seus discípulos para estarem com Ele.","Quem prometeu voltar?","Jesus, segundo João 14:3."],["Como será a volta?","Leia Mateus 24:30–31 e Apocalipse 1:7. A Bíblia descreve uma volta gloriosa e visível.","Podemos saber a data?","Não. Mateus 24:36 afirma que ninguém sabe o dia e a hora."],["A esperança da ressurreição","Leia 1 Tessalonicenses 4:13–18. Paulo consola os cristãos com a promessa da ressurreição na vinda de Jesus.","Qual é a mensagem de consolo?","Os que morreram em Cristo ressuscitarão, e os fiéis estarão para sempre com o Senhor."]]},
{title:"Daniel e Apocalipse: primeiros passos",level:"Avançado · 3 etapas",intro:"Aprenda a ler profecias com atenção ao contexto, aos símbolos e ao conjunto das Escrituras.",sections:[["Como estudar profecia","Leia Daniel 2:19–23 e 2 Pedro 1:19–21. Comece pedindo sabedoria, observando o contexto e comparando passagens bíblicas.","A interpretação deve ignorar o contexto?","Não. O contexto histórico, literário e bíblico é essencial."],["A visão de Daniel 2","Leia Daniel 2:31–45. A visão apresenta uma sequência de reinos e afirma que o reino de Deus permanece para sempre.","O que permanece para sempre?","O reino estabelecido pelo Deus do céu, conforme Daniel 2:44."],["A mensagem de Apocalipse 14","Leia Apocalipse 14:6–12. A mensagem chama à adoração do Criador, anuncia o evangelho eterno e destaca perseverança e fidelidade a Jesus.","Qual é o centro da mensagem?","O evangelho eterno e o chamado à adoração e fidelidade a Deus."]]}
];
const daily=[
["Confie no Senhor","“Confia no Senhor de todo o teu coração.”","Provérbios 3:5","A confiança em Deus não significa que todas as respostas chegarão imediatamente. Significa caminhar com fé, buscando Sua orientação mesmo quando o caminho parece incerto.","Separe alguns minutos para orar e entregue a Deus uma preocupação. Depois, escolha uma atitude sábia que esteja ao seu alcance.","Senhor, ajuda-me a confiar em Ti, a buscar Tua sabedoria e a agir com fé e amor hoje. Amém."],
["A luz para o caminho","“Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.”","Salmos 119:105","A Palavra de Deus oferece orientação para decisões e para a formação do caráter. Ler a Bíblia com atenção nos ajuda a conhecer melhor o Senhor.","Leia um pequeno trecho bíblico, observe o que ele revela sobre Deus e pratique um ensinamento ao longo do dia.","Deus, abre meu entendimento para compreender Tua Palavra e dá-me disposição para vivê-la. Amém."],
["Descanso em Cristo","“Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.”","Mateus 11:28","Jesus convida pessoas cansadas a se aproximarem dEle. Sua presença oferece consolo e ensina um caminho de mansidão e confiança.","Faça uma pausa, converse com Deus em oração e trate alguém com a mesma mansidão que deseja receber.","Jesus, ensina-me a encontrar descanso em Ti e a levar paz às pessoas ao meu redor. Amém."],
["Amor em ação","“Amemo-nos uns aos outros, porque o amor procede de Deus.”","1 João 4:7","O amor cristão não é apenas sentimento: aparece em atitudes de respeito, serviço, paciência e cuidado.","Pratique hoje um gesto concreto de bondade sem esperar recompensa.","Pai, que Teu amor transforme minhas palavras e atitudes. Amém."]
];
function renderBeliefs(filter=""){const list=$("#beliefList");list.innerHTML="";beliefs.forEach((b,i)=>{if(!(`${i+1} ${b[0]} ${b[1]}`.toLowerCase().includes(filter.toLowerCase())))return;const el=document.createElement("button");el.className="list-card";el.innerHTML=`<span><b>${b[0]}</b><small>${b[1].slice(0,100)}…</small></span><span class="num">${String(i+1).padStart(2,"0")} →</span>`;el.onclick=()=>{const d=$("#beliefDetail");d.classList.remove("hidden");d.innerHTML=`<button onclick="this.parentElement.classList.add('hidden')">← Voltar à lista</button><h2>${i+1}. ${b[0]}</h2><p>${b[1]}</p><h3>Referências bíblicas</h3><p>${b[2]}</p><p><b>Para estudar:</b> leia cada passagem em sua Bíblia e observe o contexto. Esta é uma síntese introdutória da compreensão adventista.</p>`;d.scrollIntoView({behavior:"smooth"})};list.append(el)})}
renderBeliefs();$("#beliefSearch").addEventListener("input",e=>renderBeliefs(e.target.value));
function renderStudies(){const list=$("#studyList");studies.forEach((s,i)=>{const el=document.createElement("button");el.className="list-card";el.innerHTML=`<span><b>${s.title}</b><small>${s.level} · ${s.intro}</small></span><span class="num">→</span>`;el.onclick=()=>{const d=$("#studyDetail");d.classList.remove("hidden");d.innerHTML=`<button onclick="this.parentElement.classList.add('hidden')">← Voltar aos estudos</button><h2>${s.title}</h2><p>${s.intro}</p>${s.sections.map((x,j)=>`<h3>${j+1}. ${x[0]}</h3><p>${x[1]}</p><p><b>Pergunta:</b> ${x[2]}</p><p><b>Resposta:</b> ${x[3]}</p>`).join("")}<h3>Conclusão</h3><p>Reserve um momento para conversar com Deus sobre o que aprendeu. Releia os textos bíblicos e anote dúvidas para pesquisar com cuidado.</p><button id="completeStudy">Marcar estudo como concluído ✓</button><p id="studyStatus"></p>`;$("#completeStudy").onclick=()=>{let done=JSON.parse(localStorage.getItem("studiesDone")||"[]");if(!done.includes(i))done.push(i);localStorage.setItem("studiesDone",JSON.stringify(done));$("#studyStatus").textContent="Estudo marcado como concluído neste aparelho."};d.scrollIntoView({behavior:"smooth"})};list.append(el)})}
renderStudies();
let dayIndex=new Date().getDate()%daily.length;function showDaily(){const d=daily[dayIndex];$("#dailyTitle").textContent=d[0];$("#dailyVerse").textContent=d[1];$("#dailyRef").textContent=d[2];$("#dailyReflection").textContent=d[3];$("#dailyAction").textContent=d[4];$("#dailyPrayer").textContent=d[5]}showDaily();$("#newDaily").onclick=()=>{dayIndex=(dayIndex+1)%daily.length;showDaily()};
const answers = [
{
keys: ["sábado", "sabado", "sétimo dia", "setimo dia", "dia de descanso"],
text: "O sábado é apresentado na Bíblia como o sétimo dia da semana. Sua origem está na criação, quando Deus descansou, abençoou e santificou esse dia (Gênesis 2:1–3). Posteriormente, o sábado foi incluído nos Dez Mandamentos (Êxodo 20:8–11). Jesus demonstrou que o sábado foi estabelecido para o benefício da humanidade (Marcos 2:27–28) e participou das atividades religiosas nesse dia (Lucas 4:16). Na compreensão da Igreja Adventista do Sétimo Dia, o sábado continua sendo um dia especial de descanso, adoração, comunhão com Deus, convivência familiar e serviço ao próximo. Também é um memorial da criação e um sinal de relacionamento com Deus (Ezequiel 20:12). Para aprofundar o estudo, leia Gênesis 2:1–3, Êxodo 20:8–11, Isaías 58:13–14 e Hebreus 4:9–11. É importante considerar o contexto de cada passagem e reconhecer que diferentes tradições cristãs interpretam a observância do sábado de maneiras distintas."
},
{
keys: ["volta de jesus", "segunda vinda", "jesus vai voltar", "quando jesus voltará", "retorno de cristo"],
text: "A Bíblia ensina que Jesus voltará pessoalmente e de maneira visível. Leia João 14:1–3, Mateus 24:30–36 e 1 Tessalonicenses 4:16–17. A data da volta de Jesus não foi revelada. Na esperança adventista, esse acontecimento representa a promessa de restauração e vida eterna."
},
{
keys: ["salvação", "salvacao", "ser salvo", "graça", "graca", "como ser salvo"],
text: "A salvação é um presente da graça de Deus, oferecido à humanidade por meio de Jesus Cristo. Efésios 2:8–10 ensina que somos salvos pela graça, mediante a fé, e não por nossas próprias obras. Isso significa que ninguém pode conquistar a salvação como recompensa por seus méritos. João 3:16 apresenta o amor de Deus ao enviar Seu Filho para que todo aquele que Nele crê tenha a vida eterna. Romanos 5:1–2 explica que somos justificados pela fé e temos paz com Deus por meio de Jesus Cristo. Tiago 2:17–18 ensina que a fé verdadeira se manifesta em atitudes e obras. Na compreensão adventista, a obediência aos mandamentos e as boas obras não compram a salvação; são frutos de uma vida transformada pelo amor de Cristo. Para aprofundar, leia Efésios 2:8–10, João 3:16, Romanos 5:1–2, Tiago 2:14–18 e Gálatas 2:16."
},
{
keys: ["estado dos mortos", "o que acontece depois da morte", "alma", "morte", "mortos"],
text: "Na compreensão adventista, a morte é comparada ao sono e os mortos aguardam a ressurreição. Entre as passagens estudadas estão Eclesiastes 9:5–6, João 11:11–14 e 1 Tessalonicenses 4:13–18. Outras tradições cristãs interpretam esses textos de maneiras diferentes."
},
{
keys: ["ellen white", "ellen g white", "quem foi ellen", "espírito de profecia"],
text: "Ellen G. White foi uma das pioneiras do movimento adventista e uma escritora cristã. A Igreja Adventista entende que seu ministério manifestou o dom de profecia. Entretanto, a Bíblia permanece como norma final de fé e prática. Leia 1 Tessalonicenses 5:19–21 e Apocalipse 19:10."
},
{
keys: ["dez mandamentos", "mandamentos", "lei de deus"],
text: "Os Dez Mandamentos estão registrados em Êxodo 20:1–17 e Deuteronômio 5:6–21. Jesus resumiu os princípios da lei no amor a Deus e ao próximo, conforme Mateus 22:37–40."
},
{
keys: ["santuário", "santuario", "santuário celestial", "sumo sacerdote"],
text: "Hebreus 4:14–16 e 8:1–2 apresentam Jesus como Sumo Sacerdote no santuário celestial. Na compreensão adventista, o santuário terrestre apontava para o ministério de Cristo em favor da humanidade. Daniel 8:14 também é estudado nesse contexto."
},
{
keys: ["oração", "orar", "como orar", "falar com deus"],
text: "A oração é uma conversa sincera com Deus. Jesus ensinou Seus discípulos a orar em Mateus 6:5–13. Filipenses 4:6–7 também apresenta a oração como uma maneira de entregar preocupações a Deus. Você pode começar agradecendo, apresentando seus pedidos e buscando orientação."
},
{
keys: ["trindade", "pai filho espírito santo"],
text: "A Igreja Adventista crê em um só Deus: Pai, Filho e Espírito Santo, três Pessoas coeternas. Estude Mateus 28:19, 2 Coríntios 13:13 e 1 Pedro 1:2."
},
{
keys: ["apocalipse", "daniel", "profecias bíblicas"],
text: "Daniel e Apocalipse são livros proféticos que devem ser estudados considerando seu contexto histórico, literário e bíblico. Daniel 2:31–45 apresenta uma visão sobre reinos e o reino eterno de Deus. Apocalipse 14:6–12 apresenta a mensagem do evangelho eterno. Não devemos estabelecer datas para a volta de Jesus."
},
{
keys: ["quem é jesus", "jesus cristo", "filho de deus"],
text: "Jesus Cristo é o centro da fé cristã. João 1:1–14 apresenta o Verbo que Se fez carne. Colossenses 1:15–20 fala de Sua relação com a criação e Sua supremacia. Para os adventistas, Jesus é o Filho eterno de Deus, Salvador e Senhor."
},
{
keys: ["batismo", "como ser batizado"],
text: "O batismo representa a união com Cristo, o arrependimento e o início de uma nova vida. A Igreja Adventista pratica o batismo por imersão, seguindo o simbolismo apresentado em Romanos 6:1–6. Leia também Mateus 28:19–20 e Atos 2:38."
},
{
keys: ["dízimo", "dizimo", "ofertas", "contribuição"],
text: "A Bíblia apresenta o dízimo e as ofertas como expressões de fidelidade e gratidão a Deus. Leia Levítico 27:30, Malaquias 3:10 e 2 Coríntios 9:7. A contribuição deve ser feita com consciência, generosidade e disposição voluntária."
},
{
keys: ["alimentação", "saúde", "vida saudável", "cuidado com o corpo"],
text: "A Igreja Adventista incentiva o cuidado integral com a saúde física, mental e espiritual. 1 Coríntios 6:19–20 e Romanos 12:1–2 são textos importantes para esse estudo. O cuidado com o corpo deve ser equilibrado e respeitoso."
}
];

function normalizeText(value) {
return value
.toLowerCase()
.normalize("NFD")
.replace(/[\u0300-\u036f]/g, "")
.replace(/[^\p{L}\p{N}\s]/gu, " ")
.replace(/\s+/g, " ")
.trim();
}

function reply(q) {
const clean = normalizeText(q);

const aliases = [
{
keys: ["por que os adventistas guardam", "importância do sábado", "sabado ainda e valido", "dia de descanso segundo a biblia"],
topic: "sábado"
},
{
keys: ["jesus vai voltar quando", "como será a volta de jesus", "segunda vinda de cristo"],
topic: "volta de jesus"
},
{
keys: ["como alcançar a salvação", "como posso ser salvo", "o que preciso fazer para ser salvo"],
topic: "salvação"
},
{
keys: ["quem criou deus", "quem é o criador", "origem de deus"],
topic: "trindade"
}
];

const matchedAlias = aliases.find(alias =>
  alias.keys.some(key => clean.includes(normalizeText(key)))
);

const searchText = matchedAlias ? normalizeText(matchedAlias.topic) : clean;

const found = answers.find(answer =>
  answer.keys.some(key => {
    const normalizedKey = normalizeText(key);
    return searchText.includes(normalizedKey);
  })
);

if (found) {
return found.text +
"\n\n📖 Sugestão: leia as passagens bíblicas indicadas em seu contexto e compare outros textos relacionados.";
}

return "Obrigado pela sua pergunta! Ainda não tenho uma resposta cadastrada especificamente para esse assunto.\n\nO ADVENTISTA IA está em desenvolvimento. Para estudar com segurança, procure o tema na Bíblia, leia o capítulo completo e compare passagens relacionadas.\n\nVocê também pode reformular sua pergunta ou perguntar sobre Jesus, sábado, salvação, oração, batismo, Dez Mandamentos, Daniel ou Apocalipse.\n\nA perspectiva deste aplicativo é adventista, e procuramos apresentar as referências bíblicas com responsabilidade.";
}
function addMessage(text,kind){const el=document.createElement("div");el.className="bubble "+kind;el.textContent=text;$("#chatMessages").append(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const q=$("#chatInput").value.trim();if(!q)return;addMessage(q,"user");$("#chatInput").value="";setTimeout(()=>addMessage(reply(q),"assistant"),180)});
$$("[data-question]").forEach(b=>b.onclick=()=>{$("#chatInput").value=b.dataset.question;$("#chatForm").requestSubmit()});
$("#clearChat").onclick=()=>{$("#chatMessages").innerHTML='<div class="bubble assistant">Conversa limpa. Qual é sua dúvida bíblica?</div>'};
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false});$("#installBtn").onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true}};

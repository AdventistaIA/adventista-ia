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
keys: ["sabado", "sábado", "dia de descanso", "setimo dia", "sétimo dia", "guardar o sabado", "guardar o sábado"],
text: `Na compreensão adventista, o sábado é o sétimo dia da semana, separado por Deus desde a criação e incluído nos Dez Mandamentos.

Gênesis 2:1–3 apresenta Deus abençoando e santificando o sétimo dia. Em Êxodo 20:8–11, o quarto mandamento orienta a humanidade a lembrar do sábado e santificá-lo.

Jesus também frequentava a sinagoga aos sábados (Lucas 4:16) e ensinou que o sábado foi estabelecido por causa da humanidade (Marcos 2:27–28).

Os adventistas observam o sábado do pôr do sol de sexta-feira ao pôr do sol de sábado, dedicando esse período à adoração, ao descanso, à comunhão familiar e ao serviço ao próximo.

O sábado é compreendido como um presente de Deus, não como um meio de comprar a salvação.

Para estudar mais: Gênesis 2:1–3; Êxodo 20:8–11; Isaías 58:13–14; Marcos 2:27–28 e Lucas 4:16.`
},
{
keys: ["salvacao", "salvação", "ser salvo", "como posso ser salvo", "vida eterna", "graca de deus", "graça de deus"],
text: `Na fé cristã e na compreensão adventista, a salvação é um presente da graça de Deus, recebido pela fé em Jesus Cristo.

Efésios 2:8–10 ensina que somos salvos pela graça, mediante a fé, e que as boas obras são fruto dessa nova vida, não o pagamento pela salvação.

Romanos 5:8 demonstra o amor de Deus ao enviar Cristo para morrer por nós. João 3:16 apresenta a promessa de vida eterna para aqueles que creem em Jesus.

O arrependimento e a transformação fazem parte da resposta à atuação do Espírito Santo (João 3:3–8; Tito 3:4–7).

Tiago 2:14–18 também ensina que a fé verdadeira se manifesta em atitudes. Portanto, a obediência não compra a salvação: ela é uma consequência de uma vida transformada por Cristo.

Para estudar mais: João 3:16; Romanos 5:1–8; Efésios 2:8–10; Tiago 2:14–18 e Tito 3:4–7.`
},
{
keys: ["volta de jesus", "segunda vinda", "segunda vinda de cristo", "jesus vai voltar", "retorno de jesus", "quando jesus voltara"],
text: `A segunda vinda de Jesus Cristo é uma das principais esperanças da fé cristã e uma crença fundamental da Igreja Adventista do Sétimo Dia.

Em João 14:1–3, Jesus promete voltar para buscar Seus seguidores e levá-los para estar com Ele. Mateus 24:30–36 apresenta Sua vinda como um acontecimento visível e glorioso, deixando claro que ninguém conhece o dia ou a hora.

Atos 1:9–11 confirma a promessa de que Jesus voltará da mesma maneira como foi visto subir ao céu.

Em 1 Tessalonicenses 4:13–18, Paulo descreve a ressurreição dos que morreram em Cristo e o encontro dos salvos com o Senhor.

Na compreensão adventista, a volta de Jesus será pessoal, literal, visível e gloriosa. Essa promessa oferece esperança diante do sofrimento e aponta para a restauração de todas as coisas.

A Bíblia não autoriza marcar datas para esse acontecimento.

Para aprofundar: João 14:1–3; Mateus 24:30–36; Atos 1:9–11; 1 Tessalonicenses 4:13–18 e 1 Coríntios 15:51–54.`
},
{
keys: ["estado dos mortos", "o que acontece depois da morte", "os mortos", "alma depois da morte", "sono da morte", "ressurreicao dos mortos", "ressurreição dos mortos"],
text: `Na compreensão adventista, a morte é comparada pela Bíblia a um sono, um estado de inconsciência até a ressurreição.

Eclesiastes 9:5–6,10 descreve que os mortos não participam das atividades realizadas debaixo do sol. Em João 11:11–14, Jesus compara a morte de Lázaro ao sono antes de explicar claramente que ele havia morrido.

A esperança cristã não está em uma vida consciente independente de Deus, mas na promessa da ressurreição por meio de Jesus Cristo.

Em 1 Tessalonicenses 4:13–18, Paulo ensina que os que morreram em Cristo ressuscitarão quando Jesus voltar. Em 1 Coríntios 15:51–54, apresenta a transformação dos fiéis na ressurreição.

Outras tradições cristãs interpretam alguns desses textos de maneira diferente. O importante é estudar cada passagem em seu contexto.

Para estudar mais: Eclesiastes 9:5–10; João 11:11–14; 1 Coríntios 15:51–54 e 1 Tessalonicenses 4:13–18.`
},
{
keys: ["ellen white", "ellen g white", "espirito de profecia", "espírito de profecia", "profetisa adventista", "quem foi ellen"],
text: `Ellen G. White (1827–1915) foi uma escritora e pioneira do movimento adventista, cuja atuação teve grande influência na formação e no desenvolvimento da Igreja Adventista do Sétimo Dia.

Os adventistas reconhecem seu ministério como uma manifestação do dom de profecia mencionado na Bíblia. Seus escritos abordam temas como Jesus Cristo, educação, saúde, família e vida cristã.

Entretanto, a Bíblia permanece como a autoridade final para a fé e a prática cristã. Os próprios textos bíblicos orientam os cristãos a examinar as mensagens e reter o que é bom (1 Tessalonicenses 5:19–21).

Apocalipse 19:10 relaciona o testemunho de Jesus ao espírito de profecia. Esse texto faz parte da compreensão adventista sobre o assunto, mas deve ser estudado em seu contexto.

É importante conhecer a história, os escritos e as contribuições de Ellen White com responsabilidade, sem colocar qualquer autor acima das Escrituras.

Para estudar mais: Joel 2:28–29; 1 Tessalonicenses 5:19–21 e Apocalipse 19:10.`
},
{
keys: ["dez mandamentos", "mandamentos", "lei de deus", "lei divina", "mandamento de deus", "exodo 20", "êxodo 20"],
text: `Os Dez Mandamentos são princípios apresentados por Deus em Êxodo 20:1–17 e Deuteronômio 5:6–21.

Eles orientam o relacionamento da humanidade com Deus e com o próximo. Os primeiros mandamentos tratam da relação com Deus, enquanto os demais abordam aspectos da convivência humana.

Jesus resumiu os princípios da lei em dois grandes mandamentos: amar a Deus de todo o coração e amar o próximo como a si mesmo (Mateus 22:37–40).

Na compreensão adventista, a lei de Deus continua sendo uma referência moral para a vida cristã. Entretanto, ninguém é salvo por cumprir mandamentos. A salvação é recebida pela graça, mediante a fé em Cristo.

A obediência é uma resposta de amor a Deus, e não uma tentativa de conquistar Sua aceitação.

Para estudar mais: Êxodo 20:1–17; Deuteronômio 5:6–21; Mateus 5:17–19 e Mateus 22:37–40.`
},
{
keys: ["santuario celestial", "santuário celestial", "santuario", "santuário", "juizo investigativo", "juízo investigativo", "servico sacerdotal de jesus"],
text: `O tema do santuário ocupa um lugar importante na teologia adventista. No Antigo Testamento, Deus orientou Israel a construir um santuário para representar Sua presença no meio do povo (Êxodo 25:8).

O serviço realizado no santuário terrestre ensinava sobre o pecado, o perdão, a reconciliação e o plano da salvação.

O livro de Hebreus apresenta Jesus como nosso grande Sumo Sacerdote, que realiza um ministério em favor da humanidade no santuário celestial (Hebreus 4:14–16; 8:1–2 e 9:11–14).

A Igreja Adventista relaciona Daniel 8:14 e outras passagens proféticas à compreensão de um ministério especial de Cristo no santuário celestial.

Esse tema deve ser estudado com atenção ao contexto histórico e bíblico, reconhecendo que outras tradições cristãs podem interpretar essas passagens de maneira diferente.

O centro da mensagem é Jesus Cristo, Sua obra de salvação e Sua intercessão em favor da humanidade.

Para estudar mais: Êxodo 25:8; Levítico 16; Daniel 8:14; Hebreus 4:14–16; 8:1–2 e 9:11–14.`
},
{
keys: ["oracao", "oração", "como orar", "falar com deus", "conversar com deus", "pai nosso", "orar"],
text: `A oração é uma forma de relacionamento e comunhão com Deus. Por meio dela, podemos expressar gratidão, apresentar preocupações, pedir orientação e buscar fortalecimento espiritual.

Em Mateus 6:5–13, Jesus ensina que a oração deve ser sincera e apresenta o Pai Nosso como um modelo.

Lucas 11:1–13 também apresenta ensinamentos de Jesus sobre a oração e a confiança em Deus.

Filipenses 4:6–7 orienta os cristãos a apresentar seus pedidos a Deus com oração e gratidão, confiando em Sua paz.

Orar não significa utilizar palavras mágicas ou garantir que todos os pedidos serão atendidos exatamente como desejamos. Significa cultivar confiança, humildade e relacionamento com Deus.

Você pode começar falando com Deus de maneira simples e sincera, agradecendo, reconhecendo suas necessidades e pedindo sabedoria.

Para estudar mais: Mateus 6:5–13; Lucas 11:1–13; Filipenses 4:6–7 e 1 João 5:14.`
},
{
keys: ["trindade", "pai filho espirito santo", "pai filho espírito santo", "quem e deus", "quem é deus", "deus e jesus", "deus é jesus"],
text: `A doutrina da Trindade ensina que existe um único Deus que Se revela em três pessoas eternas: Pai, Filho e Espírito Santo.

Na compreensão adventista, o Pai, o Filho e o Espírito Santo são plenamente divinos, distintos entre si e unidos em natureza, propósito e amor.

Mateus 28:19 apresenta o batismo em nome do Pai, do Filho e do Espírito Santo.

João 1:1–3 e 1:14 apresenta a divindade de Jesus e Sua encarnação. Atos 5:3–4 relaciona o Espírito Santo à própria pessoa de Deus.

A Trindade não significa três deuses independentes, mas um único Deus em três pessoas.

É um ensinamento central da fé adventista e de muitas outras tradições cristãs.

Para estudar mais: Mateus 28:19; João 1:1–14; João 14:16–17 e 2 Coríntios 13:13.`
},
{
keys: ["daniel 2", "sonho de nabucodonosor", "estatua de daniel", "estátua de daniel", "estatua de ouro", "estátua de ouro"],
text: `Daniel 2 apresenta um sonho dado por Deus ao rei Nabucodonosor, da Babilônia. No sonho, o rei vê uma grande estátua composta por diferentes materiais. Daniel, com a orientação de Deus, revela o sonho e explica seu significado.

A estátua representa uma sequência de reinos:

1. Cabeça de ouro: representa o Império Babilônico (Daniel 2:37–38).
2. Peito e braços de prata: representam um reino que sucederia Babilônia.
3. Ventre e quadris de bronze: representam outro reino posterior.
4. Pernas de ferro: representam um reino forte, simbolizado pelo ferro.
5. Pés de ferro e barro: representam uma fase de reinos divididos, sem a mesma unidade e força do reino anterior.

Na interpretação historicista tradicional adventista, esses reinos são identificados como Babilônia, Medo-Pérsia, Grécia e Roma, seguidos pela divisão do Império Romano.

Depois, uma pedra cortada sem auxílio de mãos humanas atinge a estátua e se transforma em uma grande montanha que enche toda a Terra (Daniel 2:34–35).

A pedra representa o reino eterno de Deus, que jamais será destruído (Daniel 2:44–45).

A mensagem central é que os reinos humanos são passageiros, mas o reino de Deus permanecerá para sempre.

Para estudar mais: Daniel 2:1–45, especialmente os versículos 31–45.`
},
{
keys: ["daniel 7", "quatro animais", "quatro bestas", "pequeno chifre de daniel", "chifre pequeno"],
text: `Daniel 7 apresenta uma visão profética de quatro grandes animais que saem do mar. A própria visão relaciona esses animais a quatro reis ou reinos (Daniel 7:17).

Na interpretação historicista tradicional adventista, os quatro animais representam Babilônia, Medo-Pérsia, Grécia e Roma.

O quarto animal é descrito de maneira diferente dos anteriores e possui dez chifres. A visão também apresenta um pequeno chifre, que recebe destaque na interpretação profética adventista.

Daniel também contempla o julgamento celestial e a figura do Filho do Homem recebendo domínio, glória e um reino eterno (Daniel 7:9–14).

A mensagem central é que Deus continua soberano sobre a história e que o domínio final pertence ao Seu reino.

Para estudar mais: Daniel 7:1–28.`
},
{

{
keys: [
  "daniel 8",
  "carneiro e bode",
  "chifre pequeno daniel 8",
  "visao de daniel 8",
  "2300 tardes e manhas"],
text: `Daniel 8 apresenta uma visão profética recebida por Daniel durante o período do Império Babilônico.

Na visão aparecem:

1. Um carneiro com dois chifres, que representa os reis da Média e da Pérsia (Daniel 8:20).
2. Um bode com um grande chifre, que representa o reino da Grécia, e seu primeiro grande rei (Daniel 8:21).
3. O grande chifre é quebrado e surgem quatro chifres, representando a divisão daquele reino (Daniel 8:22).
4. A visão também apresenta um poder simbolizado por um pequeno chifre, que atua contra o povo de Deus e o santuário.

Daniel 8:14 apresenta a declaração de que o santuário seria restaurado ou purificado ao fim de 2.300 tardes e manhãs.

Na interpretação adventista, essa profecia está relacionada ao ministério de Cristo no santuário celestial, tema que também aparece em Hebreus 8 e 9.

A mensagem central é que Deus conduz a história e que Seu plano de restauração e justiça será cumprido.

Para estudar mais: Daniel 8:1–27 e Hebreus 8–9.`
},
{
keys: ["daniel apocalipse", "apocalipse", "profecias biblicas", "profecias bíblicas", "bestas do apocalipse", "sete selos", "trombetas do apocalipse", "fim dos tempos"],
text: `Daniel e Apocalipse são livros proféticos fundamentais para o estudo das profecias bíblicas.

Daniel apresenta sonhos e visões relacionados à história dos reinos, ao conflito entre o bem e o mal e à soberania de Deus.

Apocalipse apresenta Jesus Cristo como o centro da profecia e revela a vitória final de Deus sobre o mal.

Na compreensão adventista, as profecias devem ser estudadas comparando Escritura com Escritura, considerando o contexto histórico, os símbolos e a mensagem central de cada passagem.

É importante evitar especulações, previsões de datas e interpretações sensacionalistas. A Bíblia apresenta a profecia para fortalecer a fé, orientar a vida cristã e revelar a esperança em Cristo.

Para estudar mais: Daniel 2; Daniel 7; Daniel 8; Apocalipse 1:1–3; Apocalipse 14:6–12 e Apocalipse 21–22.`
},
{
keys: ["jesus cristo", "quem e jesus", "quem é jesus", "filho de deus", "divindade de cristo", "vida de jesus", "morte de jesus", "ressurreicao de jesus", "ressurreição de jesus"],
text: `Jesus Cristo é o centro da fé cristã e da mensagem bíblica. Na compreensão adventista, Ele é o Filho de Deus, plenamente divino, que Se tornou humano para revelar o caráter de Deus e oferecer salvação à humanidade.

João 1:1–14 apresenta a Palavra como divina e ensina que ela Se fez carne. Colossenses 1:15–20 destaca a posição de Cristo na criação e na reconciliação.

Durante Seu ministério, Jesus ensinou sobre o amor, o perdão, a justiça, a fé e o Reino de Deus.

Sua morte na cruz representa o sacrifício em favor da humanidade, e Sua ressurreição é a base da esperança cristã (1 Coríntios 15:3–8).

Jesus também é apresentado como nosso intercessor e Sumo Sacerdote (Hebreus 4:14–16).

Conhecer Jesus significa estudar Seus ensinamentos, compreender Seu caráter e buscar viver segundo Seus princípios.

Para estudar mais: João 1:1–14; Colossenses 1:15–20; Filipenses 2:5–11 e 1 Coríntios 15:3–8.`
},
{
keys: ["batismo", "ser batizado", "batizar", "batismo por imersao", "batismo por imersão", "batismo adventista"],
text: `O batismo é uma expressão pública de fé em Jesus Cristo e de compromisso com uma nova vida com Deus.

Em Mateus 28:19–20, Jesus orienta Seus discípulos a fazer discípulos e batizá-los em nome do Pai, do Filho e do Espírito Santo.

Atos 2:38 relaciona o arrependimento ao batismo, enquanto Romanos 6:1–6 apresenta o batismo como símbolo da morte para a antiga vida e do início de uma nova caminhada com Cristo.

A Igreja Adventista pratica o batismo por imersão, entendendo que esse método representa de maneira especial a morte, o sepultamento e a ressurreição de Jesus.

O batismo deve ser uma decisão consciente, acompanhada de orientação bíblica e fé pessoal. Não deve ser realizado por pressão ou obrigação.

Para estudar mais: Mateus 28:19–20; Atos 2:38; Romanos 6:1–6 e Colossenses 2:12.`
},
{
keys: ["dizimo", "dízimo", "ofertas", "oferta", "devolver o dizimo", "devolver o dízimo", "contribuicao financeira", "contribuição financeira"],
text: `Na compreensão adventista, o dízimo e as ofertas são formas de reconhecer que tudo pertence a Deus e de contribuir voluntariamente com a missão da igreja.

Levítico 27:30 apresenta o dízimo como separado para Deus. Malaquias 3:10 contém uma orientação sobre a fidelidade nos dízimos, dentro do contexto da aliança com Israel.

No Novo Testamento, 2 Coríntios 9:6–8 ensina que a contribuição deve acontecer com generosidade e disposição, não por tristeza ou obrigação.

O dízimo é tradicionalmente compreendido pelos adventistas como a décima parte da renda, enquanto as ofertas são contribuições voluntárias.

Essas práticas não compram bênçãos, não garantem prosperidade financeira e não substituem uma vida de amor e justiça. A contribuição deve ser responsável e nunca motivada por manipulação ou pressão.

Para estudar mais: Gênesis 14:18–20; Levítico 27:30; Malaquias 3:10 e 2 Coríntios 9:6–8.`
},
{
keys: ["saude", "saúde", "estilo de vida adventista", "alimentacao", "alimentação", "cuidado com o corpo", "corpo como templo", "principios de saude", "princípios de saúde"],
text: `A Igreja Adventista valoriza o cuidado integral da saúde, considerando que o corpo, a mente e a vida espiritual estão relacionados.

Em 1 Coríntios 6:19–20, Paulo ensina que o corpo deve ser tratado com respeito, pois é templo do Espírito Santo.

Romanos 12:1–2 apresenta o convite para oferecer a vida a Deus e buscar uma transformação da mente.

Entre os princípios de saúde valorizados pelos adventistas estão alimentação equilibrada, atividade física adequada, descanso, contato com a natureza, equilíbrio emocional e evitar substâncias prejudiciais.

Muitos adventistas também escolhem uma alimentação vegetariana, embora as práticas alimentares possam variar entre os membros.

Esses princípios não significam que uma pessoa nunca ficará doente ou que a doença seja resultado de falta de fé. Cuidados espirituais podem caminhar junto com acompanhamento médico e científico.

Para estudar mais: Gênesis 1:29; 1 Coríntios 6:19–20; Romanos 12:1–2 e 3 João 1:2.`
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

  const extra = "\n\n📖 Sugestão: leia as passagens bíblicas indicadas em seu contexto e compare outros textos relacionados.";

  // Daniel 2
  if (
    clean.includes("daniel 2") ||
    clean.includes("sonho de nabucodonosor") ||
    clean.includes("estatua de daniel")
  ) {
    const a = answers.find(item =>
      item.keys.some(key => normalizeText(key) === "daniel 2")
    );
    if (a) return a.text + extra;
  }

  // Daniel 7
  if (
    clean.includes("daniel 7") ||
    clean.includes("quatro animais") ||
    clean.includes("quatro bestas")
  ) {
    const a = answers.find(item =>
      item.keys.some(key => normalizeText(key) === "daniel 7")
    );
    if (a) return a.text + extra;
  }
    // Daniel 8
  if (
    clean.includes("daniel 8") ||
    clean.includes("carneiro e bode") ||
    clean.includes("2300 tardes e manhas")
  ) {
    const a = answers.find(item =>
      item.keys.some(key => normalizeText(key) === "daniel 8")
    );
    if (a) return a.text + extra;
  }

  // Demais assuntos: prioriza palavras-chave mais específicas
  const ranked = answers.map(item => {
    const score = item.keys.reduce((best, key) => {
      const normalized = normalizeText(key);
      return clean.includes(normalized)
        ? Math.max(best, normalized.length)
        : best;
    }, 0);

    return { item, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length) return ranked[0].item.text + extra;

  return "Obrigado pela sua pergunta! Ainda não tenho uma resposta cadastrada especificamente para esse assunto.\n\nO ADVENTISTA IA está em desenvolvimento. Tente reformular sua pergunta ou consultar diretamente as passagens bíblicas relacionadas.";
}
function addMessage(text,kind){const el=document.createElement("div");el.className="bubble "+kind;el.textContent=text;$("#chatMessages").append(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const q=$("#chatInput").value.trim();if(!q)return;addMessage(q,"user");$("#chatInput").value="";setTimeout(()=>addMessage(reply(q),"assistant"),180)});
$$("[data-question]").forEach(b=>b.onclick=()=>{$("#chatInput").value=b.dataset.question;$("#chatForm").requestSubmit()});
$("#clearChat").onclick=()=>{$("#chatMessages").innerHTML='<div class="bubble assistant">Conversa limpa. Qual é sua dúvida bíblica?</div>'};
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false});$("#installBtn").onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true}};

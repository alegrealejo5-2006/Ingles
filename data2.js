/* Curso: niveles B1 y B2 */
window.LEVELS = window.LEVELS || [];
LEVELS.push({
id:"B1", name:"Intermedio", desc:"Experiencias, consejos, condicionales, pasiva y conversaciones fluidas.", color:"#e8590c",
units:[
{t:"Experiencias", g:"Presente perfecto vs. pasado simple",
e:`<p><b>have / has + participio</b>: experiencias de vida <b>sin decir cuándo</b>: <i>I have been to Paris.</i> Con <b>ever</b> (alguna vez) y <b>never</b> (nunca).</p>
<p><b>Pasado simple</b> cuando decís <b>cuándo</b>: <i>I went to Paris in 2019.</i></p>
<table><tr><th>Verbo</th><th>Participio</th></tr><tr><td>be</td><td>been</td></tr><tr><td>do</td><td>done</td></tr><tr><td>see</td><td>seen</td></tr><tr><td>eat</td><td>eaten</td></tr><tr><td>write</td><td>written</td></tr><tr><td>go</td><td>gone / been</td></tr><tr><td>fly</td><td>flown</td></tr><tr><td>meet</td><td>met</td></tr></table>
<p><b>been</b> = fue y volvió (<i>She has been to Rome</i>). <b>gone</b> = fue y sigue allá (<i>She has gone to Rome</i>).</p>`,
x:["Have you ever ___ sushi?|eaten|ate|eat","I ___ to Japan in 2018.|went|have been|have gone","She has never ___ in a plane.|flown|flew|fly","___ you ever met a famous person?|Have|Did|Has","We ___ that film last week.|saw|have seen|seen","He ___ never been to Europe.|has|have|is"],
v:"ever=alguna vez|never=nunca|experience=experiencia|been=estado, ido (participio de be)|seen=visto|done=hecho|met=conocido (meet)|flown=volado (fly)|eaten=comido|written=escrito|forgotten=olvidado|broken=roto|spoken=hablado|achieve=lograr|once=una vez|in my life=en mi vida",
s:"Have you ever been to Brazil?=¿Alguna vez estuviste en Brasil?|I have never seen snow.=Nunca vi nieve.|She has met the president.=Ella conoció al presidente.|I visited Rome in 2020.=Visité Roma en 2020.|We have tried Indian food.=Probamos la comida india.",
r:{t:"Sophie has had an interesting life. She has lived in four countries and she has learned three languages. She has climbed Mount Kilimanjaro and she has swum with dolphins. But she has never seen the Northern Lights. Last year she went to Norway to see them, but the weather was terrible.",q:["How many countries has Sophie lived in?|four|three|five","What hasn't she seen?|the Northern Lights|dolphins|Kilimanjaro","Why didn't she see them in Norway?|The weather was terrible.|She was ill.|She arrived late."]},
p:"Contracciones: <i>I've, you've, she's</i>. Ojo: en <i>She's been</i>, 's = <b>has</b>, no is."},

{t:"Novedades", g:"Presente perfecto: for, since, already, yet, just",
e:`<p><b>for</b> + período: <i>for three years</i>. <b>since</b> + punto de inicio: <i>since 2020, since Monday</i>. Pregunta: <i>How long have you lived here?</i></p>
<table><tr><th>Palabra</th><th>Uso</th><th>Ejemplo</th></tr><tr><td>just</td><td>recién</td><td>I've just arrived.</td></tr><tr><td>already</td><td>ya (afirmativa)</td><td>I've already eaten.</td></tr><tr><td>yet</td><td>ya (pregunta) / todavía (negativa), al final</td><td>Have you finished yet? I haven't finished yet.</td></tr></table>
<p>Error típico: <i>I live here since 2015</i> ✗ → <b>I have lived here since 2015</b> ✓.</p>`,
x:["I have lived here ___ 2015.|since|for|from","She has worked there ___ ten years.|for|since|during","Have you finished ___?|yet|already|just","I've ___ eaten. I'm not hungry.|already|yet|since","He hasn't called me ___.|yet|already|just","How long ___ you known her?|have|did|are"],
v:"already=ya|yet=todavía, ya (en preguntas)|just=recién, justo|since=desde|for=durante (tiempo)|recently=recientemente|so far=hasta ahora|news=noticias|lately=últimamente|still=todavía, aún|receive=recibir|send=enviar|change=cambiar|improve=mejorar|update=actualizar",
s:"I have known her for ten years.=La conozco desde hace diez años.|Have you finished yet?=¿Ya terminaste?|She has just left.=Ella recién se fue.|We have lived here since 2018.=Vivimos acá desde 2018.|I haven't decided yet.=Todavía no decidí.",
r:{t:"Hi Tom, sorry I haven't written for a long time. I've been very busy since I started my new job. I've already learned a lot, but I haven't met all my colleagues yet. I've just moved to a new flat near the office, so I walk to work now. Have you found a new job yet? Write soon! Sam",q:["Why hasn't Sam written?|He has been busy.|He lost Tom's email.|He was on holiday.","What has Sam just done?|moved to a new flat|started university|met all his colleagues","How does Sam go to work now?|He walks.|by bus|by car"]},
p:"<i>for</i> es débil en la oración: <i>for ten years</i> ≈ \"fər ten yirs\"."},

{t:"Contar historias", g:"Pasado continuo vs. pasado simple",
e:`<p><b>was / were + -ing</b>: acción en progreso en un momento del pasado: <i>At 8 pm I was cooking.</i></p>
<p>Combinado con pasado simple para una <b>interrupción</b>: <i>I was cooking <b>when</b> the phone rang.</i></p>
<p><b>while</b> + continuo: <i><b>While</b> I was walking, I saw an accident.</i></p>
<p>Dos acciones largas simultáneas: <i>I was reading while she was cooking.</i></p>`,
x:["I ___ a shower when the phone rang.|was taking|took|am taking","What ___ you doing at 8 pm yesterday?|were|was|did","While she was driving, she ___ an accident.|saw|was seeing|sees","They ___ TV when the lights went out.|were watching|watched|was watching","It ___ when we left the house.|was raining|rained|rains","I fell ___ I was running.|while|during|meanwhile"],
v:"suddenly=de repente|while=mientras|happen=pasar, suceder|accident=accidente|fall=caer|fell=cayó|break=romper|ring=sonar|rang=sonó|notice=notar|scared=asustado|shout=gritar|noise=ruido|steal=robar|stole=robó|neighbour=vecino",
s:"I was sleeping when you called.=Estaba durmiendo cuando llamaste.|What were you doing?=¿Qué estabas haciendo?|While I was cooking, she arrived.=Mientras yo cocinaba, ella llegó.|Suddenly, I heard a noise.=De repente, escuché un ruido.|It was raining all day.=Estuvo lloviendo todo el día.",
r:{t:"It was a dark night. I was reading in bed and the wind was blowing outside. Suddenly, I heard a strange noise downstairs. I got up slowly and went to the kitchen. The window was open and a cat was eating my dinner! I was so scared, but then I started laughing.",q:["What was the writer doing when they heard the noise?|reading in bed|sleeping|cooking dinner","What was open?|the kitchen window|the front door|the fridge","Who was eating the dinner?|a cat|a dog|a thief"]},
p:"En el pasado continuo <i>was</i> es débil: <i>I was reading</i> ≈ \"ai wəz rídin\"."},

{t:"Reglas y consejos", g:"Must, have to, should, mustn't, don't have to",
e:`<table><tr><th>Modal</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>must</td><td>obligación fuerte (del hablante, reglas escritas)</td><td>You must wear a helmet.</td></tr>
<tr><td>have to</td><td>obligación externa</td><td>I have to work on Saturdays.</td></tr>
<tr><td>mustn't</td><td>prohibición</td><td>You mustn't smoke here.</td></tr>
<tr><td>don't have to</td><td>no es necesario</td><td>You don't have to come.</td></tr>
<tr><td>should</td><td>consejo</td><td>You should rest.</td></tr></table>
<p>¡Cuidado! <b>mustn't</b> (prohibido) ≠ <b>don't have to</b> (no hace falta). Pasado de must y have to: <b>had to</b>.</p>`,
x:["You ___ smoke here. It's forbidden.|mustn't|don't have to|shouldn't to","It's Sunday. I ___ get up early.|don't have to|mustn't|have to","You look tired. You ___ go to bed.|should|must to|have","Yesterday I ___ work late.|had to|must|have to","My sister ___ wear a uniform at school.|has to|have to|must to","You ___ eat so much sugar. It's bad for you.|shouldn't|don't have|mustn't to"],
v:"rule=regla|allowed=permitido|forbidden=prohibido|advice=consejo|uniform=uniforme|law=ley|healthy=saludable|seatbelt=cinturón de seguridad|necessary=necesario|fine=multa|careful=cuidadoso|dangerous=peligroso|safe=seguro (sin peligro)|warning=advertencia|helmet=casco",
s:"You should see a doctor.=Deberías ver a un médico.|We have to wear a uniform.=Tenemos que usar uniforme.|You mustn't park here.=No podés estacionar acá.|You don't have to come.=No hace falta que vengas.|I had to work on Saturday.=Tuve que trabajar el sábado.",
r:{t:"Welcome to Greenhill Campsite! Please read our rules. You must register at reception when you arrive. You don't have to book in advance, but it's a good idea in summer. You mustn't make noise after 11 pm. Dogs are allowed, but you have to keep them on a lead. We think you should visit the lake. It's beautiful!",q:["What must you do when you arrive?|register at reception|book in advance|visit the lake","Is it necessary to book in advance?|No, but it's a good idea in summer.|Yes, always.|No, it's forbidden.","What does the campsite recommend?|visiting the lake|bringing a dog|arriving after 11 pm"]},
p:"<i>mustn't</i> ≈ \"másnt\" (la primera t no suena). <i>should</i> ≈ \"shud\" (la l es muda)."},

{t:"Condiciones reales", g:"Condicional cero y primer condicional",
e:`<p><b>Zero conditional</b> (verdades generales): If + presente, presente. <i>If you heat ice, it melts.</i></p>
<p><b>First conditional</b> (posibilidad real en el futuro): If + presente, will + verbo. <i>If it rains, I'll stay at home.</i></p>
<p>¡Nunca <b>will</b> después de <b>if</b>! <i>If it will rain</i> ✗. Lo mismo con <b>when, as soon as, unless</b> (a menos que): <i>I'll call you when I arrive.</i></p>`,
x:["If it ___ tomorrow, we'll stay at home.|rains|will rain|rained","If you heat water to 100°C, it ___.|boils|will boiling|boiled","I'll call you when I ___ home.|get|will get|got","If you don't hurry, you ___ the bus.|will miss|miss|missed","___ you study, you won't pass.|Unless|If|When","She'll be angry if you ___ late.|are|will be|were"],
v:"if=si (condicional)|unless=a menos que|as soon as=en cuanto|pass=aprobar|fail=desaprobar, fallar|miss=perder (un transporte), extrañar|hurry=apurarse|angry=enojado|melt=derretirse|boil=hervir|freeze=congelarse|promise=prometer|chance=oportunidad, posibilidad|result=resultado|lend=prestar",
s:"If it rains, I will stay at home.=Si llueve, me voy a quedar en casa.|If you heat ice, it melts.=Si calentás el hielo, se derrite.|I'll call you when I arrive.=Te llamo cuando llegue.|You won't pass unless you study.=No vas a aprobar a menos que estudies.|What will you do if you lose?=¿Qué vas a hacer si perdés?",
r:{t:"Dear Diary, my exam is next week and I'm nervous. If I pass, my parents will buy me a new bike. If I fail, I'll have to take the exam again in summer. My teacher says that if you study a little every day, you remember more. So, as soon as I finish dinner, I'll start studying!",q:["What will happen if the writer passes?|The parents will buy a bike.|They'll travel.|They'll get money.","What will happen if they fail?|They'll take the exam again in summer.|They'll leave school.|Nothing.","When will they start studying?|after dinner|in the morning|next week"]},
p:"<i>I'll</i> ≈ \"ail\", <i>you'll</i> ≈ \"yul\". La l final inglesa es \"oscura\": se hace con la parte de atrás de la lengua."},

{t:"Situaciones imaginarias", g:"Segundo condicional",
e:`<p><b>If + pasado simple, would + verbo</b>: situaciones hipotéticas, imaginarias o poco probables.</p>
<p><i>If I had more money, I would travel.</i> = Si tuviera más plata, viajaría.</p>
<p>Con to be se usa <b>were</b> para todas las personas (sobre todo en inglés cuidado): <i>If I were you, I would accept.</i> = Yo que vos, aceptaría.</p>
<p><b>would</b> se contrae en <b>'d</b>: <i>I'd go</i>. También <b>could</b> o <b>might</b>: <i>If I had time, I could help.</i></p>`,
x:["If I ___ rich, I would buy a house.|were|am|will be","If she had time, she ___ help you.|would|will|did","What would you do if you ___ the lottery?|won|win|would win","If I were you, I ___ accept the job.|would|will|did","He ___ happier if he lived near the sea.|would be|will be|is","If we ___ a car, we could go to the mountains.|had|have|would have"],
v:"lottery=lotería|rich=rico|poor=pobre|win=ganar|won=ganó|invent=inventar|dream=sueño, soñar|imagine=imaginar|island=isla|famous=famoso|power=poder (sustantivo)|choose=elegir|desert=desierto|spend=gastar|save=ahorrar, salvar",
s:"If I were rich, I would travel the world.=Si fuera rico, viajaría por el mundo.|What would you do?=¿Qué harías?|If I were you, I would call her.=Yo que vos, la llamaría.|She would help if she could.=Ella ayudaría si pudiera.|If I had a car, I would drive to work.=Si tuviera auto, iría manejando al trabajo.",
r:{t:"What would you do if you won a million dollars? Emma says she would buy a house for her parents and save the rest. Leo would travel around the world for a year. Mia would start her own business. And Paul? He says he wouldn't change anything. If I had more money, I would only have more problems, he jokes.",q:["What would Emma do?|buy a house for her parents|travel|start a business","Who would start a business?|Mia|Leo|Paul","Why wouldn't Paul change anything?|He thinks more money means more problems.|He is already rich.|He doesn't like travelling."]},
p:"<i>would</i> ≈ \"wud\" (la l es muda). <i>I'd</i> ≈ \"aid\"."},

{t:"Cómo se hace", g:"Voz pasiva (presente y pasado)",
e:`<p><b>be + participio</b>. Se usa cuando importa la acción o el objeto más que quién la hace.</p>
<table><tr><th>Tiempo</th><th>Activa</th><th>Pasiva</th></tr><tr><td>Presente</td><td>They speak English here.</td><td>English <b>is spoken</b> here.</td></tr><tr><td>Pasado</td><td>They built the bridge in 1900.</td><td>The bridge <b>was built</b> in 1900.</td></tr></table>
<p>Para decir quién lo hizo: <b>by</b>: <i>Hamlet was written by Shakespeare.</i></p>
<p>Equivale muchas veces al "se" del español: "Se habla inglés" = <i>English is spoken</i>.</p>`,
x:["English ___ in many countries.|is spoken|speaks|is speaking","This house ___ in 1920.|was built|built|is built","The Mona Lisa was painted ___ Leonardo.|by|from|of","Cars ___ in this factory.|are made|make|are making","The thief ___ yesterday.|was arrested|arrested|is arrested","These songs ___ by millions of people every day.|are heard|hear|are hearing"],
v:"build=construir|built=construido|discover=descubrir|produce=producir|grow=cultivar, crecer|translate=traducir|design=diseñar|factory=fábrica|deliver=entregar, repartir|arrest=arrestar|create=crear|publish=publicar|recycle=reciclar|invite=invitar|award=premio",
s:"English is spoken here.=Acá se habla inglés.|The book was written in 1850.=El libro fue escrito en 1850.|The car was stolen last night.=El auto fue robado anoche.|Paper is made from wood.=El papel se hace con madera.|We were invited to the wedding.=Fuimos invitados a la boda.",
r:{t:"Chocolate has a long history. Cacao was first grown in Central America more than 3,000 years ago. It was used to make a bitter drink. In the 16th century, cacao was taken to Europe, where sugar was added. Today, most cacao is produced in West Africa, and millions of tons of chocolate are eaten every year.",q:["Where was cacao first grown?|Central America|West Africa|Europe","What was added in Europe?|sugar|milk|salt","Where is most cacao produced today?|West Africa|Central America|Europe"]},
p:"En la pasiva el auxiliar es débil y el acento cae en el participio: <i>It was BUILT in 1900.</i>"},

{t:"Verbos encadenados", g:"Gerundios e infinitivos",
e:`<p><b>Verbo + -ing:</b> enjoy, mind, finish, avoid, suggest, keep, practise, give up. <i>I enjoy reading.</i></p>
<p><b>Verbo + to + infinitivo:</b> want, decide, hope, plan, need, learn, promise, agree, refuse, would like. <i>She decided to leave.</i></p>
<p><b>Las dos sin cambio de sentido:</b> like, love, hate, start, begin.</p>
<p>Después de <b>preposición</b>, siempre -ing: <i>good at swimming, interested in learning, look forward to seeing you</i>.</p>
<p>Para expresar <b>propósito</b> se usa to (no "for"): <i>I went to the shop to buy bread.</i></p>`,
x:["I enjoy ___ to music.|listening|to listen|listen","She decided ___ a new job.|to look for|looking for|look for","Are you interested in ___ French?|learning|to learn|learn","We need ___ more water.|to buy|buying|buy","He avoids ___ fast food.|eating|to eat|eat","I went to the bank ___ money.|to get|for get|for getting"],
v:"avoid=evitar|mind=molestar, importar|suggest=sugerir|keep=seguir, mantener|hope=esperar (con deseo)|agree=estar de acuerdo|refuse=negarse|manage=lograr, arreglárselas|afford=poder pagar, permitirse|offer=ofrecer|pretend=fingir|consider=considerar|give up=dejar (un hábito), rendirse|look forward to=esperar con ganas|practise=practicar",
s:"I enjoy reading.=Disfruto leer.|She wants to learn English.=Ella quiere aprender inglés.|I'm looking forward to seeing you.=Tengo muchas ganas de verte.|He gave up smoking.=Él dejó de fumar.|Do you mind waiting?=¿Te molesta esperar?",
r:{t:"Last year, I decided to learn the guitar. At first I hated practising because my fingers hurt. I almost gave up playing. But my teacher suggested playing songs I love instead of boring exercises. Now I really enjoy playing and I'm planning to join a band. I'm looking forward to performing on stage!",q:["Why did the writer hate practising at first?|Their fingers hurt.|They had no time.|The teacher was bad.","What did the teacher suggest?|playing songs they love|giving up|doing more exercises","What is the writer planning to do?|join a band|stop playing|teach guitar"]},
p:"Falso amigo: <b>pretend</b> = fingir (no \"pretender\", que es <i>intend</i> o <i>aim</i>)."}
]});

LEVELS.push({
id:"B2", name:"Intermedio alto", desc:"Tiempos narrativos, estilo indirecto, deducciones y phrasal verbs.", color:"#c2255c",
units:[
{t:"Acciones en curso", g:"Presente perfecto continuo",
e:`<p><b>have / has been + -ing</b>: acción que empezó en el pasado y <b>sigue</b>, o acaba de terminar y se ven los resultados.</p>
<p><i>I've been waiting for an hour.</i> (todavía espero) — <i>Why are you wet? I've been running.</i></p>
<table><tr><th>Perfecto simple</th><th>Perfecto continuo</th></tr><tr><td>resultado / cantidad</td><td>duración / actividad</td></tr><tr><td>I've written three emails.</td><td>I've been writing emails all morning.</td></tr></table>
<p>Los verbos de estado (know, like, own) no van en continuo: <i>I've known her for years.</i></p>`,
x:["I ___ for you for two hours!|have been waiting|have waited|am waiting","She's tired because she ___ all day.|has been working|has worked|worked","How long ___ you been learning English?|have|did|are","I ___ three books this month.|have read|have been reading|am reading","It ___ since this morning.|has been raining|is raining|rains","They have been ___ the house all week.|painting|painted|paint"],
v:"exhausted=agotado|whole=entero|all day=todo el día|wait for=esperar a|queue=fila, hacer fila|out of breath=sin aliento|messy=desordenado|renovate=renovar, refaccionar|project=proyecto|deadline=fecha límite|overtime=horas extra|run out of=quedarse sin|stressed=estresado|nap=siesta|productive=productivo",
s:"I've been waiting for an hour.=Hace una hora que estoy esperando.|What have you been doing?=¿Qué estuviste haciendo?|She has been studying all night.=Estuvo estudiando toda la noche.|It has been snowing since Monday.=Está nevando desde el lunes.|How long have you been living here?=¿Hace cuánto que vivís acá?",
r:{t:"Dear Lisa, sorry for the slow reply. I've been working on a huge project for the last three weeks and I've been staying at the office until ten every night. I've written over fifty pages so far! The deadline is on Friday, so I've been drinking far too much coffee. Once it's finished, I'm taking a long holiday. Love, Rob.",q:["How long has Rob been working on the project?|three weeks|three days|three months","How many pages has he written?|over fifty|fifteen|over five hundred","What will Rob do after the deadline?|take a long holiday|start another project|work overtime"]},
p:"<i>been</i> es débil: \"bin\". <i>I've been working</i> ≈ \"aiv bin wérkin\"."},

{t:"Narrar con precisión", g:"Pasado perfecto y tiempos narrativos",
e:`<p><b>had + participio</b>: algo que pasó <b>antes</b> de otra acción pasada.</p>
<p><i>When I arrived, the train <b>had left</b>.</i> (el tren se fue antes de que yo llegara) vs. <i>When I arrived, the train <b>left</b>.</i> (se fue en ese momento)</p>
<p><b>Pasado perfecto continuo</b> (had been + -ing): duración antes de un momento pasado: <i>She was tired because she had been running.</i></p>
<p>Expresiones útiles: <b>by the time</b> (para cuando), already, before, after, never ... before.</p>`,
x:["When we arrived, the film ___.|had already started|already started|has started","She was nervous because she ___ flown before.|had never|has never|never had","By the time the police came, the thief ___.|had escaped|escaped|has escaped","I ___ for hours, so I was exhausted.|had been walking|have walked|walk","He realised he ___ his keys at home.|had left|has left|leaves","After she ___ dinner, she went out.|had eaten|has eaten|eats"],
v:"realise=darse cuenta|escape=escapar|by the time=para cuando|disappear=desaparecer|clue=pista|mystery=misterio|witness=testigo|investigate=investigar|footprint=huella (de pie)|suspect=sospechoso, sospechar|evidence=pruebas|reveal=revelar|ruin=arruinar|shocked=impactado|relief=alivio",
s:"When I arrived, she had already left.=Cuando llegué, ella ya se había ido.|I had never seen the sea before.=Nunca antes había visto el mar.|He was tired because he had been running.=Estaba cansado porque había estado corriendo.|By the time we got there, the shop had closed.=Para cuando llegamos, el negocio ya había cerrado.|She realised she had made a mistake.=Se dio cuenta de que había cometido un error.",
r:{t:"When Inspector Hall arrived at the house, the painting had disappeared. The owner had been sleeping upstairs and hadn't heard anything. Hall noticed that someone had opened the window from the inside. There were no footprints in the garden, even though it had been raining all night. The thief, Hall concluded, had never left the house.",q:["What had disappeared?|a painting|a window|the owner","What was strange about the garden?|There were no footprints.|It was dry.|The window was broken.","What did Hall conclude?|The thief never left the house.|The thief climbed in.|The owner was lying."]},
p:"<i>She'd</i> puede ser <i>she had</i> o <i>she would</i>: si sigue un participio es had (<i>she'd left</i>), si sigue verbo base es would (<i>she'd leave</i>)."},

{t:"Lamentos e hipótesis", g:"Tercer condicional y condicionales mixtos",
e:`<p><b>Third conditional</b> (pasado irreal): If + had + participio, would have + participio.</p>
<p><i>If I had studied, I would have passed.</i> = Si hubiera estudiado, habría aprobado.</p>
<p><b>Mixtos:</b></p>
<ul><li>Pasado → presente: <i>If I had taken that job, I <b>would be</b> rich now.</i></li><li>Presente → pasado: <i>If I <b>were</b> braver, I would have said something.</i></li></ul>
<p>En el habla: <i>would have</i> ≈ \"would've\". Nunca escribas \"would of\".</p>`,
x:["If I had known, I ___ you.|would have told|would tell|had told","If she ___ earlier, she wouldn't have missed the flight.|had left|left|would leave","We would have won if we ___ harder.|had played|played|would play","If I had saved money, I ___ a car now.|would have|would have had|had","If he ___ so lazy, he would have finished by now.|weren't|isn't|won't","If you had asked me, I ___.|would have helped|will help|helped"],
v:"regret=arrepentirse|mistake=error|opportunity=oportunidad|consequence=consecuencia|lucky=afortunado|unlucky=desafortunado|blame=culpar|decision=decisión|turn down=rechazar (una oferta)|miss out=perderse (una oportunidad)|second thoughts=dudas, replanteos|outcome=resultado|in hindsight=en retrospectiva|luck=suerte|salary=sueldo",
s:"If I had known, I would have come.=Si hubiera sabido, habría venido.|She would have passed if she had studied.=Ella habría aprobado si hubiera estudiado.|If I hadn't missed the bus, I wouldn't have been late.=Si no hubiera perdido el colectivo, no habría llegado tarde.|If I had taken that job, I would be rich now.=Si hubiera aceptado ese trabajo, ahora sería rico.|I regret not saying anything.=Me arrepiento de no haber dicho nada.",
r:{t:"In 1999, a small company offered Mark a job. He turned it down because the salary was low. That company later became a tech giant. If I had accepted, I would be a millionaire now, Mark laughs. But if I had taken it, I wouldn't have moved to Spain, and I would never have met my wife. So I don't regret it.",q:["Why did Mark turn down the job?|The salary was low.|He moved to Spain.|He was ill.","What would Mark be now if he had accepted?|a millionaire|a teacher|unemployed","Why doesn't he regret it?|He met his wife in Spain.|He's rich anyway.|The company failed."]},
p:"<i>would have</i> ≈ \"wúdəv\"; <i>wouldn't have</i> ≈ \"wúdntəv\"."},

{t:"Lo que dijeron", g:"Estilo indirecto (reported speech)",
e:`<p>Al contar lo que alguien dijo, el tiempo verbal <b>retrocede</b>:</p>
<table><tr><th>Directo</th><th>Indirecto</th></tr><tr><td>\"I am tired.\"</td><td>She said (that) she <b>was</b> tired.</td></tr><tr><td>\"I saw it.\"</td><td>He said he <b>had seen</b> it.</td></tr><tr><td>\"I will call.\"</td><td>She said she <b>would</b> call.</td></tr><tr><td>\"I can swim.\"</td><td>He said he <b>could</b> swim.</td></tr></table>
<p>Cambian referencias: here → there, today → that day, tomorrow → the next day.</p>
<p><b>say</b> sin persona (<i>She said that...</i>), <b>tell</b> con persona (<i>She told me that...</i>).</p>
<p><b>Preguntas:</b> orden afirmativo: <i>He asked where I lived.</i> / <i>He asked if I was OK.</i> <b>Órdenes:</b> <i>She told me to wait.</i></p>`,
x:["\"I'm hungry,\" he said. → He said he ___ hungry.|was|is|has been","She ___ me that she was leaving.|told|said|asked","\"I will call you.\" → He said he ___ call me.|would|will|can","She asked me where I ___.|lived|did live|do live","He asked ___ I liked coffee.|if|that|what","The doctor told me ___ smoking.|to stop|stop|stopping"],
v:"tell=decir (a alguien), contar|claim=afirmar|explain=explicar|admit=admitir|deny=negar|warn=advertir|complain=quejarse|mention=mencionar|reply=responder|insist=insistir|whisper=susurrar|announce=anunciar|confirm=confirmar|according to=según|rumour=rumor",
s:"She said that she was tired.=Ella dijo que estaba cansada.|He told me to wait.=Él me dijo que esperara.|They asked where I lived.=Me preguntaron dónde vivía.|She said she would call.=Ella dijo que llamaría.|He asked if I was okay.=Me preguntó si estaba bien.",
r:{t:"At the press conference, the coach said the team had played very well. He explained that two players were injured and would miss the next match. A journalist asked him if he was worried. He replied that he wasn't, and insisted that the team would win the cup. Finally, he warned fans not to expect miracles.",q:["What did the coach say about the team?|They had played very well.|They had played badly.|They were tired.","What did the journalist ask?|if he was worried|who was injured|when the match was","What did he warn fans about?|not to expect miracles|to buy tickets|to arrive early"]},
p:"<i>said</i> se pronuncia \"sed\" (no \"seid\")."},

{t:"Dar detalles", g:"Oraciones de relativo",
e:`<table><tr><th>Relativo</th><th>Uso</th></tr><tr><td>who</td><td>personas</td></tr><tr><td>which</td><td>cosas</td></tr><tr><td>that</td><td>personas o cosas (solo especificativas)</td></tr><tr><td>whose</td><td>cuyo</td></tr><tr><td>where</td><td>lugares</td></tr><tr><td>when</td><td>momentos</td></tr></table>
<p><b>Especificativas</b> (sin comas, información necesaria): <i>The man who lives next door is a pilot.</i></p>
<p><b>Explicativas</b> (con comas, información extra, <b>nunca that</b>): <i>My brother, who lives in Rome, is a chef.</i></p>
<p>Si el relativo es objeto se puede omitir: <i>The book (that) I'm reading is great.</i></p>`,
x:["The woman ___ lives upstairs is a doctor.|who|which|whose","This is the house ___ I was born.|where|which|who","That's the man ___ car was stolen.|whose|who|which","My phone, ___ I bought last week, is broken.|which|that|who","Do you know a shop ___ sells good coffee?|that|who|where","Paris, ___ is the capital of France, is beautiful.|which|that|where"],
v:"colleague=colega|whose=cuyo|tenant=inquilino|landlord=dueño (de un alquiler)|owner=dueño|employee=empleado|employer=empleador|customer=cliente|guest=invitado, huésped|stranger=desconocido|acquaintance=conocido|supplier=proveedor|founder=fundador|passenger=pasajero|spokesperson=vocero",
s:"The man who called you is my boss.=El hombre que te llamó es mi jefe.|This is the town where I grew up.=Este es el pueblo donde crecí.|She is the girl whose dog bit me.=Es la chica cuyo perro me mordió.|The book I'm reading is great.=El libro que estoy leyendo es genial.|My car, which is very old, still works.=Mi auto, que es muy viejo, todavía funciona.",
r:{t:"Frida Kahlo, who was born in 1907, is one of Mexico's most famous artists. The house where she grew up, which is known as the Blue House, is now a museum. Many of her paintings, which are full of colour and pain, show her own face. Diego Rivera, whose murals are also famous, was her husband.",q:["What is the Blue House now?|a museum|a school|a hotel","What do many of her paintings show?|her own face|landscapes|animals only","Who was Diego Rivera?|her husband|her brother|her teacher"]},
p:"<i>whose</i> y <i>who's</i> suenan igual (\"huz\") pero <i>who's</i> = who is / who has."},

{t:"Deducciones", g:"Modales de deducción (presente y pasado)",
e:`<table><tr><th>Certeza</th><th>Presente</th><th>Pasado</th></tr><tr><td>seguro que sí</td><td>must be</td><td>must have been</td></tr><tr><td>posible</td><td>might / may / could be</td><td>might / may / could have been</td></tr><tr><td>seguro que no</td><td>can't be</td><td>can't / couldn't have been</td></tr></table>
<p><i>He must be at home; the lights are on.</i> / <i>She can't have seen us; she didn't say hello.</i></p>
<p><b>should have</b> + participio = crítica o lamento: <i>You should have told me.</i> (Me lo tendrías que haber dicho.)</p>`,
x:["He's not answering. He ___ be asleep.|must|can|has to","That ___ be Tom. He's in Paris this week.|can't|mustn't|might not to","The ground is wet. It ___ rained.|must have|must|can't have","She ___ have taken the bus; I'm not sure.|might|must|can't","You ___ have told me! Now it's too late.|should|must|can","He can't ___ the email. He would have replied.|have read|read|has read"],
v:"probably=probablemente|certainly=sin duda|possibly=posiblemente|definitely=definitivamente|assume=suponer|guess=adivinar, suponer|conclusion=conclusión|obvious=obvio|explanation=explicación|likely=probable|unlikely=improbable|sign=señal|puzzled=desconcertado|deduce=deducir|appear=parecer, aparecer",
s:"She must be at work.=Debe estar en el trabajo.|It can't be true.=No puede ser verdad.|They might have missed the train.=Puede que hayan perdido el tren.|He must have forgotten.=Se debe haber olvidado.|You should have called me.=Me tendrías que haber llamado.",
r:{t:"Look at this photo from the 1920s. The man must be quite rich: he's wearing an expensive suit and a gold watch. The woman next to him might be his wife, or she could be his sister. They can't be in Britain, because there are palm trees in the background. They must have been on holiday somewhere warm.",q:["Why must the man be rich?|He's wearing an expensive suit and a gold watch.|He has a big house.|He's on holiday.","Who might the woman be?|his wife or his sister|his mother|a stranger","Why can't they be in Britain?|There are palm trees.|It's sunny.|They're wearing hats."]},
p:"<i>must have</i> ≈ \"mástəv\"; <i>can't have</i> ≈ \"kántəv\"; <i>might have</i> ≈ \"máitəv\"."},

{t:"Phrasal verbs", g:"Phrasal verbs esenciales",
e:`<p>Verbo + partícula con un significado nuevo: <i>look</i> (mirar) → <b>look after</b> (cuidar).</p>
<p><b>Separables:</b> el objeto puede ir en el medio o al final: <i>turn the TV off / turn off the TV</i>. Con pronombre, <b>siempre en el medio</b>: <i>turn it off</i> (no "turn off it").</p>
<p><b>Inseparables:</b> <i>look after the kids</i>, <i>get on with someone</i>.</p>
<p>Los más usados: give up, look for, look after, find out, turn on / off, put off, get on with, take off, bring up, come up with, carry on, pick up, work out, break down, set up.</p>`,
x:["Can you turn ___ the light? It's dark.|on|up|in","I'm looking ___ my glasses. Have you seen them?|for|after|at","We ran ___ of milk.|out|off|away","Don't put ___ until tomorrow what you can do today.|off|out|up","She came up ___ a brilliant idea.|with|to|for","Which sentence is correct?|Turn it off.|Turn off it.|Turn it of."],
v:"give up=rendirse, dejar|look for=buscar|look after=cuidar|find out=averiguar, enterarse|turn on=encender|turn off=apagar|put off=posponer|get on with=llevarse bien con|set up=armar, establecer|take off=despegar, quitarse (ropa)|bring up=criar, mencionar|come up with=idear, ocurrírsele|carry on=continuar|pick up=recoger, levantar|work out=hacer ejercicio, resolver|break down=romperse (una máquina)",
s:"I'm looking for my keys.=Estoy buscando mis llaves.|She looks after her grandmother.=Ella cuida a su abuela.|Turn off the lights, please.=Apagá las luces, por favor.|We found out the truth.=Descubrimos la verdad.|Don't give up!=¡No te rindas!",
r:{t:"My car broke down on the motorway last Monday. I called my brother and he came to pick me up. While we were waiting for the tow truck, we worked out that I had run out of oil. I had been putting off the service for months! From now on, I'll look after my car properly.",q:["What happened to the car?|It broke down.|It was stolen.|It crashed.","Who picked the writer up?|his brother|a taxi|the police","What had the writer been putting off?|the car service|buying a new car|calling his brother"]},
p:"En los phrasal verbs el acento suele caer en la partícula: give <b>UP</b>, turn <b>OFF</b>, look <b>AF</b>ter."},

{t:"Deseos y preferencias", g:"Wish, if only, I'd rather, it's time",
e:`<table><tr><th>Estructura</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>wish + pasado simple</td><td>deseo sobre el presente</td><td>I wish I had more time.</td></tr>
<tr><td>wish + past perfect</td><td>arrepentimiento del pasado</td><td>I wish I had studied.</td></tr>
<tr><td>wish + would</td><td>queja sobre lo que hace otro</td><td>I wish you would stop.</td></tr></table>
<p><b>If only</b> = ojalá (más intenso). <b>I'd rather</b> + verbo base = prefiero: <i>I'd rather stay.</i> <b>I'd rather you</b> + pasado: <i>I'd rather you didn't smoke.</i></p>
<p><b>It's time</b> + pasado: <i>It's time we left.</i> (Ya es hora de que nos vayamos.)</p>`,
x:["I wish I ___ taller.|were|am|would be","I wish I ___ to the concert last night.|had gone|went|would go","I wish you ___ stop interrupting me!|would|will|did","If only I ___ the answer now!|knew|know|had known","I'd rather ___ at home tonight.|stay|to stay|staying","It's time we ___ home.|went|go|will go"],
v:"wish=desear|if only=ojalá|rather=más bien|prefer=preferir|homesick=con nostalgia de casa|annoying=molesto, irritante|interrupt=interrumpir|jealous=celoso|impatient=impaciente|grateful=agradecido|disappointed=decepcionado|frustrated=frustrado|mood=estado de ánimo|hopeful=esperanzado|envy=envidia",
s:"I wish I had more time.=Ojalá tuviera más tiempo.|I wish I had studied harder.=Ojalá hubiera estudiado más.|I'd rather stay at home.=Prefiero quedarme en casa.|It's time we went home.=Ya es hora de que nos vayamos a casa.|I wish you would listen to me.=Ojalá me escucharas.",
r:{t:"Since moving to Canada, Ana has mixed feelings. I wish I could see my family more often, she says. If only flights weren't so expensive! Sometimes I wish I had stayed in Lisbon. But I'd rather be here, learning new things, than living a life with no surprises. Still, I wish people would stop asking me if I miss the weather. Of course I do!",q:["What does Ana wish?|to see her family more often|to leave Canada|to change her job","What would she rather do?|be in Canada learning new things|live in Lisbon|travel the world","What does she wish people would stop asking?|if she misses the weather|where she's from|when she'll go back"]},
p:"<i>I'd rather</i> ≈ \"aid rádher\" (UK \"ráadher\"), con la th sonora."}
]});

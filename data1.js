/* Curso: niveles A1 y A2 */
window.LEVELS = window.LEVELS || [];
LEVELS.push({
id:"A1", name:"Principiante", desc:"Desde cero: saludos, números, familia, rutina y frases básicas.", color:"#1f3cff",
units:[
{t:"Saludos y presentaciones", g:"El verbo to be (presente)",
e:`<p>El verbo <b>to be</b> significa <b>ser</b> o <b>estar</b>. Es el verbo más importante del inglés.</p>
<table><tr><th>Forma completa</th><th>Contracción</th><th>Español</th></tr>
<tr><td>I am</td><td>I'm</td><td>yo soy / estoy</td></tr>
<tr><td>You are</td><td>you're</td><td>vos sos / ustedes son</td></tr>
<tr><td>He is</td><td>he's</td><td>él es</td></tr>
<tr><td>She is</td><td>she's</td><td>ella es</td></tr>
<tr><td>It is</td><td>it's</td><td>es (cosas, animales)</td></tr>
<tr><td>We are</td><td>we're</td><td>nosotros somos</td></tr>
<tr><td>They are</td><td>they're</td><td>ellos son</td></tr></table>
<p>En inglés <b>siempre</b> va el sujeto: "Soy Ana" = <b>I am Ana</b>, nunca "Am Ana".</p>
<p><b>You</b> sirve para vos, usted y ustedes.</p>`,
x:["I ___ Ana.|am|is|are","She ___ my friend.|is|am|are","We ___ students.|are|is|am","They ___ from Spain.|are|is|am","He ___ a teacher.|is|are|am","___ is a cat.|It|He|They"],
v:"hello=hola|goodbye=adiós|bye=chau|good morning=buenos días|good afternoon=buenas tardes|good evening=buenas noches (al llegar)|good night=buenas noches (al despedirse)|please=por favor|thank you=gracias|yes=sí|name=nombre|friend=amigo|nice to meet you=encantado de conocerte|sorry=perdón|how are you?=¿cómo estás?",
s:"Hello, my name is Ana.=Hola, mi nombre es Ana.|I am from Argentina.=Soy de Argentina.|She is my friend.=Ella es mi amiga.|Nice to meet you.=Encantado de conocerte.|We are students.=Somos estudiantes.",
r:{t:"Hi! My name is Lucas. I am twenty years old. I am from Argentina. This is my friend Emma. She is from England. We are students. Nice to meet you!",q:["Where is Lucas from?|Argentina|England|Spain","Who is Emma?|Lucas's friend|Lucas's sister|a teacher","What are Lucas and Emma?|students|teachers|doctors"]},
p:"La <b>h</b> inglesa se pronuncia como una <b>j</b> suave, casi un suspiro: <i>hello</i> ≈ \"jelóu\". Casi nunca es muda (excepciones: <i>hour, honest</i>)."},

{t:"Números y edad", g:"To be: negativo y preguntas",
e:`<p><b>Negativo:</b> agregás <b>not</b> después del verbo.</p>
<table><tr><th>Completo</th><th>Contracción</th></tr><tr><td>I am not</td><td>I'm not</td></tr><tr><td>You are not</td><td>you aren't</td></tr><tr><td>He is not</td><td>he isn't</td></tr></table>
<p><b>Pregunta:</b> invertís el orden: <i>You are tired</i> → <b>Are you tired?</b></p>
<p><b>Respuestas cortas:</b> Yes, I am. / No, I'm not. / Yes, she is. / No, they aren't.</p>
<p>La edad se dice con <b>to be</b>, no con "tener": <b>I am 25 (years old)</b> = Tengo 25 años. <i>How old are you?</i> = ¿Cuántos años tenés?</p>`,
x:["She ___ not tired.|is|are|am","___ you a student?|Are|Is|Am","They ___ from Brazil. They're from Chile.|aren't|isn't|am not","How old ___ he?|is|are|am","I ___ 30 years old.|am|have|is","___ it your phone? Yes, it is.|Is|Are|Do"],
v:"one=uno|two=dos|three=tres|four=cuatro|five=cinco|six=seis|seven=siete|eight=ocho|nine=nueve|ten=diez|eleven=once|twelve=doce|thirteen=trece|twenty=veinte|thirty=treinta|one hundred=cien",
s:"I am twenty years old.=Tengo veinte años.|How old are you?=¿Cuántos años tenés?|She is not my sister.=Ella no es mi hermana.|Are you tired?=¿Estás cansado?|They are not here.=Ellos no están acá.",
r:{t:"Tom: Hi, are you Sara? Sara: Yes, I am. Tom: How old are you, Sara? Sara: I'm fifteen. And you? Tom: I'm sixteen. Are you from London? Sara: No, I'm not. I'm from Manchester.",q:["How old is Sara?|fifteen|sixteen|fifty","Is Sara from London?|No, she isn't.|Yes, she is.|Yes, he is.","How old is Tom?|sixteen|fifteen|sixty"]},
p:"<i>thirteen</i> vs <i>thirty</i>: en los terminados en <b>-teen</b> el acento va al final (thir-<b>TEEN</b>); en los terminados en <b>-ty</b>, al principio (<b>THIR</b>-ty)."},

{t:"Países y nacionalidades", g:"Preguntas con Wh- (what, where, who...)",
e:`<p>Las palabras de pregunta van al principio:</p>
<table><tr><th>Inglés</th><th>Español</th></tr><tr><td>What</td><td>qué / cuál</td></tr><tr><td>Where</td><td>dónde</td></tr><tr><td>Who</td><td>quién</td></tr><tr><td>When</td><td>cuándo</td></tr><tr><td>Why</td><td>por qué</td></tr><tr><td>How</td><td>cómo</td></tr></table>
<p>Estructura: <b>Wh- + to be + sujeto</b>: <i>Where are you from?</i> <i>What is your name?</i></p>
<p>Países, nacionalidades e idiomas van <b>siempre con mayúscula</b>: Spanish, English, Argentinian.</p>`,
x:["___ are you from? I'm from Peru.|Where|What|Who","___ is your name?|What|Where|Who","___ is he? He's my brother.|Who|Where|When","She is from Mexico. She is ___.|Mexican|Mexico|Mexicans","___ are you? I'm fine, thanks.|How|What|Who","Where ___ they from?|are|is|am"],
v:"country=país|city=ciudad|language=idioma|Argentinian=argentino|Spain=España|Spanish=español|England=Inglaterra|English=inglés|the United States=Estados Unidos|American=estadounidense|Brazil=Brasil|Brazilian=brasileño|Germany=Alemania|German=alemán|France=Francia|French=francés",
s:"Where are you from?=¿De dónde sos?|I am from Buenos Aires.=Soy de Buenos Aires.|He is German.=Él es alemán.|What is your name?=¿Cuál es tu nombre?|They speak French.=Ellos hablan francés.",
r:{t:"This is my class. Pedro is from Mexico. He is Mexican. Yuki is from Japan. She is Japanese. Hans and Klara are from Germany. They are German. Our teacher is Mr Smith. He is from the United States. We speak English in class.",q:["Where is Yuki from?|Japan|Mexico|Germany","What nationality are Hans and Klara?|German|American|Japanese","Who is Mr Smith?|the teacher|a student|Pedro's father"]},
p:"La <b>th</b> se dice con la lengua entre los dientes: sonora (como una d suave) en <i>this, the</i>; sorda (como la z de España) en <i>three, think</i>."},

{t:"La familia", g:"Posesivos (my, your...) y 's",
e:`<table><tr><th>Pronombre</th><th>Posesivo</th><th>Español</th></tr>
<tr><td>I</td><td>my</td><td>mi</td></tr><tr><td>you</td><td>your</td><td>tu / su</td></tr><tr><td>he</td><td>his</td><td>su (de él)</td></tr><tr><td>she</td><td>her</td><td>su (de ella)</td></tr><tr><td>it</td><td>its</td><td>su (de una cosa)</td></tr><tr><td>we</td><td>our</td><td>nuestro</td></tr><tr><td>they</td><td>their</td><td>su (de ellos)</td></tr></table>
<p>Para decir "de alguien" se usa <b>'s</b>: <i>Ana's car</i> = el auto de Ana. Con plurales terminados en s solo va el apóstrofo: <i>my parents' house</i>.</p>
<p>Ojo: el posesivo no cambia con el plural de la cosa: <i>my books</i> (no "mys books").</p>`,
x:["This is ___ brother. (de ella)|her|his|their","We love ___ dog.|our|we|us","___ name is Tom. (de él)|His|He|Her","This is Maria___ book.|'s|s|is","They live with ___ parents.|their|they|there","Is this ___ bag? (tuyo)|your|you|you're"],
v:"family=familia|mother=madre|father=padre|parents=padres|brother=hermano|sister=hermana|son=hijo|daughter=hija|husband=esposo|wife=esposa|grandmother=abuela|grandfather=abuelo|uncle=tío|aunt=tía|cousin=primo / prima|children=hijos, niños",
s:"This is my mother.=Esta es mi madre.|Her brother is a doctor.=El hermano de ella es médico.|Our house is big.=Nuestra casa es grande.|Juan's sister is ten.=La hermana de Juan tiene diez años.|Their children are at school.=Los hijos de ellos están en la escuela.",
r:{t:"My name is Emily. I have a small family. My father's name is David. He is a teacher. My mother is Laura. She is a nurse. I have one brother, Sam. His favourite sport is football. Our grandparents live in Scotland.",q:["What is Emily's father's job?|teacher|nurse|doctor","Who is Sam?|Emily's brother|Emily's father|Emily's cousin","Where do the grandparents live?|Scotland|England|Ireland"]},
p:"La <b>'s</b> posesiva suena <b>s</b> después de sonidos sordos (<i>Pat's</i>), <b>z</b> después de sonoros (<i>Tom's</i>) e <b>iz</b> después de s, sh, ch (<i>George's</i> ≈ \"yórchiz\")."},

{t:"Objetos y artículos", g:"a / an / the, this / that y plurales",
e:`<p><b>a</b> antes de sonido de consonante (<i>a book</i>), <b>an</b> antes de sonido de vocal (<i>an apple, an hour</i>). <b>the</b> = el, la, los, las.</p>
<table><tr><th></th><th>Cerca</th><th>Lejos</th></tr><tr><td>Singular</td><td>this (este)</td><td>that (ese / aquel)</td></tr><tr><td>Plural</td><td>these (estos)</td><td>those (esos)</td></tr></table>
<p><b>Plurales:</b> +s (<i>cars</i>); +es tras s, sh, ch, x (<i>boxes, watches</i>); consonante + y → ies (<i>city → cities</i>).</p>
<p><b>Irregulares:</b> man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth.</p>`,
x:["I have ___ orange.|an|a|two","___ books are mine. (cerca)|These|This|That","Two ___ are here.|children|childs|childrens","Look at ___ car over there!|that|this|these","I see three ___.|boxes|boxs|box","It's ___ umbrella.|an|a|two"],
v:"book=libro|pen=lapicera|table=mesa|chair=silla|bag=bolso, mochila|key=llave|phone=teléfono, celular|watch=reloj (de pulsera)|umbrella=paraguas|window=ventana|door=puerta|computer=computadora|bottle=botella|glasses=anteojos|wallet=billetera",
s:"This is my key.=Esta es mi llave.|Those are my books.=Esos son mis libros.|I have an umbrella.=Tengo un paraguas.|The children are here.=Los niños están acá.|That phone is new.=Ese teléfono es nuevo.",
r:{t:"What's in my bag? There are two pens, a book and an apple. This is my phone and these are my keys. My wallet is in my pocket. And that is my umbrella, next to the door.",q:["How many pens are in the bag?|two|one|three","Where is the wallet?|in the pocket|in the bag|next to the door","What fruit is in the bag?|an apple|an orange|a banana"]},
p:"<i>the</i> se dice \"de\" (vocal débil) antes de consonante: <i>the book</i>; y \"di\" antes de vocal: <i>the apple</i>."},

{t:"Rutina diaria", g:"Presente simple (afirmativo)",
e:`<p>Se usa para <b>hábitos, rutinas y verdades</b>.</p>
<p>I / you / we / they + verbo: <b>I work</b>. He / she / it + verbo + <b>s</b>: <b>She works</b>.</p>
<table><tr><th>Regla</th><th>Ejemplo</th></tr><tr><td>+es tras o, s, sh, ch, x</td><td>go → goes, watch → watches</td></tr><tr><td>consonante + y → ies</td><td>study → studies</td></tr><tr><td>irregular</td><td>have → has</td></tr></table>
<p>La -s de tercera persona es el error más común de los hispanohablantes: <i>He work</i> ✗ → <b>He works</b> ✓.</p>`,
x:["She ___ up at 7 every day.|gets|get|getting","I ___ coffee in the morning.|drink|drinks|drinking","My brother ___ TV at night.|watches|watch|watchs","He ___ English at school.|studies|studys|study","We ___ to work by bus.|go|goes|going","Maria ___ two cats.|has|have|haves"],
v:"wake up=despertarse|get up=levantarse|have breakfast=desayunar|take a shower=ducharse|go to work=ir a trabajar|start=empezar|finish=terminar|have lunch=almorzar|come back=volver|cook=cocinar|watch TV=mirar televisión|go to bed=acostarse|every day=todos los días|morning=la mañana|night=la noche",
s:"I get up at seven.=Me levanto a las siete.|She works in an office.=Ella trabaja en una oficina.|He goes to bed late.=Él se acuesta tarde.|We have lunch at one.=Almorzamos a la una.|My father cooks every day.=Mi padre cocina todos los días.",
r:{t:"Mark is a nurse. He gets up at six o'clock every day. He takes a shower and has breakfast. He goes to the hospital by bike. He finishes work at three. In the evening, he cooks dinner and watches TV. He goes to bed at ten.",q:["What is Mark's job?|nurse|doctor|teacher","How does he go to work?|by bike|by bus|by car","When does he go to bed?|at ten|at six|at three"]},
p:"La -s final suena <b>s</b> (<i>works</i>), <b>z</b> (<i>plays</i>) o <b>iz</b> (<i>watches</i>). ¡No la omitas al hablar!"},

{t:"Gustos y hobbies", g:"Presente simple: negativo y preguntas",
e:`<p><b>Negativo:</b> don't / doesn't + verbo base: <i>I don't like</i>, <i>She doesn't like</i> (el verbo pierde la -s).</p>
<p><b>Preguntas:</b> Do / Does + sujeto + verbo: <i>Do you like pizza?</i> <i>Does he play tennis?</i></p>
<p><b>Respuestas cortas:</b> Yes, I do. / No, she doesn't.</p>
<p>Después de <b>like, love, hate</b> se suele usar -ing: <i>I love dancing</i>.</p>`,
x:["She ___ like coffee.|doesn't|don't|isn't","___ you play the guitar?|Do|Does|Are","Does he ___ football?|play|plays|playing","They ___ watch TV.|don't|doesn't|aren't","Where ___ your sister live?|does|do|is","I love ___ to music.|listening|listen|listens"],
v:"like=gustar|love=amar, encantar|hate=odiar|play=jugar, tocar (instrumento)|music=música|sport=deporte|read=leer|dance=bailar|sing=cantar|swim=nadar|travel=viajar|draw=dibujar|movie=película|game=juego|free time=tiempo libre",
s:"I don't like coffee.=No me gusta el café.|Do you play football?=¿Jugás al fútbol?|She doesn't watch TV.=Ella no mira televisión.|What do you do in your free time?=¿Qué hacés en tu tiempo libre?|He loves reading books.=A él le encanta leer libros.",
r:{t:"Interviewer: What do you do in your free time, Jake? Jake: I play the guitar and I love swimming. Interviewer: Do you like football? Jake: No, I don't. I hate it! But my sister loves it. She plays every Saturday. Interviewer: Does she play the guitar too? Jake: No, she doesn't. She sings.",q:["Does Jake like football?|No, he doesn't.|Yes, he does.|Yes, he is.","When does his sister play football?|every Saturday|every day|on Sundays","What does his sister do?|She sings.|She plays the guitar.|She swims."]},
p:"En el habla rápida <i>do you</i> suena como \"diu\" o \"dya\": <i>Do you like it?</i> ≈ \"dyu laik it\"."},

{t:"La hora y el calendario", g:"Preposiciones de tiempo: in, on, at",
e:`<table><tr><th>Preposición</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>at</td><td>horas y momentos</td><td>at 5 o'clock, at night, at noon</td></tr>
<tr><td>on</td><td>días y fechas</td><td>on Monday, on July 9th</td></tr>
<tr><td>in</td><td>meses, años, estaciones, partes del día</td><td>in May, in 2025, in summer, in the morning</td></tr></table>
<p><b>La hora:</b> It's three o'clock (3:00), half past three (3:30), quarter past three (3:15), quarter to four (3:45), ten to six (5:50).</p>
<p>Días y meses llevan <b>mayúscula</b>: Monday, June.</p>`,
x:["I have a class ___ Monday.|on|in|at","My birthday is ___ March.|in|on|at","The film starts ___ 8 o'clock.|at|in|on","We go to the beach ___ summer.|in|on|at","I read ___ night.|at|in|on","She was born ___ 1998.|in|on|at"],
v:"Monday=lunes|Tuesday=martes|Wednesday=miércoles|Thursday=jueves|Friday=viernes|Saturday=sábado|Sunday=domingo|weekend=fin de semana|month=mes|year=año|today=hoy|tomorrow=mañana (el día siguiente)|yesterday=ayer|half past=y media|quarter to=menos cuarto",
s:"What time is it?=¿Qué hora es?|It's half past seven.=Son las siete y media.|I work on Saturdays.=Trabajo los sábados.|My birthday is in June.=Mi cumpleaños es en junio.|See you tomorrow!=¡Nos vemos mañana!",
r:{t:"Anna's week is very busy. On Monday and Wednesday she has English classes at six o'clock. On Tuesday she goes to the gym in the morning. On Friday night she meets her friends. At the weekend she relaxes. Her favourite month is December because her birthday is on December 20th.",q:["When does Anna have English classes?|on Monday and Wednesday|on Tuesday|on Friday","When does she go to the gym?|on Tuesday morning|on Friday night|at the weekend","When is her birthday?|December 20th|December 2nd|November 20th"]},
p:"<i>Wednesday</i> se pronuncia \"uénsdei\": la primera d no suena."},

{t:"La casa", g:"There is / there are y preposiciones de lugar",
e:`<p><b>There is</b> = hay (singular). <b>There are</b> = hay (plural).</p>
<p>Negativo: <i>There isn't a garden. There aren't any chairs.</i> Pregunta: <i>Is there a bathroom? Are there any shops?</i></p>
<table><tr><th>Preposición</th><th>Significado</th></tr><tr><td>in</td><td>dentro de</td></tr><tr><td>on</td><td>sobre</td></tr><tr><td>under</td><td>debajo de</td></tr><tr><td>next to</td><td>al lado de</td></tr><tr><td>between</td><td>entre</td></tr><tr><td>behind</td><td>detrás de</td></tr><tr><td>in front of</td><td>delante de</td></tr><tr><td>opposite</td><td>enfrente de</td></tr></table>`,
x:["___ a sofa in the living room.|There is|There are|It is","___ two bedrooms in my flat.|There are|There is|They are","___ there a garden?|Is|Are|Does","The cat is ___ the table. (debajo)|under|on|between","There aren't ___ chairs in the kitchen.|any|some|a","The bank is ___ the café and the shop.|between|next|behind"],
v:"house=casa|apartment=departamento|kitchen=cocina|bedroom=dormitorio|bathroom=baño|living room=living, sala|garden=jardín|bed=cama|sofa=sillón|fridge=heladera|under=debajo de|next to=al lado de|behind=detrás de|in front of=delante de|between=entre",
s:"There is a bed in my room.=Hay una cama en mi habitación.|There are three chairs.=Hay tres sillas.|Is there a bathroom?=¿Hay un baño?|The keys are on the table.=Las llaves están sobre la mesa.|The dog is behind the door.=El perro está detrás de la puerta.",
r:{t:"Welcome to my apartment! It's small but nice. There is a living room with a big sofa and a TV. The kitchen is next to the living room. There are two bedrooms and one bathroom. There isn't a garden, but there is a small balcony. My cat sleeps under my bed.",q:["How many bedrooms are there?|two|one|three","Is there a garden?|No, there isn't.|Yes, there is.|Yes, there are.","Where does the cat sleep?|under the bed|on the sofa|on the balcony"]},
p:"La <b>r</b> inglesa no vibra: la lengua se curva hacia atrás sin tocar el paladar. <i>There are</i> se une: \"dér ar\"."},

{t:"Habilidades", g:"Can / can't e imperativos",
e:`<p><b>can</b> + verbo base = poder / saber hacer algo. No lleva -s ni "to": <i>She can swim</i> (no "cans", no "can to").</p>
<p>Negativo: <b>can't</b> (cannot). Pregunta: <i>Can you help me?</i></p>
<p><b>Imperativo:</b> el verbo solo: <i>Open the door.</i> Negativo: <i>Don't touch!</i> Para proponer: <b>Let's</b> + verbo: <i>Let's go!</i> (¡Vamos!).</p>`,
x:["She ___ speak three languages.|can|cans|can to","Can you ___ a car?|drive|to drive|drives","I ___ swim. I never learned.|can't|don't|am not","___ I open the window?|Can|Do|Am","___ touch that! It's hot!|Don't|Not|No","___ go to the cinema tonight!|Let's|Let|Lets us"],
v:"can=poder, saber|drive=manejar|ride a bike=andar en bicicleta|speak=hablar|help=ayudar|open=abrir|close=cerrar|run=correr|jump=saltar|climb=escalar, trepar|paint=pintar|write=escribir|listen=escuchar|understand=entender|repeat=repetir",
s:"I can speak English.=Puedo hablar inglés.|Can you help me?=¿Me podés ayudar?|He can't drive.=Él no sabe manejar.|Open the window, please.=Abrí la ventana, por favor.|Don't worry.=No te preocupes.",
r:{t:"Hi, I'm Mia. I can speak Spanish and English, and I can play the piano. I can't drive yet, but I can ride a bike very well. My brother can cook amazing pizza, but he can't swim. Can you swim?",q:["What instrument can Mia play?|the piano|the guitar|the violin","Can Mia drive?|No, she can't.|Yes, she can.|Yes, she does.","What can't her brother do?|swim|cook|ride a bike"]},
p:"<i>can</i> en afirmativa es débil y corta (\"kən\"); <i>can't</i> es fuerte y larga (\"kánt\" en EE.UU., \"kaant\" en UK). Así las distinguís al escuchar."}
]});

LEVELS.push({
id:"A2", name:"Básico", desc:"Pasado, futuro, comparaciones y situaciones cotidianas.", color:"#008f8c",
units:[
{t:"Ahora mismo", g:"Presente continuo",
e:`<p><b>am / is / are + verbo-ing</b> para acciones que pasan <b>ahora</b> o planes cercanos.</p>
<p><i>I'm working. She's sleeping. Are you listening? They aren't playing.</i></p>
<table><tr><th>Regla</th><th>Ejemplo</th></tr><tr><td>e final se cae</td><td>make → making</td></tr><tr><td>CVC corto: se duplica</td><td>swim → swimming</td></tr><tr><td>ie → y</td><td>lie → lying</td></tr></table>
<p>Los <b>verbos de estado</b> no van en continuo: like, love, know, want, need, believe, understand. <i>I know</i> (no "I'm knowing").</p>`,
x:["Look! It ___.|is raining|rains|raining","I ___ a book right now.|am reading|read|reading","They ___ TV at the moment.|aren't watching|don't watching|not watch","What ___ you doing?|are|do|is","She is ___ in the pool.|swimming|swiming|swim","I ___ the answer.|know|am knowing|knowing"],
v:"weather=clima, tiempo|rain=lluvia, llover|snow=nieve, nevar|sunny=soleado|cloudy=nublado|windy=ventoso|cold=frío|hot=caluroso|wear=llevar puesto|jacket=campera|shoes=zapatos|dress=vestido|shirt=camisa|trousers=pantalones|right now=ahora mismo",
s:"I am wearing a jacket.=Tengo puesta una campera.|It is raining today.=Hoy está lloviendo.|What are you doing?=¿Qué estás haciendo?|She isn't working now.=Ella no está trabajando ahora.|We are waiting for the bus.=Estamos esperando el colectivo.",
r:{t:"Hi Mum! I'm writing from the hotel. It's cold and it's snowing outside, so I'm wearing my big jacket. Dad is sleeping and Lucy is reading a book. We're having a great time. Tomorrow we're visiting the old castle. Love, Ben.",q:["What is the weather like?|cold and snowy|hot and sunny|windy and rainy","What is Lucy doing?|reading a book|sleeping|writing","What are they doing tomorrow?|visiting a castle|going home|skiing"]},
p:"En <b>-ing</b> la g casi no suena: es una n nasal, como la n de \"tango\" sin pronunciar la g."},

{t:"Hábitos vs. ahora", g:"Presente simple vs. continuo y frecuencia",
e:`<p><b>Simple</b> = rutina: <i>I usually walk to work.</i> <b>Continuo</b> = ahora o temporal: <i>Today I'm taking the bus.</i></p>
<table><tr><th>Adverbio</th><th>Frecuencia</th></tr><tr><td>always</td><td>100 %</td></tr><tr><td>usually</td><td>90 %</td></tr><tr><td>often</td><td>70 %</td></tr><tr><td>sometimes</td><td>50 %</td></tr><tr><td>rarely</td><td>10 %</td></tr><tr><td>never</td><td>0 %</td></tr></table>
<p><b>Posición:</b> antes del verbo principal (<i>I often go</i>) pero después de to be (<i>She is always late</i>).</p>`,
x:["He usually ___ tea, but today he's drinking coffee.|drinks|is drinking|drink","She ___ late.|is always|always is|always are","I ___ to the gym on Mondays.|go|am going|going","Be quiet! The baby ___.|is sleeping|sleeps|sleep","We ___ eat meat. We're vegetarians.|never|always|often","How often ___ you go out?|do|are|does"],
v:"always=siempre|usually=normalmente|often=a menudo|sometimes=a veces|rarely=casi nunca|never=nunca|once a week=una vez por semana|twice=dos veces|these days=estos días|at the moment=en este momento|busy=ocupado|late=tarde|early=temprano|habit=hábito|routine=rutina",
s:"I usually walk to work.=Normalmente camino al trabajo.|She is always late.=Ella siempre llega tarde.|Today I am taking the bus.=Hoy me tomo el colectivo.|We sometimes eat out.=A veces comemos afuera.|How often do you exercise?=¿Con qué frecuencia hacés ejercicio?",
r:{t:"Carlos works in a bank. He usually starts work at nine and he never works on Sundays. He often goes running after work. But this month is different: he is studying for an important exam, so he is staying at home every evening and he isn't running at all.",q:["When does Carlos usually start work?|at nine|at eight|at ten","What does he often do after work?|He goes running.|He studies.|He works.","Why is this month different?|He is studying for an exam.|He is on holiday.|He is ill."]},
p:"<i>often</i> se puede decir \"ófen\" (t muda) u \"óften\". Las dos son correctas."},

{t:"Comida y compras", g:"Contables e incontables: some, any, much, many",
e:`<p><b>Contables</b> (se pueden contar): an apple, two apples. <b>Incontables</b>: water, rice, bread, money, information.</p>
<table><tr><th></th><th>Contables</th><th>Incontables</th></tr><tr><td>Afirmativo</td><td>some / a lot of / a few</td><td>some / a lot of / a little</td></tr><tr><td>Negativo y pregunta</td><td>any / many</td><td>any / much</td></tr><tr><td>Cantidad</td><td>How many?</td><td>How much?</td></tr></table>
<p>Para <b>ofrecer o pedir</b> se usa some en preguntas: <i>Would you like some tea?</i></p>`,
x:["How ___ eggs do we need?|many|much|lot","There isn't ___ milk.|any|some|many","I'd like ___ water, please.|some|any|many","We don't have ___ time.|much|many|a few","She has ___ friends in London.|a lot of|much|a little","How ___ does it cost?|much|many|lot"],
v:"bread=pan|cheese=queso|meat=carne|chicken=pollo|fish=pescado|rice=arroz|egg=huevo|vegetables=verduras|fruit=fruta|milk=leche|sugar=azúcar|salt=sal|butter=manteca|price=precio|cheap=barato|expensive=caro",
s:"How much is this?=¿Cuánto cuesta esto?|We need some eggs.=Necesitamos unos huevos.|There isn't any bread.=No hay pan.|I don't eat much meat.=No como mucha carne.|Would you like some coffee?=¿Querés café?",
r:{t:"Waiter: Good evening. Are you ready to order? Customer: Yes. I'd like the chicken with rice, please. Waiter: Would you like any vegetables? Customer: Yes, some salad, please. Not too much salt. Waiter: And to drink? Customer: Just some water. How much is the chocolate cake? Waiter: It's five pounds.",q:["What does the customer order?|chicken with rice|fish and chips|a pizza","What does the customer want to drink?|water|milk|coffee","How much is the chocolate cake?|five pounds|fifteen pounds|four pounds"]},
p:"<i>vegetables</i> tiene tres sílabas: \"VÉCH-ta-bols\". <i>comfortable</i>: \"CÁMF-ta-bol\"."},

{t:"En la ciudad", g:"Pasado de to be: was / were",
e:`<table><tr><th>Sujeto</th><th>Afirmativo</th><th>Negativo</th></tr><tr><td>I / he / she / it</td><td>was</td><td>wasn't</td></tr><tr><td>you / we / they</td><td>were</td><td>weren't</td></tr></table>
<p>Pregunta: <i>Were you at home? Was it good?</i> Respuestas: Yes, I was. / No, it wasn't.</p>
<p><b>There was / there were</b> = había. Expresiones de pasado: yesterday, last night, last week, two days <b>ago</b> (hace dos días).</p>`,
x:["I ___ at home yesterday.|was|were|am","They ___ at the party.|weren't|wasn't|didn't","___ you tired last night?|Were|Was|Did","There ___ many people at the museum.|were|was|are","The film ___ really good.|was|were|is being","Where ___ she two hours ago?|was|were|did"],
v:"town=pueblo|street=calle|square=plaza|bank=banco|post office=correo|museum=museo|library=biblioteca|church=iglesia|bridge=puente|market=mercado|station=estación|corner=esquina|ago=hace (tiempo)|last week=la semana pasada|neighbourhood=barrio",
s:"I was at the library yesterday.=Ayer estuve en la biblioteca.|Were you at home last night?=¿Estuviste en casa anoche?|There was a big market.=Había un mercado grande.|The museum wasn't open.=El museo no estaba abierto.|We were in London two years ago.=Estuvimos en Londres hace dos años.",
r:{t:"Last summer I was in Edinburgh with my friend Kate. The city was beautiful but the weather wasn't very good. There were lots of tourists in the old town. The castle was amazing, and the museums were free! We were there for five days.",q:["Who was with the writer?|Kate|Kevin|nobody","How was the weather?|not very good|very hot|perfect","How long were they there?|five days|two weeks|one day"]},
p:"<i>was</i> y <i>were</i> son débiles dentro de la oración (\"wəz\", \"wə\") y fuertes solo al final o con énfasis: <i>Yes, I WAS.</i>"},

{t:"El fin de semana pasado", g:"Pasado simple: verbos regulares",
e:`<p>Verbo + <b>-ed</b>, igual para todas las personas: <i>I worked, she played, they studied.</i></p>
<table><tr><th>Ortografía</th><th>Ejemplo</th></tr><tr><td>termina en e: +d</td><td>live → lived</td></tr><tr><td>consonante + y → ied</td><td>study → studied</td></tr><tr><td>CVC corto: duplica</td><td>stop → stopped</td></tr></table>
<p><b>Pronunciación:</b> /t/ después de sonidos sordos (<i>worked</i> = \"workt\"), /d/ después de sonoros (<i>played</i> = \"pleid\"), /id/ solo después de t o d (<i>wanted</i> = \"wóntid\").</p>`,
x:["Yesterday I ___ my grandmother.|visited|visit|visiting","She ___ English for two years.|studied|studyed|studies","We ___ a film last night.|watched|watch|watches","The bus ___ at the station.|stopped|stoped|stops","They ___ in Rome in 2019.|lived|liveed|live","He ___ the door and left.|opened|open|opend"],
v:"visit=visitar|stay=quedarse|walk=caminar|talk=hablar, charlar|call=llamar|clean=limpiar|wash=lavar|try=intentar, probar|enjoy=disfrutar|decide=decidir|arrive=llegar|plan=planear|move=mudarse, mover|answer=responder|ask=preguntar, pedir|last weekend=el fin de semana pasado",
s:"I called my mother yesterday.=Ayer llamé a mi madre.|We watched a great movie.=Vimos una gran película.|She cleaned the house.=Ella limpió la casa.|They arrived late.=Ellos llegaron tarde.|I enjoyed the party.=Disfruté la fiesta.",
r:{t:"Last weekend was fun. On Saturday morning I cleaned my apartment and washed my clothes. In the afternoon I walked to the park and talked with my neighbour. In the evening, my friends visited me and we cooked pasta together. On Sunday I stayed in bed and watched three films!",q:["What did the writer do on Saturday morning?|cleaned the apartment|walked to the park|watched films","Who did they talk with in the park?|a neighbour|a friend|their mother","What did they cook?|pasta|pizza|chicken"]},
p:"Nunca digas \"work-ed\": <i>worked</i> es una sola sílaba (\"workt\"). Solo agregás sílaba si el verbo termina en t o d: <i>wanted, needed</i>."},

{t:"Historias del pasado", g:"Pasado simple: irregulares, negativo y preguntas",
e:`<p>Muchos verbos comunes son <b>irregulares</b>: go → went, have → had, see → saw, make → made, eat → ate, buy → bought, get → got, take → took, come → came, write → wrote, know → knew, think → thought, say → said, give → gave, find → found. (Mirá la lista completa en <b>Diccionario → Verbos irregulares</b>.)</p>
<p><b>Negativo:</b> didn't + verbo base: <i>I didn't go</i> (no "didn't went").</p>
<p><b>Pregunta:</b> Did + sujeto + verbo base: <i>Did you see it?</i> — Yes, I did. / No, I didn't.</p>`,
x:["We ___ to Brazil last year.|went|goed|go","Did you ___ the match?|see|saw|seen","She ___ a new phone.|bought|buyed|buy","I ___ breakfast this morning.|didn't have|didn't had|haven't","What ___ you do yesterday?|did|do|were","He ___ me a present.|gave|gived|give"],
v:"went=fue (go)|had=tuvo (have)|saw=vio (see)|made=hizo (make)|ate=comió (eat)|bought=compró (buy)|got=consiguió, recibió (get)|took=tomó, llevó (take)|came=vino (come)|wrote=escribió (write)|knew=sabía (know)|thought=pensó (think)|said=dijo (say)|gave=dio (give)|found=encontró (find)|lost=perdió (lose)",
s:"I went to the beach last summer.=Fui a la playa el verano pasado.|Did you eat breakfast?=¿Desayunaste?|She didn't come to the party.=Ella no vino a la fiesta.|We saw a great show.=Vimos un gran espectáculo.|He lost his keys.=Él perdió sus llaves.",
r:{t:"Last Friday, I had a strange day. I woke up late and I didn't have time for breakfast. I took a taxi to work, but I left my wallet in the taxi! Luckily, the driver found it and came back to my office. I gave him a big thank-you and bought him a coffee.",q:["Why didn't the writer have breakfast?|He woke up late.|He wasn't hungry.|He forgot.","What did he leave in the taxi?|his wallet|his phone|his bag","What did he buy the driver?|a coffee|lunch|a present"]},
p:"En <i>bought, thought, caught</i> la \"gh\" no suena: \"bot\", \"zot\", \"cot\"."},

{t:"Comparaciones", g:"Comparativos y superlativos",
e:`<table><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr>
<tr><td>tall (corto)</td><td>taller than</td><td>the tallest</td></tr>
<tr><td>big (CVC)</td><td>bigger</td><td>the biggest</td></tr>
<tr><td>easy (-y)</td><td>easier</td><td>the easiest</td></tr>
<tr><td>expensive (largo)</td><td>more expensive</td><td>the most expensive</td></tr>
<tr><td>good</td><td>better</td><td>the best</td></tr>
<tr><td>bad</td><td>worse</td><td>the worst</td></tr>
<tr><td>far</td><td>further / farther</td><td>the furthest</td></tr></table>
<p><b>than</b> = que (en comparaciones). <b>as ... as</b> = tan ... como: <i>She's as tall as me.</i> <b>not as ... as</b> = no tan ... como.</p>`,
x:["My brother is ___ than me.|taller|more tall|tallest","This is the ___ day of my life!|best|better|goodest","Gold is ___ than silver.|more expensive|expensiver|most expensive","It's the ___ city in the world.|biggest|bigest|most big","Today is ___ than yesterday.|worse|badder|worst","She is as tall ___ her mother.|as|than|like"],
v:"tall=alto|short=bajo, corto|big=grande|small=pequeño|old=viejo|young=joven|fast=rápido|slow=lento|easy=fácil|difficult=difícil|beautiful=hermoso|ugly=feo|better=mejor|worse=peor|the best=el mejor|than=que (en comparaciones)",
s:"My city is bigger than yours.=Mi ciudad es más grande que la tuya.|This is the best pizza in town.=Esta es la mejor pizza de la ciudad.|English is easier than Chinese.=El inglés es más fácil que el chino.|She is the youngest in her family.=Ella es la más joven de su familia.|It's not as cold as yesterday.=No hace tanto frío como ayer.",
r:{t:"London or New York? Both cities are huge, but London is older. New York is more modern and its buildings are taller. London is rainier, but New York is colder in winter. Many people say New York is the most exciting city in the world, but for me, London is the best.",q:["Which city is older?|London|New York|They are the same age.","Which city is colder in winter?|New York|London|Neither","Which city does the writer prefer?|London|New York|Paris"]},
p:"<i>than</i> es débil: \"ðən\". <i>taller than me</i> ≈ \"tólər ðən mi\"."},

{t:"Viajes y planes", g:"Futuro: going to y will",
e:`<p><b>going to</b> + verbo: planes ya decididos (<i>I'm going to visit Peru</i>) y predicciones con evidencia (<i>Look at those clouds! It's going to rain</i>).</p>
<p><b>will</b> + verbo: decisiones en el momento (<i>I'll help you!</i>), promesas (<i>I'll call you</i>), ofrecimientos y opiniones sobre el futuro (<i>I think it will be fine</i>).</p>
<p>Negativo de will: <b>won't</b>. Para citas fijas también se usa el presente continuo: <i>I'm meeting Ana tomorrow</i>.</p>`,
x:["I've decided. I ___ study medicine.|am going to|will|going","Look at those clouds! It ___ rain.|is going to|will|goes to","The phone is ringing. I ___ answer it.|'ll|'m going to|going to","I promise I ___ tell anyone.|won't|don't|am not","I think she ___ like the present.|will|is going|go","What ___ you going to do this summer?|are|will|do"],
v:"trip=viaje|passport=pasaporte|ticket=boleto, pasaje|luggage=equipaje|airport=aeropuerto|flight=vuelo|book a room=reservar una habitación|beach=playa|mountain=montaña|abroad=en el extranjero|holiday=vacaciones|suitcase=valija|map=mapa|guide=guía|leave=irse, partir",
s:"I'm going to visit my aunt.=Voy a visitar a mi tía.|I'll call you later.=Te llamo más tarde.|It's going to rain.=Va a llover.|We are going to travel abroad.=Vamos a viajar al extranjero.|I won't forget.=No me voy a olvidar.",
r:{t:"Next month, my family is going to travel to Peru. We're going to fly to Lima and then take a bus to Cusco. We booked a small hotel near the main square. My dad is going to climb Machu Picchu, but I think it will be too difficult for me. I'll probably stay in the town and visit the markets.",q:["Where is the family going?|Peru|Mexico|Chile","How are they going to get to Cusco?|by bus|by plane|by train","What will the writer probably do?|visit the markets|climb Machu Picchu|stay in Lima"]},
p:"En el habla informal <i>going to</i> suena <b>gonna</b>: <i>I'm gonna go</i>. Entendelo al escuchar, pero escribí \"going to\"."}
]});

// Contenido del curso, en orden. La posición de una lección es su número: agrega lecciones solo al final.
// w: palabras nuevas [inglés, español, frase, frase en español]. El inglés es el nombre de la palabra en el repaso: no lo cambies.
// c: cuento o diálogo [inglés, español], un renglón por persona.  q: preguntas [pregunta, correcta, otra, otra].
// m: frase modelo [inglés, español, comienzo que debe usar, qué se pide].
// Regla: las frases y los cuentos usan solo palabras de esa lección o de las anteriores, y los nombres de NOMBRES.
const NOMBRES=["Leo","Mia","Sam","Ana","Max","Bolivia","Peru"];
const ETAPAS=[
 {t:"Primeras frases",desde:1,hasta:10,meta:"Saludar, presentarte y pedir ayuda"},
 {t:"Yo y mi mundo",desde:11,hasta:20,meta:"Describir a tu familia, tu casa y tus cosas",sigue:true},
 {t:"Mi día",meta:"Contar tu rutina y hacer preguntas"},
 {t:"Ayer y mañana",meta:"Contar qué hiciste y qué vas a hacer"},
 {t:"Contar y comparar",meta:"Leer un cuento nuevo y contarlo con tus palabras"}
];
// Regla corta que se ve al empezar una semana. La clave es el número de la lección.
const REGLAS={
 11:{t:"am, is, are",e:"\"Ser\" y \"estar\" se dicen igual en inglés. La palabra cambia según la persona.",c:[["I am","yo soy / estoy"],["you are","tú eres / estás"],["he is, she is","él es, ella es / está"],["we are, they are","nosotros somos, ellos son / están"]]},
 16:{t:"my, your, his, her",e:"Estas palabras dicen de quién es algo. En español \"su\" puede ser de él o de ella; en inglés se distingue.",c:[["my book","mi libro"],["your book","tu libro"],["his book","su libro (de él)"],["her book","su libro (de ella)"]]}
};
// Preguntas para conversar el sábado, una lista por semana.
const CHARLAS=[
 ["What is your name?","How are you?","Where are you from?"],
 ["Do you like music?","Do you have a dog?","Where do you live?"],
 ["Are you tired today?","Where is your book?","Is your room big?"],
 ["Who is in your family?","Do you want bread?","What is on your table?"]
];
const LECCIONES=[
 {w:[["hello","hola","Hello, Mia!","¡Hola, Mia!"],["I am","yo soy / yo estoy","I am Leo.","Yo soy Leo."],["my name is","me llamo","My name is Ana.","Me llamo Ana."],["yes","sí","Yes, I am Leo.","Sí, soy Leo."],["no","no (respuesta)","No. I am Mia.","No. Yo soy Mia."]],
  c:[["Hello! Sam?","¡Hola! ¿Sam?"],["No. My name is Leo.","No. Me llamo Leo."],["Mia?","¿Mia?"],["Yes, I am Mia. Hello, Leo!","Sí, soy Mia. ¡Hola, Leo!"]],
  q:[["¿Cómo se llama el niño?","Leo","Sam","Max"],["¿Está Sam en la conversación?","No","Sí","Llega al final"],["¿Qué dice Mia al final?","Hola, Leo","Adiós, Leo","Gracias, Leo"]],
  m:["My name is Leo.","Me llamo Leo.","My name is","Di y escribe cómo te llamas. Puedes usar un apodo."]},
 {w:[["good morning","buenos días","Good morning, Leo!","¡Buenos días, Leo!"],["how are you","cómo estás","How are you, Mia?","¿Cómo estás, Mia?"],["fine","bien","I am fine.","Estoy bien."],["and","y","Leo and Mia","Leo y Mia"],["thank you","gracias","Fine, thank you.","Bien, gracias."]],
  c:[["Good morning, Mia. How are you?","Buenos días, Mia. ¿Cómo estás?"],["Fine, thank you. And you?","Bien, gracias. ¿Y tú?"],["I am fine.","Estoy bien."]],
  q:[["¿En qué parte del día hablan?","En la mañana","En la tarde","En la noche"],["¿Cómo está Mia?","Bien","Cansada","Triste"],["¿Qué hace Mia después de responder?","Pregunta \"¿y tú?\"","Se despide","Dice su nombre"]],
  m:["I am fine, thank you.","Estoy bien, gracias.","I am","Responde: How are you?"]},
 {w:[["what","qué / cuál","What is your name?","¿Cuál es tu nombre?"],["your","tu","Your name is Leo.","Tu nombre es Leo."],["this","este / esta / esto","This is Mia.","Esta es Mia."],["friend","amigo / amiga","This is my friend.","Este es mi amigo."],["bye","adiós","Bye, Leo!","¡Adiós, Leo!"]],
  c:[["What is your name?","¿Cómo te llamas?"],["My name is Leo. This is my friend, Mia.","Me llamo Leo. Esta es mi amiga, Mia."],["Hello, Mia. Bye, Leo.","Hola, Mia. Adiós, Leo."]],
  q:[["¿Quién es Mia?","Una amiga de Leo","La mamá de Leo","La maestra de Leo"],["¿Qué le preguntan a Leo?","Su nombre","Su edad","Su país"],["¿De quién se despiden al final?","De Leo","De Mia","De Sam"]],
  m:["This is my friend, Mia.","Esta es mi amiga, Mia.","This is my friend","Presenta a un amigo o amiga. Usa solo su primer nombre o un apodo."]},
 {w:[["where","dónde","Where are you?","¿Dónde estás?"],["from","de (lugar de origen)","I am from Bolivia.","Soy de Bolivia."],["he","él","He is my friend.","Él es mi amigo."],["she","ella","She is my friend.","Ella es mi amiga."],["too","también","I am fine too.","Yo también estoy bien."]],
  c:[["Where are you from?","¿De dónde eres?"],["I am from Bolivia. This is Mia. She is from Peru.","Soy de Bolivia. Esta es Mia. Ella es de Perú."],["And Leo?","¿Y Leo?"],["He is from Bolivia too.","Él también es de Bolivia."]],
  q:[["¿De dónde es Mia?","De Perú","De Bolivia","No lo dice"],["¿De dónde es Leo?","De Bolivia","De Perú","No lo dice"],["¿Cuántas personas de Bolivia hay en el diálogo?","Dos","Una","Ninguna"]],
  m:["I am from Bolivia.","Soy de Bolivia.","I am from","Di y escribe de qué país eres."]},
 {w:[["help","ayuda / ayudar","Help, please!","¡Ayuda, por favor!"],["please","por favor","Your name, please?","¿Tu nombre, por favor?"],["sorry","perdón / lo siento","Sorry, what is this?","Perdón, ¿qué es esto?"],["repeat","repetir","Repeat your name, please.","Repite tu nombre, por favor."],["slowly","despacio","Repeat slowly, please.","Repite despacio, por favor."]],
  c:[["Help, please!","¡Ayuda, por favor!"],["Hello. How are you?","Hola. ¿Cómo estás?"],["Sorry. Repeat, please. Slowly.","Perdón. Repite, por favor. Despacio."],["How are you?","¿Cómo estás?"],["I am fine, thank you.","Estoy bien, gracias."]],
  q:[["¿Qué pide primero la persona?","Ayuda","Comida","Un nombre"],["¿Cómo quiere que le repitan?","Despacio","Rápido","En español"],["¿Entiende la segunda vez?","Sí, y responde","No, y se va","No, y pide otra vez"]],
  m:["Repeat slowly, please.","Repite despacio, por favor.","Repeat","Pide que te repitan algo con amabilidad."]},
 {w:[["have","tener","I have a friend.","Tengo un amigo."],["a","un / una","She is a friend.","Ella es una amiga."],["dog","perro","My dog is Max.","Mi perro es Max."],["old","viejo","My dog is old.","Mi perro es viejo."],["not","no (para negar)","I am not Leo.","No soy Leo."]],
  c:[["I have a dog. My dog is Max.","Tengo un perro. Mi perro es Max."],["Is Max old?","¿Max es viejo?"],["No. He is not old.","No. No es viejo."]],
  q:[["¿Quién es Max?","Un perro","Un amigo","Un maestro"],["¿Max es viejo?","No","Sí","No lo dice"],["¿De quién es Max?","De quien habla primero","De un vecino","De la escuela"]],
  m:["I have a dog.","Tengo un perro.","I have a","Di algo que tienes. Si te falta una palabra, pregúntala."]},
 {w:[["do","(palabra que abre una pregunta)","Do you have a dog?","¿Tienes un perro?"],["don't","no (antes de una acción)","I don't have a dog.","No tengo un perro."],["understand","entender","I don't understand.","No entiendo."],["say","decir","Say hello, please.","Di hola, por favor."],["in English","en inglés","My name in English","Mi nombre en inglés"]],
  c:[["I don't understand. How do you say «perro» in English?","No entiendo. ¿Cómo se dice «perro» en inglés?"],["Dog.","Dog (perro)."],["Thank you. I have a dog.","Gracias. Tengo un perro."]],
  q:[["¿Qué palabra quería saber?","Perro","Gato","Casa"],["¿Para qué sirve \"How do you say…?\"","Para preguntar cómo se dice algo","Para saludar","Para despedirse"],["¿Qué tiene la persona?","Un perro","Un libro","Una casa"]],
  m:["How do you say «perro» in English?","¿Cómo se dice «perro» en inglés?","How do you say","Pregunta cómo se dice una palabra que quieras saber."]},
 {w:[["like","gustar","I like my dog.","Me gusta mi perro."],["music","música","I like music.","Me gusta la música."],["food","comida","I like this food.","Me gusta esta comida."],["school","escuela","This is my school.","Esta es mi escuela."],["very","muy","He is very old.","Él es muy viejo."]],
  c:[["Do you like music?","¿Te gusta la música?"],["Yes. I like music and food.","Sí. Me gustan la música y la comida."],["I like my school too. My school is very good.","También me gusta mi escuela. Mi escuela es muy buena."]],
  q:[["¿Qué le gusta a la segunda persona?","La música y la comida","Los perros","Solo la escuela"],["¿Cómo es la escuela?","Muy buena","Muy vieja","Muy grande"],["¿Qué pregunta la primera persona?","Si le gusta la música","Cómo se llama","De dónde es"]],
  m:["I like music.","Me gusta la música.","I like","Escribe algo que te gusta. Después di otras dos cosas en voz alta."]},
 {w:[["live","vivir","I live in Bolivia.","Vivo en Bolivia."],["house","casa","This is my house.","Esta es mi casa."],["big","grande","My dog is big.","Mi perro es grande."],["here","aquí","My school is here.","Mi escuela está aquí."],["with","con","I am with my friend.","Estoy con mi amigo."]],
  c:[["Where do you live?","¿Dónde vives?"],["I live in Bolivia. I live here, with my dog.","Vivo en Bolivia. Vivo aquí, con mi perro."],["My house is not big.","Mi casa no es grande."]],
  q:[["¿Con quién vive?","Con su perro","Con su amiga","Con Sam"],["¿Cómo es su casa?","No es grande","Es muy grande","Es muy vieja"],["¿En qué país vive?","En Bolivia","En Perú","No lo dice"]],
  m:["I live with my dog.","Vivo con mi perro.","I live","Di con quién vives. No escribas tu dirección."]},
 {w:[["can","poder","I can help.","Puedo ayudar."],["see","ver","I see a dog.","Veo un perro."],["today","hoy","I am fine today.","Hoy estoy bien."],["tomorrow","mañana (el día siguiente)","I can help tomorrow.","Puedo ayudar mañana."],["nice","amable","She is very nice.","Ella es muy amable."]],
  c:[["Can you help today?","¿Puedes ayudar hoy?"],["Sorry, not today. I can help tomorrow.","Lo siento, hoy no. Puedo ayudar mañana."],["Thank you. You are very nice. See you tomorrow.","Gracias. Eres muy amable. Nos vemos mañana."]],
  q:[["¿Cuándo puede ayudar?","Mañana","Hoy","Nunca"],["¿Cómo es la persona que ayuda?","Amable","Vieja","Grande"],["¿Qué significa \"See you tomorrow\"?","Nos vemos mañana","Ayúdame mañana","Buenos días"]],
  m:["I can help tomorrow.","Puedo ayudar mañana.","I can","Di algo que puedes hacer."]},
 {w:[["family","familia","I like my family.","Me gusta mi familia."],["mother","madre / mamá","My mother is nice.","Mi mamá es amable."],["happy","feliz","I am very happy.","Estoy muy feliz."],["we","nosotros / nosotras","We live here.","Vivimos aquí."]],
  c:[["This is my mother. She is happy.","Esta es mi mamá. Ella está feliz."],["I am happy too.","Yo también estoy feliz."],["We are a happy family.","Somos una familia feliz."]],
  q:[["¿A quién presenta?","A su mamá","A su amiga","A su perro"],["¿Cómo está la mamá?","Feliz","Enferma","No lo dice"],["¿Quién más está feliz?","La persona que habla","El perro","La maestra"]],
  m:["My mother is happy.","Mi mamá está feliz.","My","Escribe cómo es o cómo está alguien de tu familia."]},
 {w:[["the","el / la / los / las","The dog is big.","El perro es grande."],["man","hombre","He is a nice man.","Es un hombre amable."],["tired","cansado","I am tired today.","Hoy estoy cansado."],["now","ahora","I can help now.","Puedo ayudar ahora."]],
  c:[["This is my friend Sam. He is a big man.","Este es mi amigo Sam. Es un hombre grande."],["The man is tired now.","El hombre está cansado ahora."],["The dog is tired too.","El perro también está cansado."]],
  q:[["¿Quién es Sam?","Un amigo","Un perro","Un niño pequeño"],["¿Cómo está Sam ahora?","Cansado","Feliz","Bien"],["¿Quién más está cansado?","El perro","La mamá","Leo"]],
  m:["I am tired now.","Estoy cansado ahora.","I am","Di cómo estás ahora."]},
 {w:[["father","padre / papá","My father is nice.","Mi papá es amable."],["at","en (un lugar)","I am at school.","Estoy en la escuela."],["work","trabajo","She is at work.","Ella está en el trabajo."],["but","pero","He is old, but he is happy.","Es viejo, pero está feliz."]],
  c:[["My father is at work. He is tired, but he is happy.","Mi papá está en el trabajo. Está cansado, pero feliz."],["My mother is at work too.","Mi mamá también está en el trabajo."]],
  q:[["¿Dónde está el papá?","En el trabajo","En casa","En la escuela"],["¿Cómo está el papá?","Cansado, pero feliz","Cansado y triste","Feliz y descansado"],["¿Dónde está la mamá?","También en el trabajo","En casa","No lo dice"]],
  m:["I am tired, but I am happy.","Estoy cansado, pero feliz.","I am","Une dos ideas con but."]},
 {w:[["book","libro","I have a book.","Tengo un libro."],["table","mesa","The table is big.","La mesa es grande."],["on","sobre / encima de","The food is on the table.","La comida está sobre la mesa."],["new","nuevo","I have a new friend.","Tengo un amigo nuevo."]],
  c:[["This is my new book.","Este es mi libro nuevo."],["The book is on the table.","El libro está sobre la mesa."],["I like my new book.","Me gusta mi libro nuevo."]],
  q:[["¿Dónde está el libro?","Sobre la mesa","En la escuela","Con el perro"],["¿Cómo es el libro?","Nuevo","Viejo","Grande"],["¿Le gusta el libro?","Sí","No","No lo dice"]],
  m:["My book is on the table.","Mi libro está sobre la mesa.","My","Di qué hay sobre tu mesa."]},
 {w:[["brother","hermano","My brother is at school.","Mi hermano está en la escuela."],["room","cuarto","This is my room.","Este es mi cuarto."],["they","ellos / ellas","They are happy.","Ellos están felices."],["young","joven / de poca edad","She is very young.","Ella es muy joven."]],
  c:[["My brother is young.","Mi hermano tiene poca edad."],["He is in my room with the dog.","Está en mi cuarto con el perro."],["They are on my new book!","¡Están encima de mi libro nuevo!"]],
  q:[["¿Dónde está el hermano?","En el cuarto de quien habla","En la escuela","En el trabajo"],["¿Con quién está?","Con el perro","Con su papá","Con Mia"],["¿Cuál es el problema?","Están encima del libro nuevo","El perro es viejo","El cuarto es muy grande"]],
  m:["They are in my room.","Ellos están en mi cuarto.","They are","Habla de dos personas o dos animales."]},
 {w:[["his","su (de él)","His name is Sam.","Su nombre es Sam."],["bed","cama","The dog is on the bed.","El perro está sobre la cama."],["small","pequeño","I live in a small house.","Vivo en una casa pequeña."],["want","querer","I want a new book.","Quiero un libro nuevo."]],
  c:[["My brother is in his room. His bed is small.","Mi hermano está en su cuarto. Su cama es pequeña."],["I want a big bed.","Quiero una cama grande."],["You are small too!","¡Tú también eres pequeño!"]],
  q:[["¿Cómo es la cama del hermano?","Pequeña","Grande","Nueva"],["¿Qué quiere el hermano?","Una cama grande","Un libro","Un perro"],["¿Por qué es gracioso el final?","Porque él también es pequeño","Porque la cama es nueva","Porque el perro está cansado"]],
  m:["I want a big bed.","Quiero una cama grande.","I want","Di algo que quieres."]},
 {w:[["her","su (de ella)","Her house is new.","Su casa es nueva."],["sister","hermana","I have a sister.","Tengo una hermana."],["phone","teléfono","This is a new phone.","Este es un teléfono nuevo."],["blue","azul","The book is blue.","El libro es azul."]],
  c:[["This is my sister. Her name is Ana. Her phone is blue.","Esta es mi hermana. Se llama Ana. Su teléfono es azul."],["Where is her phone now?","¿Dónde está su teléfono ahora?"],["On the table.","Sobre la mesa."]],
  q:[["¿De qué color es el teléfono?","Azul","No lo dice","Rojo"],["¿De quién es el teléfono?","De Ana","De Leo","De la mamá"],["¿Dónde está el teléfono?","Sobre la mesa","En la cama","En la escuela"]],
  m:["Her name is Ana.","Ella se llama Ana.","Her","Habla de una mujer o una niña que conoces. No uses su apellido."]},
 {w:[["it","(cosa o animal ya nombrado)","This is my book. It is new.","Este es mi libro. Es nuevo."],["cat","gato","I have a small cat.","Tengo un gato pequeño."],["chair","silla","The chair is old.","La silla es vieja."],["under","debajo de","The dog is under the bed.","El perro está debajo de la cama."]],
  c:[["Where is the cat? Is it on the chair?","¿Dónde está el gato? ¿Está sobre la silla?"],["No.","No."],["Is it under the table?","¿Está debajo de la mesa?"],["Yes! It is with the dog.","¡Sí! Está con el perro."]],
  q:[["¿Dónde está el gato?","Debajo de la mesa","Sobre la silla","Sobre la cama"],["¿Con quién está el gato?","Con el perro","Con Ana","Solo"],["¿Dónde lo buscan primero?","En la silla","En la mesa","En la cocina"]],
  m:["It is under the table.","Está debajo de la mesa.","It is","Di dónde está una cosa de tu cuarto."]},
 {w:[["eat","comer","We eat at school.","Comemos en la escuela."],["bread","pan","I like bread.","Me gusta el pan."],["kitchen","cocina","The table is in the kitchen.","La mesa está en la cocina."],["hungry","con hambre","The cat is hungry.","El gato tiene hambre."]],
  c:[["My sister is in the kitchen. She is hungry.","Mi hermana está en la cocina. Tiene hambre."],["I am hungry too. We eat bread.","Yo también tengo hambre. Comemos pan."],["Her bread is big.","Su pan es grande."]],
  q:[["¿Dónde está la hermana?","En la cocina","En su cuarto","En el trabajo"],["¿Qué comen?","Pan","Fruta","No comen"],["¿De quién es el pan grande?","De la hermana","Del hermano","Del gato"]],
  m:["I am hungry. I want bread.","Tengo hambre. Quiero pan.","I am hungry","Di que tienes hambre y qué quieres comer."]},
 {w:[["who","quién","Who is she?","¿Quién es ella?"],["door","puerta","The door is blue.","La puerta es azul."],["open","abrir","Open your book, please.","Abre tu libro, por favor."],["look","mirar","Look! It is Leo.","¡Mira! Es Leo."]],
  c:[["Who is at the door?","¿Quién está en la puerta?"],["Look!","¡Mira!"],["Open the door, please.","Abre la puerta, por favor."],["Hello! It is my friend Leo, with his dog.","¡Hola! Es mi amigo Leo, con su perro."]],
  q:[["¿Quién está en la puerta?","Leo y su perro","El papá","La hermana"],["¿Qué piden?","Abrir la puerta","Cerrar la puerta","Ayuda con el perro"],["¿Quién es Leo?","Un amigo","Un hermano","No lo conocen"]],
  m:["Open the door, please.","Abre la puerta, por favor.","Open","Pide que abran algo, con please."]}
];
const NUMEROS=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"].map((w,i)=>[String(i+1),w]);
const LETRAS=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(l=>[l,l]);

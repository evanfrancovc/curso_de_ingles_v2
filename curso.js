// Muestra el curso. El avance lo guarda comun/v1/avance.js de la página principal:
//  leidas {"l1": fecha} = lección terminada.   box {"hello": [...]} = repaso de cada palabra.
//  rondas = una por lección terminada, y la prueba de ubicación con "desde" (lección sugerida para empezar).
const Cuenta=crearAvance({curso:"ingles_v2",prefijo:"ingles2",partes:["box","leidas"]});
const app=document.getElementById("app"),nav=document.getElementById("nav");
function el(tag,props,...kids){const n=Object.assign(document.createElement(tag),props||{});n.append(...kids);return n}
const btn=(textContent,onclick,className)=>el("button",{type:"button",textContent,onclick,className:className||""});
const p=(textContent,className)=>el("p",{textContent,className:className||""});
const en=(textContent,className)=>el("p",{textContent,className:className||"en",lang:"en"});
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const mezclar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cuantas=(n,una,varias)=>`${n} ${n===1?una:varias}`;
const hoy=()=>new Date().toLocaleDateString("en-CA"),diaDe=f=>new Date(f).toLocaleDateString("en-CA");

// ----- Palabras y avance -----
const PALABRAS=new Map();LECCIONES.forEach((l,i)=>l.w.forEach(w=>PALABRAS.set(w[0],{en:w[0],es:w[1],f:w[2],fes:w[3],n:i+1})));
// comun/v1 no muestra las cajas ni las fechas: aquí solo se leen de este dispositivo, nunca se escriben.
const quien=()=>{const s=rd("sb-oizeqtqtycwjdfsuqzom-auth-token");return s&&s.user&&s.user.id||"local"};
const datos=()=>Object.assign({box:{},leidas:{},rondas:[]},rd("ingles2:datos:"+quien()));
const clave=n=>"l"+n,hecha=n=>Cuenta.leida(clave(n));
// Caja 4 = la recordó después de una semana sin verla.
const recordada=(w,box)=>!!box[w]&&box[w][0]>=4;
const pendientes=()=>Cuenta.pendientes(k=>PALABRAS.has(k));
const desde=()=>{const r=datos().rondas.filter(r=>r.tema==="ubicacion").pop();return r&&r.desde||1};
function siguiente(){
 const ns=LECCIONES.map((_,i)=>i+1),d=desde();
 return ns.find(n=>n>=d&&!hecha(n))||null;
}
const hechasHoy=()=>Object.values(datos().leidas).filter(f=>diaDe(f)===hoy()).length;
const etapaDe=n=>ETAPAS.findIndex(e=>n>=e.desde&&n<=e.hasta);
// En qué paso quedó la lección, por alumno. Solo vale para el mismo día.
const clavePaso=()=>"ingles2:paso:"+quien();
const pasoGuardado=()=>{const s=rd(clavePaso());return s&&s.dia===hoy()?s:null};

// ----- Voz del dispositivo -----
const hayVoz="speechSynthesis" in window;
function decir(textos,lento,fin){
 if(!hayVoz)return;
 try{
  speechSynthesis.cancel();const voz=speechSynthesis.getVoices().find(v=>/^en[-_]US/.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/.test(v.lang));
  [].concat(textos).forEach((t,i,a)=>{const u=new SpeechSynthesisUtterance(t.replace(/«perro»/g,"perro"));u.lang="en-US";if(voz)u.voice=voz;u.rate=lento?.6:.9;if(fin&&i===a.length-1)u.onend=fin;speechSynthesis.speak(u)});
 }catch(e){}
}
const callar=()=>{if(hayVoz)try{speechSynthesis.cancel()}catch(e){}};
const oir=t=>{const b=btn("🔊",()=>decir(t),"mini");b.setAttribute("aria-label","Oír: "+t);return b};
const dosOir=t=>el("div",{className:"fila"},btn("🔊 Escuchar",()=>decir(t)),btn("🐢 Despacio",()=>decir(t,true)));

// ----- Pantallas -----
let enInicio=false,pestana="hoy";
function pantalla(...kids){
 callar();enInicio=false;nav.hidden=true;app.replaceChildren(...kids);window.scrollTo(0,0);
 const h=app.querySelector("h1,h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function inicio(cual){
 if(cual)pestana=cual;callar();
 ({hoy:verHoy,ruta:verRuta,palabras:verPalabras})[pestana]();
 enInicio=true;nav.hidden=false;
 nav.replaceChildren(...[["hoy","Hoy"],["ruta","Mi ruta"],["palabras","Mis palabras"]].map(([k,t])=>{const b=btn(t,()=>{inicio(k);window.scrollTo(0,0)});if(k===pestana)b.setAttribute("aria-current","page");return b}));
}
const barra=(a,b)=>{const n=el("div",{className:"barra"},el("i"));n.firstChild.style.width=100*a/b+"%";n.setAttribute("aria-hidden","true");return n};
const PASOS=[["Recordar",5],["Aprender",5],["Escuchar y leer",6],["Decir y escribir",4]];

function verHoy(){
 const n=siguiente(),g=pasoGuardado(),listas=hechasHoy(),enCurso=g&&g.n===n&&g.paso>0,toca=pendientes().length;
 const partes=[el("div",{className:"barra-curso"},el("a",{href:"/",textContent:"← Todos los cursos"}),el("a",{href:"manual.html",textContent:"📘 Manual"})),el("h1",{textContent:"Hoy"})];
 if(!n){
  partes.push(el("div",{className:"card bien"},p("🎉 Terminaste todas las lecciones que hay por ahora."),p("Sigue con tu repaso de cada día. Puedes repetir cualquier lección en Mi ruta.")));
  if(toca)partes.push(btn(`Repasar ${cuantas(toca,"palabra","palabras")}`,()=>repasar(()=>inicio()),"pri"));
  else partes.push(p("Hoy no toca repasar nada. ¡Vuelve mañana!"));
 }else{
  const e=etapaDe(n),et=ETAPAS[e],paso=enCurso?g.paso:0;
  partes.push(p(`Etapa ${e}: ${et.t} · Lección ${n}`,"soft"),barra(n-et.desde,et.hasta-et.desde+1));
  if(listas&&!enCurso){
   partes.push(el("div",{className:"card bien"},el("h2",{textContent:"✅ Listo por hoy"}),p(`Hoy terminaste ${cuantas(listas,"lección","lecciones")}. Mañana toca la lección ${n}.`),p("¿Tienes ganas de más? Puedes seguir todo lo que quieras.")),
    btn("Avanzar más",()=>empezar(n),"pri"),p("Más palabras nuevas hoy significan más repasos en los próximos días.","soft"));
   if(toca)partes.push(btn(`🔁 Repasar ${cuantas(toca,"palabra pendiente","palabras pendientes")}`,()=>repasar(()=>inicio())));
  }else{
   partes.push(el("ol",{className:"pasos"},...PASOS.map(([t,m],i)=>el("li",{className:i===paso?"ya":""},el("span",{textContent:`${i+1}. ${t}`}),el("span",{textContent:i<paso?"listo ✓":m+" min"})))),
    btn(enCurso?"Seguir":"Empezar",()=>empezar(n,paso),"pri"),p("Son unos 20 minutos. Es una sugerencia: ve a tu ritmo.","soft"));
  }
  if(!datos().rondas.length&&!enCurso)partes.push(el("div",{className:"card"},p("¿Ya sabes algo de inglés? Haz una prueba corta, sin nota, y te digo desde qué lección empezar."),btn("Hacer la prueba de ubicación",ubicacion)));
 }
 if(new Date().getDay()===6){
  const s=Math.min(CHARLAS.length-1,Math.floor(((n||LECCIONES.length)-1)/5));
  partes.push(el("div",{className:"card"},el("h2",{textContent:"🎵 Hoy es sábado"}),p("Escucha una canción en inglés, elegida con tu papá. Repite la misma dos o tres veces."),p("Después conversa con él 5 minutos. Él te pregunta:"),...CHARLAS[s].map(t=>el("div",{className:"fila"},oir(t),el("div",{},en(t,""))))));
 }
 partes.push(p(Cuenta.texto(),"soft"));
 app.replaceChildren(...partes);
}

function verRuta(){
 const sig=siguiente(),box=datos().box;
 app.replaceChildren(el("h1",{textContent:"Mi ruta"}),p("Sigue el orden: cada lección usa palabras de las anteriores. Todas están abiertas, por si quieres adelantar o repetir."),
  ...ETAPAS.map((e,i)=>{
   const card=el("section",{className:"card"},el("h2",{textContent:`Etapa ${i}: ${e.t}`}),p("Al terminar podrás: "+e.meta.toLowerCase()+".","soft"));
   if(!e.desde){card.append(p("🛠️ En preparación."));return card}
   const ws=[...PALABRAS.values()].filter(w=>w.n>=e.desde&&w.n<=e.hasta),r=ws.filter(w=>recordada(w.en,box)).length;
   card.append(p(`Palabras recordadas después de una semana: ${r} de ${ws.length}`),barra(r,ws.length));
   for(let n=e.desde;n<=e.hasta;n++){const b=btn(`${hecha(n)?"✅":n===sig?"👉":"○"} Lección ${n}: ${LECCIONES[n-1].w.map(w=>w[0]).join(", ")}`,()=>empezar(n),"op"+(n===sig?" bien":""));card.append(b)}
   if(e.sigue)card.append(p("🛠️ Esta etapa tendrá más lecciones.","soft"));
   else card.append(p(`Para dominar la etapa: recuerda ${Math.ceil(ws.length*.8)} palabras, entiende un cuento nuevo y habla un minuto con tu papá.`,"soft"));
   return card;
  }),btn("Hacer la prueba de ubicación",ubicacion));
}

function verPalabras(){
 const box=datos().box,vistas=[...PALABRAS.values()].filter(w=>box[w.en]),r=vistas.filter(w=>recordada(w.en,box)).length;
 app.replaceChildren(el("h1",{textContent:"Mis palabras"}),
  el("div",{className:"card"},el("p",{className:"en",textContent:`${r} recordadas`}),p("Son las que acertaste después de una semana sin verlas.","soft"),p(`En camino: ${vistas.length-r}. Vuelven solas en tu repaso.`)),
  el("h2",{textContent:"Practicar cuando quieras"}),
  ...(vistas.length>3?[btn("🎯 Adivinar 10 palabras",()=>juego(mezclar(vistas).slice(0,10),vistas))]:[]),
  btn("🔢 Números del 1 al 20",()=>tablero("Números del 1 al 20",NUMEROS)),btn("🔤 El alfabeto",()=>tablero("El alfabeto",LETRAS)),
  ...(vistas.length?[el("h2",{textContent:"Todas las que viste"}),...vistas.map(w=>el("div",{className:"fila"},oir(w.en),el("div",{},el("p",{},el("b",{lang:"en",textContent:w.en})," = "+w.es)),el("span",{className:"soft",textContent:recordada(w.en,box)?"✅":"🌱"})))]:[p("Tus palabras aparecerán aquí después de la primera lección.","soft")]));
}

// ----- Preguntas -----
const limpio=t=>t.toLowerCase().replace(/[’‘`´]/g,"'").replace(/\bi'm\b/g,"i am").replace(/[^a-z' ]/g," ").replace(/\bdont\b/g,"don't").replace(/\s+/g," ").trim();
const hueco=w=>{const i=w.f.toLowerCase().indexOf(w.en.toLowerCase());return w.f.slice(0,i)+"_____"+w.f.slice(i+w.en.length)};
// Opciones: la correcta y tres más con otra traducción, primero de lecciones cercanas.
function opciones(w,lado){
 const usadas=new Set([w[lado]]),otras=mezclar([...PALABRAS.values()].filter(x=>x.en!==w.en)).sort((a,b)=>Math.abs(a.n-w.n)-Math.abs(b.n-w.n)).filter(x=>!usadas.has(x[lado])&&usadas.add(x[lado])).slice(0,8);
 return mezclar([w,...mezclar(otras).slice(0,3)]);
}
function elegir(titulo,cabeza,ops,ok,sigue){
 const aviso=el("div",{role:"status"}),bs=ops.map(o=>{const b=btn(o.t,()=>{
  bs.forEach((x,i)=>{x.disabled=true;if(ops[i].v)x.classList.add("bien")});if(!o.v)b.classList.add("mal");ok(o.v);
  const s=btn("Seguir",sigue,"pri");aviso.replaceChildren(p(o.v?"✅ ¡Muy bien!":"La respuesta correcta está en verde."),s);s.focus({preventScroll:true});s.scrollIntoView({block:"nearest"})},"op");if(o.en)b.lang="en";return b});
 pantalla(salir(),p(titulo,"soft"),...cabeza,...bs,aviso);
}
const salir=()=>btn("✕ Salir",()=>inicio(),"mini");
function reconocer(w,titulo,ok,sigue){
 elegir(titulo,[el("h2",{textContent:"¿Qué significa?"}),en(w.en),dosOir(w.en)],opciones(w,"es").map(o=>({t:o.es,v:o===w})),ok,sigue);
 decir(w.en);
}
function escribir(w,titulo,ok,sigue,sinPista){
 const i=el("input",{type:"text",autocomplete:"off",autocapitalize:"none",spellcheck:false}),aviso=el("div",{role:"status"});i.setAttribute("aria-label","Escribe en inglés");i.setAttribute("autocorrect","off");i.lang="en";
 const ver=btn("Comprobar",()=>{
  const v=limpio(i.value);if(!v&&!sinPista){i.focus();return}
  const bien=v===limpio(w.en)||v===limpio(w.f);i.disabled=ver.disabled=nose.disabled=true;i.classList.add(bien?"bien":"mal");ok(bien);
  const s=btn("Seguir",sigue,"pri");aviso.replaceChildren(...(sinPista?[]:[p(bien?"✅ ¡Muy bien!":"Se escribe así:"),en(w.en),p(w.f)]),s);if(!sinPista)decir(w.f);s.focus({preventScroll:true})},"pri");
 const nose=btn("No la sé",()=>{i.value="";if(sinPista)ver.click();else{i.value="-";ver.click()}});
 i.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();ver.click()}};
 pantalla(salir(),p(titulo,"soft"),el("h2",{textContent:"Escribe en inglés"}),el("p",{className:"en",textContent:w.es}),en(hueco(w),""),p(w.fes,"soft"),i,ver,nose,aviso);i.focus({preventScroll:true});
}

// ----- Paso 1: recordar -----
function repasar(fin){
 const lista=mezclar(pendientes().map(k=>PALABRAS.get(k))),box=datos().box;let i=0,bien=0;
 (function otra(){
  if(i>=lista.length){Cuenta.sincronizar();pantalla(el("h1",{textContent:"Recordar"}),el("div",{className:"card bien"},p(`Recordaste ${bien} de ${cuantas(lista.length,"palabra","palabras")}.`),p("Las que fallaste vuelven mañana.","soft")),btn("Seguir",fin,"pri"));return}
  const w=lista[i++],t=`Recordar · ${i} de ${lista.length}`,ok=v=>{if(v)bien++;Cuenta.marcar(w.en,v)};
  // Al principio reconoce; desde la caja 2 la escribe de memoria.
  (box[w.en][0]>=2?escribir:reconocer)(w,t,ok,otra);
 })();
}

// ----- Lección -----
function empezar(n,paso){
 const l=LECCIONES[n-1],guardar=x=>wr(clavePaso(),{n,paso:x,dia:hoy()});let bien=0;
 const intro=(i,texto,ir)=>pantalla(salir(),p(`Lección ${n} · Paso ${i} de 4`,"soft"),el("h1",{textContent:PASOS[i-1][0]}),p(texto),btn("Empezar este paso",ir,"pri"));
 const pasos=[uno,dos,tres,cuatro];
 function uno(){
  const k=pendientes().length;
  if(!k){guardar(1);dos();return}
  intro(1,`Hoy toca recordar ${cuantas(k,"palabra","palabras")} de otros días.`,()=>repasar(()=>{guardar(1);dos()}));
 }
 function dos(){
  const r=REGLAS[n],ws=l.w.map(w=>PALABRAS.get(w[0]));let i=0;
  const ir=()=>{
   if(i>=ws.length){comprobar();return}
   const w=ws[i++];
   pantalla(salir(),p(`Palabra nueva · ${i} de ${ws.length}`,"soft"),el("div",{className:"card"},el("h2",{className:"en",lang:"en",textContent:w.en}),p(w.es),dosOir(w.en)),
    el("div",{className:"card"},en(w.f,""),p(w.fes,"soft"),dosOir(w.f)),p("Escúchala y repítela en voz alta dos veces."),btn("Seguir",ir,"pri"));decir([w.en,w.f]);
  };
  // Cada palabra se comprueba hasta acertarla. Para el repaso cuenta el primer intento.
  const comprobar=()=>{let cola=mezclar(ws);const vistas=new Set();(function otra(){
   if(!cola.length){guardar(2);tres();return}
   const w=cola.shift();reconocer(w,"Comprueba lo que aprendiste",v=>{if(!vistas.has(w.en)){vistas.add(w.en);if(!Cuenta.vista(w.en))Cuenta.marcar(w.en,v)}if(!v)cola.push(w)},otra)})()};
  if(r)pantalla(salir(),p(`Lección ${n} · Paso 2 de 4`,"soft"),el("h1",{textContent:"Regla de la semana"}),el("div",{className:"card"},el("h2",{lang:"en",textContent:r.t}),p(r.e),el("table",{},el("tbody",{},...r.c.map(([a,b])=>el("tr",{},el("td",{},el("b",{lang:"en",textContent:a})),el("td",{textContent:b})))))),btn("Seguir",ir,"pri"));
  else intro(2,`Vas a aprender ${ws.length} palabras o frases nuevas.`,ir);
 }
 const texto=c=>c.map(([a,b])=>{const t=p(b,"soft");t.hidden=true;const v=btn("ES",()=>{t.hidden=!t.hidden;v.setAttribute("aria-expanded",String(!t.hidden))},"mini");v.setAttribute("aria-label","Ver en español");v.setAttribute("aria-expanded","false");return el("div",{className:"fila"},oir(a),el("div",{},en(a,""),t),v)});
 function tres(){
  const frases=l.c.map(c=>c[0]);
  intro(3,"Escucha un cuento o diálogo corto. Casi todo usa palabras que ya viste.",()=>{
   const caja=el("div",{},btn("👀 Ver el texto",()=>caja.replaceChildren(el("div",{className:"card"},...texto(l.c)),p("Escucha otra vez y lee al mismo tiempo."),btn("Ir a las preguntas",preguntas,"pri"))));
   pantalla(salir(),p(`Lección ${n} · Paso 3 de 4`,"soft"),el("h1",{textContent:"Primero escucha"}),p("Escúchalo una o dos veces sin leer. No importa si no entiendes todo."),dosOir(frases),...(hayVoz?[]:[p("Este dispositivo no tiene voz: pasa a leer el texto.")]),caja);decir(frases);
  });
 }
 function preguntas(){
  let i=0;bien=0;
  (function otra(){
   if(i>=l.q.length){n%5?fin3():rapida();return}
   const [t,...ops]=l.q[i++];
   elegir(`Pregunta ${i} de ${l.q.length}`,[el("h2",{textContent:t})],mezclar(ops.map((o,k)=>({t:o,v:!k}))),v=>{if(v)bien++},otra);
  })();
 }
 const fin3=()=>{guardar(3);cuatro()};
 // Cada cinco lecciones se vuelve a un cuento conocido, para ganar rapidez.
 function rapida(){
  const c=LECCIONES[n-4].c;
  pantalla(salir(),p("Lectura rápida","soft"),el("h1",{textContent:"Un cuento que ya conoces"}),p("Léelo en voz alta dos veces. La segunda, un poco más rápido."),el("div",{className:"card"},...texto(c)),btn("Ya lo leí dos veces",fin3,"pri"));
 }
 function cuatro(){
  const [a,b,comienzo,pide]=l.m;
  intro(4,"Ahora te toca a ti: primero hablas y después escribes.",()=>pantalla(salir(),p(`Lección ${n} · Paso 4 de 4`,"soft"),el("h1",{textContent:"Dilo en voz alta"}),el("div",{className:"card"},en(a),p(b,"soft"),dosOir(a)),p("Escucha y repite tres veces."),...grabadora(),btn("Seguir",()=>{
   const i=el("input",{type:"text",maxLength:120,autocomplete:"off",spellcheck:false}),aviso=el("div",{role:"status"});i.lang="en";i.setAttribute("aria-label","Escribe tu frase en inglés");
   const ver=()=>{const v=limpio(i.value),c=limpio(comienzo);
    if(!v.startsWith(c+" ")||v.length<c.length+2){aviso.replaceChildren(p(`Empieza con "${comienzo}" y completa la idea.`));return}
    const t=i.value.trim();aviso.replaceChildren(el("div",{className:"card bien"},en(t,""),p("Dila en voz alta. La computadora no corrige esta frase: muéstrasela a tu papá.","soft"),oir(t)),btn("Terminar la lección",terminar,"pri"))};
   i.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();ver()}};
   pantalla(salir(),p(`Lección ${n} · Paso 4 de 4`,"soft"),el("h1",{textContent:"Escribe tu frase"}),p(pide),p("Modelo:","soft"),en(a,""),i,btn("Ver mi frase",ver,"pri"),aviso);
  },"pri")));
 }
 function terminar(){
  Cuenta.leer(clave(n));Cuenta.guardar({tema:clave(n),bien,total:l.q.length,f:new Date().toISOString()});wr(clavePaso(),null);
  const s=siguiente();
  pantalla(el("h1",{textContent:"🎉 ¡Lección terminada!"}),el("div",{className:"card bien"},p(`Aprendiste: ${l.w.map(w=>w[0]).join(", ")}.`),p("Mañana las volverás a ver para recordarlas.")),btn("Listo por hoy",()=>inicio("hoy"),"pri"),...(s?[btn(`Avanzar más: lección ${s}`,()=>empezar(s)),p("Más palabras nuevas hoy significan más repasos en los próximos días.","soft")]:[]));
 }
 // Al volver a mitad de lección, un repaso pendiente no se pierde: sigue en la pantalla Hoy.
 pasos[paso||0]();
}

// La grabación queda en la memoria de esta página: no se guarda ni se envía.
function grabadora(){
 if(!window.MediaRecorder||!navigator.mediaDevices)return[];
 const caja=el("div",{}),aviso=el("div",{role:"status"});let rec=null;
 const b=btn("🎙️ Grabarme y escucharme",async()=>{
  if(rec){rec.stop();return}
  try{
   b.disabled=true;const s=await navigator.mediaDevices.getUserMedia({audio:true}),trozos=[],r=new MediaRecorder(s);b.disabled=false;
   const cerrar=()=>s.getTracks().forEach(t=>t.stop());
   if(!b.isConnected){cerrar();return}
   callar();rec=r;const reloj=setTimeout(()=>r.state!=="inactive"&&r.stop(),15000),mira=setInterval(()=>{if(!b.isConnected&&r.state!=="inactive")r.stop()},300);
   r.ondataavailable=e=>trozos.push(e.data);
   r.onstop=()=>{clearTimeout(reloj);clearInterval(mira);cerrar();rec=null;b.textContent="🎙️ Grabarme otra vez";if(!b.isConnected)return;
    const viejo=aviso.querySelector("audio");if(viejo)URL.revokeObjectURL(viejo.src);
    const a=el("audio",{controls:true,src:URL.createObjectURL(new Blob(trozos,{type:r.mimeType}))});a.style.width="100%";aviso.replaceChildren(p("Escúchate y compara con el modelo:"),a)};
   r.start();b.textContent="⏹️ Parar";aviso.replaceChildren(p("Grabando… Habla ahora."));
  }catch(e){b.disabled=false;aviso.replaceChildren(p("No se pudo usar el micrófono. No importa: repite en voz alta."))}
 });
 caja.append(b,p("Opcional. Tu voz no se guarda ni se envía.","soft"),aviso);return[caja];
}

// ----- Prueba de ubicación: 5 palabras y un audio por semana de contenido -----
function ubicacion(){
 const SEM=LECCIONES.length/5,puntos=Array(SEM).fill(0),lista=[];
 for(let s=0;s<SEM;s++){
  for(let k=1;k<=5;k++)lista.push({s,w:mezclar(LECCIONES[s*5+k-1].w).map(w=>PALABRAS.get(w[0]))[0]});
  lista.push({s,l:LECCIONES[s*5+4]});
 }
 let i=0;const total=lista.length;
 pantalla(salir(),el("h1",{textContent:"Prueba de ubicación"}),p(`Son ${total} preguntas y no tiene nota. Sirve para saber desde dónde empezar.`),p("Si no sabes una, toca \"No la sé\". Es mejor que adivinar."),btn("Empezar",otra,"pri"));
 function otra(){
  // Con dos fallos en una semana ya se sabe dónde empezar: no hace falta seguir.
  const s=lista[i]&&lista[i].s,hechas=i%6;
  if(i>=total||hechas-puntos[s]>=2&&hechas){fin();return}
  const x=lista[i++],t=`Prueba de ubicación · ${i} de ${total}`,ok=v=>{if(v)puntos[x.s]++};
  if(x.w)escribir(x.w,t,ok,revisa,true);
  else{const [q,...ops]=x.l.q[0],f=x.l.c.map(c=>c[0]);elegir(t,[el("h2",{textContent:"Escucha y responde"}),dosOir(f),p(q)],[...mezclar(ops.map((o,k)=>({t:o,v:!k}))),{t:"No la sé",v:false}],ok,revisa);decir(f)}
 }
 function revisa(){if(i%6===0&&puntos[lista[i-1].s]<5)fin();else otra()}
 function fin(){
  const s=puntos.findIndex(x=>x<5),d=s<0?LECCIONES.length:s*5+1,bien=puntos.reduce((a,b)=>a+b,0);
  Cuenta.guardar({tema:"ubicacion",bien,total,desde:d,f:new Date().toISOString()});
  pantalla(el("h1",{textContent:"Tu punto de partida"}),el("div",{className:"card bien"},p(s<0?"¡Ya sabes lo de estas cuatro semanas! Te sugiero la última lección y el repaso.":`Te sugiero empezar en la lección ${d}.`),p("Es solo una sugerencia: en Mi ruta puedes abrir cualquier lección.","soft")),btn("Ir a Hoy",()=>inicio("hoy"),"pri"));
 }
}

// ----- Práctica libre: no cambia el repaso -----
function juego(lista,todas){
 let i=0,bien=0;(function otra(){
  if(i>=lista.length){pantalla(el("h1",{textContent:`${bien} de ${lista.length}`}),p("Esto es solo para practicar: tu repaso no cambia."),btn("Volver",()=>inicio("palabras"),"pri"));return}
  const w=lista[i++];elegir(`Práctica · ${i} de ${lista.length}`,[el("h2",{textContent:"¿Cómo se dice en inglés?"}),el("p",{className:"en",textContent:w.es})],opciones(w,"en").map(o=>({t:o.en,v:o===w,en:true})),v=>{if(v)bien++;decir(w.en)},otra);
 })();
}
function tablero(titulo,lista){
 const caja=el("div",{className:"cuad"},...lista.map(([a,t])=>{const b=btn(a,()=>{decir(t);dice.textContent=a===t?a:`${a} = ${t}`});return b})),dice=en("Toca uno para oírlo.","");dice.setAttribute("role","status");dice.lang="es";
 pantalla(salir(),el("h1",{textContent:titulo}),dice,caja,btn("🎯 Jugar: escucha y elige",()=>{
  let i=0,bien=0;const ps=mezclar(lista).slice(0,5);(function otra(){
   if(i>=ps.length){pantalla(el("h1",{textContent:`${bien} de ${ps.length}`}),btn("Volver",()=>tablero(titulo,lista),"pri"));return}
   const x=ps[i++];elegir(`${titulo} · ${i} de ${ps.length}`,[el("h2",{textContent:"¿Cuál escuchas?"}),dosOir(x[1])],mezclar([x,...mezclar(lista.filter(y=>y!==x)).slice(0,3)]).map(y=>({t:y[0],v:y===x})),v=>{if(v)bien++},otra);decir(x[1]);
  })()},"pri"));
}

inicio();
Cuenta.iniciar(()=>{if(enInicio)inicio()});

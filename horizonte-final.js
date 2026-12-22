(() => {
const root = document.getElementById('view');
if (!root) return;

const style = document.createElement('style');

style.textContent = `
.final-trailer{
background:#272336;
color:white;
padding:20px;
border-radius:20px;
margin:20px 0;
}

.final-trailer video{
width:100%;
border-radius:14px;
margin-top:15px;
}

.final-trailer button{
width:100%;
background:#d7c6ea;
color:#30243c;
border:0;
border-radius:12px;
padding:14px;
font-weight:bold;
}

.final-notification{
background:#e8dff0;
color:#443452;
border-radius:20px;
padding:20px;
margin:20px 0;
}

.final-notification button{
width:100%;
background:#d7c6ea;
color:#443452;
border:0;
border-radius:12px;
padding:14px;
font-weight:bold;
}

.final-letter{
background:#fffaf6;
padding:20px;
border-radius:16px;
margin-top:16px;
line-height:1.8;
color:#443452;
}

.final-letter h2{
font-family:Georgia,serif;
font-size:28px;
}

.final-letter p{
margin:16px 0;
}
`;

document.head.appendChild(style);

function trailer(){

const featured = root.querySelector('.film-featured');

if(!featured || root.querySelector('.final-trailer')) return;

const card = document.createElement('section');

card.className = 'final-trailer';

card.innerHTML = `
<small>HORIZONTE FILMS · 2032</small>
<h2>Tráiler oficial</h2>
<p>Seis historias. Seis aprendizajes. Un horizonte.</p>

<video controls playsinline preload="metadata">
<source src="Horizonte_Films_Trailer.MP4" type="video/mp4">
</video>

<p>Temporada 1 · 39 segundos</p>
`;

featured.insertAdjacentElement('afterend',card);
}

function finalMessage(){

const home = root.querySelector('.home');
const progress = document.getElementById('progressLabel');

if(!home || !progress) return;

if(!/^9\s+de\s+9\b/.test(progress.textContent.trim())) return;

if(home.querySelector('.final-notification')) return;

const card = document.createElement('section');

card.className = 'final-notification';

card.innerHTML = `
<small>✦ MENSAJE DEL FUTURO · AHORA</small>

<h3>Ángela · Una última notificación</h3>

<p>Gracias por llegar hasta aquí. Hay algo que quiero contarte.</p>

<button type="button" class="open-final">
Leer mi último mensaje
</button>

<div class="final-letter" hidden>

<small>21 de diciembre de 2032</small>

<h2>Esto no termina aquí.</h2>

<p>Has conocido uno de mis posibles futuros. Has recorrido mis dudas, mis decisiones, mis aprendizajes y mis compromisos.</p>

<p>Este móvil no es una predicción de quién seré en 2032. Es una declaración de quién quiero llegar a ser.</p>

<p>A lo largo del máster he aprendido a mirar los contextos, a comprender a las personas y a actuar desde una educación más humana, inclusiva y comprometida.</p>

<p>No tengo todas las respuestas. Todavía estoy aprendiendo. Pero tengo claro que quiero orientar sin imponer, escuchar sin juzgar y acompañar sin dejar de cuestionarme.</p>

<p>Mi identidad profesional no termina al cerrar este proyecto. Empieza cada vez que decido qué clase de orientadora quiero ser.</p>

<p><strong>Mi horizonte no es un destino. Es un compromiso.</strong></p>

<p>Con cariño,<br>Ángela · 2032.</p>

<button type="button" class="close-final">
Volver a mi horizonte
</button>

</div>
`;

const letter = card.querySelector('.final-letter');

card.querySelector('.open-final').onclick = () => {
letter.hidden = false;
letter.scrollIntoView({behavior:'smooth'});
};

card.querySelector('.close-final').onclick = () => {
letter.hidden = true;
};

const end = home.querySelector('.home-end');

if(end) end.before(card);
else home.appendChild(card);

}

function refresh(){
trailer();
finalMessage();
}

new MutationObserver(refresh).observe(root,{
childList:true
});

const progress = document.getElementById('progressLabel');

if(progress){
new MutationObserver(refresh).observe(progress,{
childList:true,
subtree:true,
characterData:true
});
}

refresh();

})();
// Precarga de imágenes
[
  '38AD1168-8DB2-41AE-9698-F6756CFC008A.PNG',
  '716E6339-2212-4384-9B78-1DE0C59D7EE9.png',
  '80380D96-74C2-471F-A4D1-5042F762D8B6.png'
].forEach(src => {
  const img = new Image();
  img.src = src;
});

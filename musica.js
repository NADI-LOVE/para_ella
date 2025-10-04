const audio = document.getElementById("musica");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const lyricsElement = document.getElementById("lyrics");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let audioContext, analyser, source, dataArray;
let hue = 0;

// Letras de "Para Ella" con tiempos aproximados (en segundos)
const lyrics = [
  { time: 10, text: "Siento la tristeza que tú sientes justo ahora" },
  { time: 14, text: "Siento ese vacío y esa angustia que te ahoga" },
  { time: 16, text: "Sé que lloras por las noches y tú crees que estás sola" },
  { time: 19, text: "Quisiera aparecerme en ese instante y decirte: ¡hola!" },
  { time: 22, text: "Yo estoy para ti, me tienes justo aquí" },
  { time: 25, text: "Tienes todo mi apoyo, ven y tómame a mi" },
  { time: 27, text: "Creo que ya descubrí la forma de hacerte feliz" },
  { time: 30, text: "Lo único que quiero es borrar tu cicatriz" },
  { time: 33, text: "Siento rabia al pensar en que tú fuiste lastimada" },
  { time: 36, text: "por alguien que no supo que tenía una gema muy preciada" },
  { time: 39, text: "Un diamante muy valioso" },
  { time: 41, text: "Si tan solo fuera mio me sintiera muy dichoso" },
  { time: 44, text: "Y aquí estoy yo observándote de lejos" },
  { time: 47, text: "Me levanto cada día y me veo en el espejo" },
  { time: 49, text: "Y solo pienso en qué sería de nosotros" },
  { time: 52, text: "si me dieras ese chance... Si surgiera un romance" },
  { time: 55, text: "Te aseguro que yo te daría todo lo que tengo" },
  { time: 58, text: "y si algo no lo tengo lo consigo en el momento" },
  { time: 61, text: "por que te aprecio como no tienes idea" },
  { time: 63, text: "Y te pienso cada día y cada noche aunque casi no te vea" },
  { time: 67, text: "Todo lo que quiero es abrazarte" },
  { time: 69, text: 'Y decirte al oído: "nada malo va a pasarte"' },
  { time: 72, text: "Por que yo voy a cuidarte, nadie más va a lastimarte" },
  { time: 75, text: "Olvidemos el pasado, pongamos punto y aparte" },
  { time: 77, text: "Yo igual sufro por las noches, la soledad me mata" },
  { time: 80, text: "Poco a poco voy sintiendo que la oscuridad me atrapa" }, /////////
  { time: 82, text: "y aunque mi alma se relaja siento que el tiempo se escapa" },
  { time: 86, text: "Me ahogo en la tristeza pero nadie me rescata" },
  { time: 88, text: "Por eso voy detrás de ti, porque ya sé como se siente" },
  { time: 91, text: "cuando alguien infeliz te hace daño y te miente" },
  { time: 94, text: "pero quiero demostrarte que no todos son iguales" },
  { time: 97, text: "Que tus días de tristeza en mi vida son normales" },
  { time: 100, text: "y ahora que lo pienso no somos tan diferentes" },
  { time: 103, text: "Un mismo pensamiento pero en distinta mente" },
  { time: 105, text: "Un mismo sentimiento pero en otro corazón" },
  { time: 108, text: "Diferente ritmo pero la misma canción" },
  { time: 111, text: "Seguramente encontrarás un día a alguien que te llene" },
  { time: 115, text: "y espero que esta canción en tu memoria quede" },
  { time: 118, text: "y que me recuerdes de algún modo" },
  { time: 120, text: "Aunque realmente desearía ser tu todo" },
  { time: 122, text: "Yo sé muy bien que tú tienes otras opciones" },
  { time: 124, text: "y para mi tú eres la única opción" },
  { time: 127, text: "Te juro que no tengo malas intenciones" },
  { time: 129, text: "pues para mi tú eres una en un millón" },
  { time: 132, text: "Ahora ya lo sabes porque ya lo he declarado" },
  { time: 135, text: "Me fascinas y tú eres lo más lindo que mis ojos han mirado" },
  { time: 138, text: "Pueda que tú no lo hayas notado" },
  { time: 140, text: "Pero siento que de alguna forma yo lo he demostrado" },
  { time: 143, text: "Quisiera tanto acompañarte en esas noches" }, //////////////
  { time: 146, text: "Abrazarte cuando llores para que no te destroces" },
  { time: 148, text: "Quererte como a nadie y ser todo en tu vida" },
  { time: 150, text: "Quitarte el desánimo y darte alegría" },
  { time: 152, text: "Si tan solo tú me dieras esa oportunidad" },
  { time: 154, text: "Te aseguro que yo te amara con sinceridad" },
  { time: 156, text: "No sabes como duele no poderte demostrar" },
  { time: 158, text: "desde ya de que en verdad yo te puedo valorar" },
  { time: 153, text: "Toco a tu puerta y me dicen que no estás" },
  { time: 155, text: "y yo no lo comprendo, no entiendo por que te vas" },
  { time: 158, text: "Justo ahora que creía que tenía una posibilidad" },
  { time: 161, text: "Hoy que eres mi debilidad" },
  { time: 163, text: "Me pregunto porque nunca puedo ser correspondido" },
  { time: 166, text: "Pienso que yo soy tan bobo que lo tengo merecido" },
  { time: 169, text: "porque entrego mi cariño sin tener una certeza" },
  { time: 171, text: "de que puedo ser querido y aquí sigo en mi tristeza" },
  { time: 173, text: "Pero yo seguiré mirándote y pensando" },
  { time: 175, text: "en cómo serían las cosas si los dos nos estuviéramos amando" },
  { time: 178, text: "Te estaría acariciando" },
  { time: 180, text: "y besándote hasta el alma, la cual se va desnudando" },
  { time: 183, text: "Viviendo el momento, huyendo del tormento" },
  { time: 185, text: "Estando muy atento a lo que dice el sentimiento" },
  { time: 187, text: "Tomándote la mano, llevándote a mi lado" },
  { time: 189, text: "Comiendo algo sano, yendo al supermercado" },
  { time: 191, text: "Riendo a cada instante sentados en el sofá" },
  { time: 193, text: "Mientras ni sentimos que el tiempo se nos va" },
  { time: 195, text: "Diciéndote lo hermoso que se te ve ese vestido" },
  { time: 198, text: "Presumiendo cada vez que vas por la calle conmigo" },
  { time: 201, text: "Presentarte ante mi madre como mi hermosa novia" },
  { time: 204, text: "Darle la esperanza que tendré una linda esposa" },
  { time: 206, text: "Y que tendrá lindos nietos por una razón muy obvia" },
  { time: 209, text: "y es que créeme que en serio me pareces muy hermosa" },
  { time: 212, text: "Todo eso está en mi mente, y sé que yo soy muy iluso" },
  { time: 215, text: "y seguramente esto para ti es confuso" },
  { time: 217, text: "pero no hay problema, por ahora yo me alejo" },
  { time: 219, text: "porque para olvidar debes tomarte tu tiempo" },
  { time: 222, text: "Pero aquí estaré para cuando quieras hablar" },
  { time: 224, text: "Me encantaría saber que lo has logrado superar" },
  { time: 227, text: "Y pueda que yo nunca esté donde yo quiero estar" },
  { time: 229, text: "pero te juro que en mi corazón tú siempre estarás..." }
];

// Funciones existentes
function playMusic() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioContext.createAnalyser();
    source = audioContext.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(audioContext.destination);
    analyser.fftSize = 256;

    const bufferLength = analyser.frequencyBinCount;
    dataArray = new Uint8Array(bufferLength);

    audio.play();
    animate();
    updateLyrics();
  } else {
    audio.paused ? audio.play() : audio.pause();
  }
}

function updateLyrics() {
  const currentTime = audio.currentTime;
  const currentLine = lyrics.slice().reverse().find(l => currentTime >= l.time);
  if (currentLine) {
    lyricsElement.textContent = currentLine.text;
  }
  requestAnimationFrame(updateLyrics);
}

// Pétalos
const petals = [];
for (let i = 0; i < 40; i++) {
  petals.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 15 + 10,
    speed: Math.random() * 2 + 1,
    drift: Math.random() * 2 - 1
  });
}

function drawPetals() {
  petals.forEach(p => {
    ctx.fillStyle = "rgba(255,192,203,0.6)";
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.size * 0.6, p.size, Math.PI / 4, 0, 2 * Math.PI);
    ctx.fill();

    ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
    ctx.lineWidth = 2;
    ctx.stroke();

    p.y += p.speed;
    p.x += p.drift;
    if (p.y > canvas.height) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  });
}

function drawVisualizer() {
  analyser.getByteFrequencyData(dataArray);
  const avg = dataArray.reduce((a,b)=>a+b)/dataArray.length;
  const scale = (avg / 255) * 1.5 + 0.8;

  hue = (hue + 1) % 360;

  ctx.fillStyle = "rgba(0,0,0,0.1)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  // Corazón
  ctx.save();
  ctx.translate(canvas.width / 3, canvas.height / 2);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.fillStyle = "rgba(255,0,100,0.8)";
  ctx.moveTo(0, -30);
  ctx.bezierCurveTo(-40, -80, -120, -20, 0, 60);
  ctx.bezierCurveTo(120, -20, 40, -80, 0, -30);
  ctx.fill();

  ctx.shadowColor = `hsl(${hue}, 100%, 50%)`;
  ctx.shadowBlur = 20;
  ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();

  // Flor
  ctx.save();
  ctx.translate((2*canvas.width)/3, canvas.height/2);
  ctx.scale(scale, scale);
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.ellipse(0, 30, 15, 30, 0, 0, 2*Math.PI);
    ctx.fillStyle = "rgba(255,182,193,0.9)";
    ctx.fill();

    ctx.shadowColor = `hsl(${(hue+180)%360}, 100%, 50%)`;
    ctx.shadowBlur = 15;
    ctx.strokeStyle = `hsl(${(hue+180)%360}, 100%, 50%)`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  ctx.beginPath();
  ctx.arc(0,0,15,0,Math.PI*2);
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.strokeStyle = `hsl(${(hue+90)%360}, 100%, 50%)`;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function animate() {
  requestAnimationFrame(animate);
  drawPetals();
  drawVisualizer();
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Cargar imagen de fondo
const bgImage = new Image();
bgImage.src = "fondo.jpg"; // 🔹 Pon tu ruta aquí

function drawVisualizer() {
  analyser.getByteFrequencyData(dataArray);
  const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;
  const scale = (avg / 255) * 1.5 + 0.8;

  hue = (hue + 1) % 360;

  // Fondo negro base
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Imagen con brillo dinámico (empieza oscura)
  ctx.save();
  let brightness = (avg / 255) * 1.5; // entre 0 (negro) y 1.5 (muy iluminado)
  ctx.filter = `brightness(${brightness})`;
  ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
  ctx.restore();

  // ❤️ Corazón
  ctx.save();
  ctx.translate(canvas.width / 3, canvas.height / 2);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.fillStyle = "rgba(255,0,100,0.8)";
  ctx.moveTo(0, -30);
  ctx.bezierCurveTo(-40, -80, -120, -20, 0, 60);
  ctx.bezierCurveTo(120, -20, 40, -80, 0, -30);
  ctx.fill();

  ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
  ctx.shadowBlur = avg / 5;
  ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // 🌸 Flor
  ctx.save();
  ctx.translate((2 * canvas.width) / 3, canvas.height / 2);
  ctx.scale(scale, scale);
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.ellipse(0, 30, 15, 30, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(255,182,193,0.9)";
    ctx.fill();

    ctx.strokeStyle = `hsl(${(hue + 180) % 360}, 100%, 50%)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.strokeStyle = `hsl(${(hue + 90) % 360}, 100%, 50%)`;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

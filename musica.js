const audio = document.getElementById("musica");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const lyricsElement = document.getElementById("lyrics");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let audioContext, analyser, source, dataArray;
let hue = 0;

// Letras de "Para Ella"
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
  { time: 41, text: "Si tan solo fuera mío me sintiera muy dichoso" },
  { time: 44, text: "Y aquí estoy yo observándote de lejos" },
  { time: 47, text: "Me levanto cada día y me veo en el espejo" },
  { time: 49, text: "Y solo pienso en qué sería de nosotros" },
  { time: 52, text: "si me dieras ese chance... Si surgiera un romance" },
  { time: 55, text: "Te aseguro que yo te daría todo lo que tengo" },
  { time: 58, text: "y si algo no lo tengo lo consigo en el momento" },
  { time: 61, text: "porque te aprecio como no tienes idea" },
  { time: 63, text: "Y te pienso cada día y cada noche aunque casi no te vea" },
  { time: 67, text: "Todo lo que quiero es abrazarte" },
  { time: 69, text: 'Y decirte al oído: "nada malo va a pasarte"' },
  { time: 72, text: "Porque yo voy a cuidarte, nadie más va a lastimarte" },
  { time: 75, text: "Olvidemos el pasado, pongamos punto y aparte" },
  { time: 77, text: "Yo igual sufro por las noches, la soledad me mata" },
  { time: 80, text: "Poco a poco voy sintiendo que la oscuridad me atrapa" },
  { time: 82, text: "y aunque mi alma se relaja siento que el tiempo se escapa" },
  { time: 86, text: "Me ahogo en la tristeza pero nadie me rescata" },
  { time: 88, text: "Por eso voy detrás de ti, porque ya sé cómo se siente" },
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
  { time: 124, text: "y para mí tú eres la única opción" },
  { time: 127, text: "Te juro que no tengo malas intenciones" },
  { time: 129, text: "pues para mí tú eres una en un millón" },
  { time: 132, text: "Ahora ya lo sabes porque ya lo he declarado" },
  { time: 135, text: "Me fascinas y tú eres lo más lindo que mis ojos han mirado" },
  { time: 138, text: "Pueda que tú no lo hayas notado" },
  { time: 140, text: "Pero siento que de alguna forma yo lo he demostrado" },
  { time: 143, text: "Quisiera tanto acompañarte en esas noches" },
  { time: 146, text: "Abrazarte cuando llores para que no te destroces" },
  { time: 148, text: "Quererte como a nadie y ser todo en tu vida" },
  { time: 150, text: "Quitarte el desánimo y darte alegría" },
  { time: 152, text: "Si tan solo tú me dieras esa oportunidad" },
  { time: 154, text: "Te aseguro que yo te amara con sinceridad" },
  { time: 156, text: "No sabes cómo duele no poderte demostrar" },
  { time: 158, text: "desde ya de que en verdad yo te puedo valorar" },
  { time: 161, text: "Hoy que eres mi debilidad" },
  { time: 163, text: "Me pregunto por qué nunca puedo ser correspondido" },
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

// 🎵 Reproducir música y activar visualización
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

// 📝 Actualizar letra
function updateLyrics() {
  const currentTime = audio.currentTime;
  const currentLine = lyrics.slice().reverse().find((l) => currentTime >= l.time);
  if (currentLine) lyricsElement.textContent = currentLine.text;
  requestAnimationFrame(updateLyrics);
}

// 🌸 CONFIGURACIÓN VISUAL 🌸

// 🌺 Imagen de fondo opcional (puede ser difuminada)
const bgImage = new Image();
bgImage.src = "fondo.jpg";

// 🌸 Crear pétalos
const petals = [];
for (let i = 0; i < 40; i++) {
  petals.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 15 + 10,
    speed: Math.random() * 2 + 1,
    drift: Math.random() * 2 - 1,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: Math.random() * 0.02 - 0.01,
  });
}

// 🎵 Reproducir música y activar visualización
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

// 📝 Mostrar letras sincronizadas
function updateLyrics() {
  const currentTime = audio.currentTime;
  const currentLine = lyrics.slice().reverse().find((l) => currentTime >= l.time);
  if (currentLine) lyricsElement.textContent = currentLine.text;
  requestAnimationFrame(updateLyrics);
}

// 🌸 Dibujar pétalos flotantes
function drawPetals(intensity) {
  petals.forEach((p) => {
    ctx.save();

    const pulse = 1 + intensity * 0.003;
    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
    gradient.addColorStop(0, "rgba(255,192,203,1)");
    gradient.addColorStop(0.5, "rgba(255,182,193,0.7)");
    gradient.addColorStop(1, "rgba(255,182,193,0)");

    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.size * 0.6 * pulse, p.size * pulse, p.rotation, 0, 2 * Math.PI);
    ctx.fillStyle = gradient;
    ctx.shadowColor = "rgba(255,180,200,1)";
    ctx.shadowBlur = 40 + intensity * 0.1;
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,240,250,0.9)";
    ctx.shadowColor = "rgba(255,200,230,0.9)";
    ctx.shadowBlur = 60;
    ctx.stroke();

    ctx.restore();

    // Movimiento
    p.y += p.speed;
    p.x += p.drift;
    p.rotation += p.rotationSpeed;

    if (p.y > canvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  });
}

// 🌟 Fondo dinámico que parte de negro
function drawBackground(intensity) {
  ctx.fillStyle = "rgba(0, 0, 0, 1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Efecto de luz que crece con la intensidad
  const brightness = Math.min(1, intensity / 200);
  ctx.globalAlpha = brightness * 0.6;

  if (bgImage.complete) {
    ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
  }

  // Halo rojo/rosado dinámico
  const gradient = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    0,
    canvas.width / 2,
    canvas.height / 2,
    canvas.width / 1.5
  );
  gradient.addColorStop(0, `rgba(${200 + intensity}, 100, 150, 0.3)`);
  gradient.addColorStop(1, "transparent");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.globalAlpha = 1;
}

// 🌺 Visualizador de corazón y flor
function drawVisualizer(intensity) {
  const scale = (intensity / 255) * 1.4 + 0.9;
  hue = (hue + 1) % 360;

  // ❤️ Corazón
  ctx.save();
  ctx.translate(canvas.width / 3, canvas.height / 2);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.bezierCurveTo(-40, -80, -120, -20, 0, 60);
  ctx.bezierCurveTo(120, -20, 40, -80, 0, -30);

  const heartGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 120);
  heartGrad.addColorStop(0, `hsl(${hue}, 100%, 65%)`);
  heartGrad.addColorStop(0.5, `hsl(${hue}, 100%, 55%)`);
  heartGrad.addColorStop(1, "rgba(255,0,100,0.1)");
  ctx.fillStyle = heartGrad;
  ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
  ctx.shadowBlur = 60 + intensity * 0.5;
  ctx.fill();

  ctx.lineWidth = 6;
  ctx.strokeStyle = `hsl(${hue}, 100%, 80%)`;
  ctx.stroke();
  ctx.restore();

  // 🌼 Flor
  ctx.save();
  ctx.translate((2 * canvas.width) / 3, canvas.height / 2);
  ctx.scale(scale, scale);

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.ellipse(0, 40, 18, 40, 0, 0, 2 * Math.PI);

    const petalGrad = ctx.createRadialGradient(0, 40, 0, 0, 40, 60);
    petalGrad.addColorStop(0, "rgba(255,200,220,1)");
    petalGrad.addColorStop(0.4, "rgba(255,160,200,0.8)");
    petalGrad.addColorStop(1, "rgba(255,150,190,0)");
    ctx.fillStyle = petalGrad;
    ctx.shadowColor = `hsl(${(hue + 180) % 360}, 100%, 75%)`;
    ctx.shadowBlur = 60 + intensity * 0.3;
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,180,1)";
  ctx.shadowColor = "rgba(255,255,150,1)";
  ctx.shadowBlur = 80 + intensity * 0.4;
  ctx.fill();

  ctx.restore();
}

// 🔁 Animación principal
function animate() {
  requestAnimationFrame(animate);

  if (!analyser) return;
  analyser.getByteFrequencyData(dataArray);
  const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;

  drawBackground(avg);
  drawPetals(avg);
  drawVisualizer(avg);
}

// 📐 Ajustar al tamaño de la ventana
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

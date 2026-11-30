/* ══════════════════════════════════════════════════════
   ÁBRELO CUANDO... — Lógica principal
   ══════════════════════════════════════════════════════ */

// 💕 Un secreto más para quien revise la consola…
console.log(
  '%c💌 Este regalo fue hecho con mucho amor. Cada detalle, cada línea, pensando en ti. ¡Feliz cumpleaños, mi vida! 💕',
  'color:#ad1457; font-size:14px; font-family:Georgia,serif; padding:8px;'
);

/* ── Referencias del DOM ──────────────────────────── */
const welcomeScreen  = document.getElementById('welcome-screen');
const btnEnter       = document.getElementById('btn-enter');
const mainPage       = document.getElementById('main-page');
const musicPlayer    = document.getElementById('music-player');
const audio          = document.getElementById('bg-music');
const btnPlayPause   = document.getElementById('btn-play-pause');
const volumeSlider   = document.getElementById('volume-slider');
const playerDisc     = document.getElementById('player-disc');
const playerEq       = document.getElementById('player-eq');
const modalOverlay   = document.getElementById('letter-modal');
const modalBody      = document.getElementById('modal-body');
const modalClose     = document.getElementById('modal-close');
const btnReset       = document.getElementById('btn-reset');
const envelopeCards  = document.querySelectorAll('.envelope-card');

/* ── Contenido de las cartas ──────────────────────── */
const letters = {
  cumple: `
    <h2>🎂 ¡Feliz cumpleaños, mi amor!</h2>
    <p class="letter-greeting">Mi persona favorita en todo el mundo:</p>
    <p>Hoy es el día más especial del año porque llegaste tú al mundo, y desde que te conocí mi vida tiene más color, más risas y más sentido.</p>
    <p>Juntos pasamos por cosas difíciles en nuestra relación que logramos superar juntos, y vamos a seguir superando estas dificultades juntos, pronto tu y yo estaremos juntos y podremos tener una fotos favorita juntos..</p>
    <p>Gracias por existir porque con tu sola existencias iluminas mi mundo</p>

    <div class="polaroid-frame">
      <div class="polaroid-placeholder">
        📸
      </div>
      
    </div>

    <p>Este es otro de los muchos cumpleaños que quiero celebrar contigo. Te amo más de lo que cabe en una carta.</p>
    <p class="letter-sign">Con todo mi amor, siempre tuyo 💕</p>
  `,

  extrañes: `
    <h2>💗 Para cuando me extrañes</h2>
    <p class="letter-greeting">Mi amor a la distancia:</p>
    <p>Si estas leyendo esto es porque me extrañas, y quiero que sepas que yo también te extraño a ti, en cada momento del día, tu voz, hablar contigo, extraño todo de ti.</p>
    <p>Y siempre voy a estar para ti, siempre que me necesites o cuando no, solo estemos tu y yo juntos.</p>
    <p> aquí te dejo algo especial:</p>

    <div class="voucher">
      <p class="voucher-title">🎟️ Vale canjeable</p>
      <p class="voucher-desc">Una noche de películas por videollamada con snacks sincronizados, risas garantizadas y todo mi amor desde la pantalla.<br><em>Sin fecha de caducidad.</em></p>
    </div>

    <div class="voucher">
      <p class="voucher-title">📞 Vale canjeable</p>
      <p class="voucher-desc">Una llamada larga sin reloj, sin prisa, solo tú y yo hablando de todo y de nada hasta que nos quedemos dormidos.<br><em>Válido a cualquier hora.</em></p>
    </div>

   
    <p class="letter-sign">Te extraño y te amo, infinitamente 💫</p>
  `,

  miedo: `
    <h2>🤍 Para cuando tengas miedo</h2>
    <p class="letter-greeting">Valiente mía:</p>
    <p>Sé que hay días en los que el mundo se siente demasiado grande, demasiado incierto, demasiado ruidoso. Días donde las dudas pesan y el miedo se cuela sin pedir permiso.</p>
    <p>Quiero que sepas que está bien tener miedo. No tienes que ser fuerte todo el tiempo. No tienes que tener todas las respuestas. No tienes que pretender que todo está bien si no lo está.</p>
    <p>Pero también quiero que recuerdes esto: eres mucho más valiente de lo que crees. Has superado cosas que pensabas imposibles. Has seguido adelante cuando todo parecía difícil. Y eso te hace increíble.</p>
    <p>Y lo más importante: no estás sola. Nunca lo estarás. Puedes llamarme a las 3 de la mañana, puedes escribirme un mensaje de 47 párrafos, puedes llorar conmigo sin explicar nada. Siempre voy a estar aquí.</p>
    <p>Respira profundo. Lo que sea que te preocupa, lo vamos a enfrentar juntos. Un paso a la vez. 🌿</p>
    <p class="letter-sign">Aquí estoy, siempre. Te amo 🤍</p>
  `,

  cansada: `
    <h2>🌙 Para cuando estés cansada</h2>
    <p class="letter-greeting">Mi descanso favorito:</p>
    <p>Hoy no tienes que hacer nada más. Ya hiciste suficiente. Ya diste todo lo que tenías y más. Y eso merece ser reconocido.</p>
    <p>No tienes que responder mensajes, no tienes que ser productiva, no tienes que sonreír si no te nace. Hoy puedes simplemente… ser. Existir. Descansar.</p>
    <p>Ponte tu pijama más cómoda, prepárate algo rico, acurrúcate con tu cobija favorita y déjate cuidar, aunque sea desde lejos.</p>
    <p>Si pudiera, te haría un té, te acomodaría las almohadas y me quedaría acariciándote el pelo hasta que te durmieras. Como no puedo estar ahí, deja que estas palabras te abracen en mi lugar.</p>

    <h3>🫧 Tu lista para esta noche:</h3>
    <p>✨ Respirar tranquila<br>
       ✨ Soltar lo que no puedes controlar<br>
       ✨ Recordar que eres suficiente, siempre<br>
       ✨ Saber que alguien te ama con todo el corazón</p>

    <p>Mañana será otro día, y será mejor. Pero esta noche es tuya. Descansa, mi amor. Te lo mereces.</p>
    <p class="letter-sign">Dulces sueños, mi vida 🌙💕</p>
  `
};

/* ── Estado — localStorage ────────────────────────── */
const STORAGE_KEY = 'abrelo-cuando-read';

function getReadState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function markRead(id) {
  const state = getReadState();
  state[id] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function resetReadState() {
  localStorage.removeItem(STORAGE_KEY);
  envelopeCards.forEach(card => {
    card.classList.remove('opened');
    card.querySelector('.read-badge').classList.add('hidden');
  });
}

/* Restaurar estado al cargar */
function restoreReadBadges() {
  const state = getReadState();
  envelopeCards.forEach(card => {
    const id = card.dataset.envelope;
    if (state[id]) {
      card.querySelector('.read-badge').classList.remove('hidden');
    }
  });
}

/* ── Pantalla de bienvenida ───────────────────────── */
btnEnter.addEventListener('click', () => {
  // Ocultar pantalla de bienvenida
  welcomeScreen.classList.add('fade-out');
  setTimeout(() => { welcomeScreen.style.display = 'none'; }, 850);

  // Mostrar página principal y reproductor
  mainPage.classList.remove('hidden');
  musicPlayer.classList.remove('hidden');

  // Intentar reproducir música (política de autoplay)
  audio.volume = parseFloat(volumeSlider.value);
  audio.play().then(() => {
    isPlaying = true;
    updatePlayBtn();
  }).catch(() => {
    // Si el navegador bloquea, dejamos el play manual
    isPlaying = false;
    updatePlayBtn();
  });

  // Restaurar badges
  restoreReadBadges();
});

/* ── Sobres — clic para abrir ─────────────────────── */
envelopeCards.forEach(card => {
  card.addEventListener('click', () => {
    const id = card.dataset.envelope;
    if (!letters[id]) return;

    // Animación de apertura
    card.classList.add('opened');

    // Marcar como leído
    markRead(id);
    card.querySelector('.read-badge').classList.remove('hidden');

    // Mostrar modal
    modalBody.innerHTML = letters[id];
    modalOverlay.classList.remove('hidden');
    // Trigger reflow para la animación
    void modalOverlay.offsetWidth;
    modalOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  });
});

/* ── Modal — cerrar ───────────────────────────────── */
function closeModal() {
  modalOverlay.classList.remove('visible');
  document.body.style.overflow = '';
  setTimeout(() => { modalOverlay.classList.add('hidden'); }, 350);
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) closeModal();
});

/* ── Reproductor de música ────────────────────────── */
let isPlaying = false;

function updatePlayBtn() {
  btnPlayPause.textContent = isPlaying ? '⏸︎' : '▶︎';
  playerDisc.classList.toggle('paused', !isPlaying);
  playerEq.classList.toggle('paused', !isPlaying);
}

btnPlayPause.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
  } else {
    audio.play().catch(() => {});
  }
  isPlaying = !isPlaying;
  updatePlayBtn();
});

volumeSlider.addEventListener('input', () => {
  audio.volume = parseFloat(volumeSlider.value);
});

// Sincronizar estado si el audio se detiene externamente
audio.addEventListener('pause', () => { isPlaying = false; updatePlayBtn(); });
audio.addEventListener('play',  () => { isPlaying = true;  updatePlayBtn(); });

/* ── Tarjeta de distancia — IntersectionObserver ──── */
const distanceCard = document.querySelector('.distance-card');
if (distanceCard) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        distanceCard.classList.add('distance-visible');
        observer.unobserve(distanceCard);
      }
    });
  }, { threshold: 0.3 });
  observer.observe(distanceCard);
}

/* ── Reiniciar sobres ─────────────────────────────── */
btnReset.addEventListener('click', () => {
  resetReadState();
});

const deck = document.querySelector('#slide-deck');
const select = document.querySelector('#slide-select');
const image = document.querySelector('#slide-image');
const status = document.querySelector('#slide-status');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
const fullscreen = document.querySelector('#fullscreen');
const transcript = document.querySelector('#slide-text');
const recording = document.querySelector('#slide-video');
const player = recording.querySelector('video');
let current = 0;

for (const [index, slide] of slides.entries()) {
  select.add(new Option(`${index + 1} · ${slide.title}`, index));
}

function show(index) {
  current = Math.min(Math.max(index, 0), slides.length - 1);
  const slide = slides[current];
  select.value = current;
  image.src = `slides/${slide.image}`;
  image.alt = slide.title;
  image.lang = 'ko';
  status.textContent = `${current + 1} / ${slides.length}`;
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  transcript.textContent = slide.text;
  recording.hidden = !slide.video;
  const video = slide.video ? `media/${slide.video}.mp4` : null;
  if (player.getAttribute('src') !== video) {
    player.pause();
    if (video) player.setAttribute('src', video);
    else player.removeAttribute('src');
    player.load();
  }
  const url = new URL(location.href);
  url.searchParams.set('slide', current + 1);
  history.replaceState(null, '', url);
}

select.addEventListener('change', () => show(Number(select.value)));
previous.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
document.querySelector('#presentation').addEventListener('keydown', (event) => {
  if (event.target.closest('select, video') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  show(current + (event.key === 'ArrowRight' ? 1 : -1));
});
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.addEventListener('click', async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else await deck.requestFullscreen();
});
document.addEventListener('fullscreenchange', () => {
  fullscreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
});
const startSlide = Number(new URLSearchParams(location.search).get('slide'));
show(Number.isInteger(startSlide) ? startSlide - 1 : 0);

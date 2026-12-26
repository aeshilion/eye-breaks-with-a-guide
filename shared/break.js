// One film is picture, sound and clock. The words follow it.
const { cues } = JSON.parse(document.getElementById('cues').textContent);
const $ = id => document.getElementById(id), body = document.body, base = body.className, voice = $('voice');
let at = -1;

// Two lines are shorter than the plate: draw it only as wide as its words.
function fit(say, words) {
  say.style.width = ''; say.textContent = words;
  const range = document.createRange(), css = getComputedStyle(say);
  range.selectNodeContents(say);
  if (words) say.style.width = `${Math.ceil(range.getBoundingClientRect().width + parseFloat(css.paddingLeft) + parseFloat(css.paddingRight)) + 1}px`;
}
function draw() {
  const t = voice.currentTime;
  let i = -1;
  while (i + 1 < cues.length && cues[i + 1][0] <= t) i++;
  if (i !== at && i >= 0) {
    at = i;
    body.className = `${base} run ${cues[i][1].replace('face', 'showface')}`;
    fit($('say'), cues[i][2]);
  }
  body.classList.toggle('paused', voice.paused && !voice.ended);
}
function run() { draw(); if (!voice.paused) requestAnimationFrame(run); }
function start() {
  $('intro').hidden = $('again').hidden = true; $('tap').hidden = false;
  at = -1; voice.currentTime = 0; voice.play().then(run); $('tap').focus({ preventScroll: true });
}
$('start').onclick = $('again').onclick = start;
$('tap').onclick = () => voice.paused ? voice.play().then(run) : voice.pause();
voice.onpause = draw;
voice.ontimeupdate = draw; // a hidden tab gets no animation frames
voice.onended = () => { $('tap').hidden = true; $('again').hidden = false; $('again').focus({ preventScroll: true }); };

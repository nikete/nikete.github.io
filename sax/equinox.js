// The bundled recording has four count-in beats and two 48-beat choruses.
function createEquinoxDrill(fingeringFor, onComplete) {
  'use strict';
  const byId = id => document.getElementById(id);
  const audio = byId('eqAudio');
  const beatSeconds = 60 / 80;
  const chorusBeats = 48;
  const countIn = 4;
  const endBeat = countIn + 2 * chorusBeats;
  const names = {G: 'G3', Ab: 'A♭3', Eb: 'E♭3'};
  // Each character describes one beat: short attack, longer attack, pickup or rest.
  const bars = [
    ['Cm', 'G', 'sl..'], ['Cm', 'G', '....'], ['Cm', 'G', 'sl..'], ['Cm', 'G', '...p'],
    ['Fm', 'Ab', 'sl..'], ['Fm', 'Ab', '...p'], ['Cm', 'G', 'sl..'], ['Cm', 'G', '...p'],
    ['A♭7', 'Ab', 'sl..'], ['G7', 'G', 'sl..'], ['Cm', 'Eb', 'sl..'], ['Cm', 'Eb', '....']
  ];
  const setHome = 'Press left index and middle on their main pearls. Leave the right hand open.';
  const moves = {
    'G-Ab': 'Press the lowest right side key with the side of your right index. Keep left index and middle down.',
    'Ab-G': 'Lift your right index off the lowest side key. Keep left index and middle down.',
    'G-Eb': 'Press left ring and right index on their main pearls together. Keep left index and middle down.',
    'Eb-G': 'Lift left ring and right index from their main pearls together. Keep left index and middle down.'
  };
  const positions = {
    G: 'Hold left index and middle on their pearls. All right-hand keys are up.',
    Ab: 'Hold left index and middle on their pearls, plus the lowest right side key with your right index.',
    Eb: 'Hold left index, middle and ring on their pearls, plus right index on its main pearl.'
  };
  const handRows = ['Left', 'Right'];
  const fingers = ['Index', 'Middle', 'Ring'];
  byId('eqKeys').innerHTML = handRows.map(hand =>
    '<div class="eq-hand"><b>' + hand + '</b>' + fingers.map(finger =>
      '<span class="eq-key" data-hand="' + hand + '"><i></i>' + finger + '</span>'
    ).join('') + '</div>'
  ).join('');
  const keyNodes = handRows.map(hand => Array.from(byId('eqKeys').querySelectorAll('[data-hand="' + hand + '"]')));
  const barButtons = bars.map(([chord], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<small>' + (index + 1) + '</small><b>' + chord + '</b>';
    button.setAttribute('aria-label', 'Bar ' + (index + 1) + ', ' + chord);
    button.onclick = () => seekToBar(index);
    byId('eqForm').appendChild(button);
    return button;
  });

  let frame = 0;
  let lastView = '';
  function seekToBar(bar) {
    const part = Number(byId('eqPart').value);
    audio.currentTime = (countIn + part * chorusBeats + bar * 4) * beatSeconds;
    draw();
    const panel = byId('equinoxDrill');
    if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({block:'start', behavior:'instant'});
  }
  function showFingers(note, previous) {
    const v = fingeringFor(note);
    const previousShape = previous && fingeringFor(previous);
    ['left', 'right'].forEach((hand, h) => {
      keyNodes[h].forEach((key, i) => {
        const held = !!v[hand][i];
        key.classList.toggle('down', held);
        key.classList.toggle('changed', !!previousShape && v[hand][i] !== previousShape[hand][i]);
        key.setAttribute('aria-label', hand + ' ' + fingers[i] + ' pearl ' + (held ? 'down' : 'up'));
      });
    });
    const side = byId('eqSide');
    side.textContent = 'Lowest right side key · ' + (v.extras.length ? 'DOWN' : 'UP');
    side.classList.toggle('down', !!v.extras.length);
    side.classList.toggle('changed', !!previousShape && previousShape.extras.length !== v.extras.length);
  }
  function nextChange(absoluteBar) {
    const note = bars[absoluteBar % bars.length][1];
    for (let i = absoluteBar + 1; i < bars.length * 2; i++) {
      const next = bars[i % bars.length][1];
      if (next === note) continue;
      const phase = i === bars.length ? 'Your turn · ' : '';
      return phase + 'bar ' + (i % bars.length + 1) + ', beat 1 → ' + names[next] + '. ' + moves[note + '-' + next];
    }
    return 'Rest in bar 12. The backing finishes on C minor.';
  }
  function draw() {
    const tick = Math.floor(audio.currentTime / beatSeconds);
    const done = tick >= endBeat || audio.ended;
    const counting = tick < countIn;
    const started = !audio.paused || audio.currentTime > 0;
    const view = [tick, done, started, audio.paused].join('/');
    if (lastView === view) return;
    lastView = view;

    const absoluteBar = Math.min(23, Math.max(0, Math.floor((tick - countIn) / 4)));
    const bar = absoluteBar % bars.length;
    const part = Math.floor(absoluteBar / bars.length);
    const beat = tick % 4;
    const [chord, note, pattern] = bars[bar];
    const previous = absoluteBar > 0 ? bars[(absoluteBar - 1) % bars.length][1] : null;
    const changing = !done && !counting && beat === 0 && previous !== note;
    byId('eqPlay').textContent = done ? 'Play again' : !audio.paused ? 'Pause' : started ? 'Resume' : 'Play drill';
    byId('eqPhase').textContent = done ? 'Finished' : counting ? 'Count-in' : part ? 'Your turn' : 'Demo';
    byId('eqBar').textContent = done ? '2 choruses' : counting ? '4 clicks' : 'Bar ' + (bar + 1) + ' / 12';
    Array.from(byId('eqPulse').children).forEach((dot, i) => {
      const active = started && !done && i === beat;
      dot.classList.toggle('active', active);
      if (active) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    byId('eqChord').textContent = counting ? 'Cm next' : chord;
    byId('eqNote').textContent = names[note];
    const actions = {
      s: 'Play short', l: 'Play again · one beat', p: 'Play the pickup into beat 1', '.': 'Rest · keep fingering'
    };
    byId('eqAction').textContent = done ? 'Chorus complete' : counting ? 'Get ready on G3' : 'Beat ' + (beat + 1) + ' · ' + actions[pattern[beat]];
    byId('eqMove').textContent = counting || (changing && !previous) ? setHome :
      changing ? moves[previous + '-' + note] : positions[note];
    byId('eqNext').textContent = done ? 'Restart for another count-in.' :
      counting ? 'Bar 1, beat 1 → play G3 over C minor.' : nextChange(absoluteBar);
    showFingers(note, changing ? previous : null);
    byId('eqPart').value = String(part);
    barButtons.forEach((button, i) => {
      if (!counting && !done && i === bar) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }
  function animate() {
    draw();
    if (!audio.paused && !audio.ended) frame = requestAnimationFrame(animate);
  }
  async function play() {
    byId('eqError').hidden = true;
    try {
      await audio.play();
    } catch (error) {
      if (error.name === 'AbortError') return;
      byId('eqError').textContent = 'Could not play the backing track. Reload online to download it, then try again.';
      byId('eqError').hidden = false;
    }
  }
  function reset() {
    audio.pause();
    if (audio.currentTime) audio.currentTime = 0;
    cancelAnimationFrame(frame);
    byId('eqError').hidden = true;
    lastView = '';
    draw();
  }
  byId('eqPlay').onclick = () => {
    if (audio.ended || audio.currentTime >= endBeat * beatSeconds) reset();
    if (audio.paused) play(); else audio.pause();
  };
  byId('eqRestart').onclick = () => { reset(); play(); };
  byId('eqPart').onchange = () => seekToBar(0);
  byId('eqTempo').onchange = event => {
    audio.preservesPitch = true;
    audio.playbackRate = Number(event.target.value) / 80;
  };
  audio.addEventListener('play', () => {cancelAnimationFrame(frame); animate();});
  ['pause','seeked','timeupdate','loadedmetadata'].forEach(event => audio.addEventListener(event, draw));
  audio.addEventListener('ended', () => { draw(); onComplete(); });
  return {draw, reset};
}

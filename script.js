'use strict';
const $ = selector => document.querySelector(selector);
const { name: displayName, avatar, background, music, links, animation, phrases } = window.profile;
const root = document.documentElement;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const video = $('video');
const audio = $('audio');
const gate = $('#enter');
const phrase = $('#phrase');
let typingTimer;
let entered = false;

document.title = displayName + ' — Midnight Skyline';
$('#name').textContent = displayName;
$('.portrait span').textContent = displayName.slice(0, 1);
$('.bio').setAttribute('aria-label', phrases.join(' '));
root.style.setProperty('--entrance', animation.entranceMs + 'ms');
root.style.setProperty('--drift', animation.driftSeconds + 's');

function showImage(img, src) {
  if (!src) return;
  img.onload = () => { img.hidden = false; };
  img.onerror = () => { img.hidden = true; };
  img.src = src;
}
showImage($('.portrait img'), avatar);
showImage($('#skyline'), background.image);

// Draw once at a fixed resolution so a missing or slow image never leaves an empty sky.
function drawCity(canvas) {
  canvas.width = 1600;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 900);
  sky.addColorStop(0, '#030303');
  sky.addColorStop(.62, '#606060');
  sky.addColorStop(1, '#101010');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1600, 900);
  function tower(x, y, width, shade, step) {
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, width, 900 - y);
    for (let i = x + 3; i < x + width - 2; i += step) {
      for (let j = y + 5; j < 900; j += step + 1) {
        if (Math.random() < .65) continue;
        ctx.fillStyle = 'rgba(255,255,255,' + Math.random() ** 2 + ')';
        ctx.fillRect(i, j, step * .53, step * .53);
      }
    }
  }
  ['#393939', '#222', '#111', '#080808'].forEach((shade, layer) => {
    if (layer === 2) {
      tower(424, 176, 3, '#eee', 4);
      tower(417, 260, 18, '#ddd', 4);
      tower(402, 305, 48, '#aaa', 4);
      tower(385, 352, 82, '#161616', 5);
    }
    for (let x = 0; x < 1600;) {
      const width = (14 + Math.random() * 22) * (1 + layer);
      tower(x, 544 + layer * 90 - Math.random() * (95 + layer * 45), width, shade, 3 + layer * 2);
      x += width;
    }
  });
}
drawCity($('#fallback'));
video.onplaying = () => { video.hidden = root.classList.contains('still'); };
video.onerror = () => { video.hidden = true; };

function type(index = 0, count = 0, deleting = false) {
  const line = phrases[index];
  phrase.textContent = line.slice(0, count);
  let delay = deleting ? animation.eraseMs : animation.typeMs;
  if (!deleting && count === line.length) {
    if (phrases.length === 1) return;
    deleting = true;
    delay = animation.holdMs;
  } else if (deleting && count === 0) {
    index = (index + 1) % phrases.length;
    deleting = false;
    delay = 450;
  }
  typingTimer = setTimeout(() => type(index, count + (deleting ? -1 : 1), deleting), delay);
}

function updateMotion() {
  const still = motion.matches || !animation.enabled;
  root.classList.toggle('still', still);
  clearTimeout(typingTimer);
  if (still) {
    video.pause();
    video.hidden = true;
    phrase.textContent = phrases[0] || '';
  } else if (entered) {
    if (phrases.length) typingTimer = setTimeout(type, animation.entranceMs * .44);
    if (background.useVideo && background.video) {
      if (!video.src) video.src = background.video;
      video.play().catch(() => { video.hidden = true; });
    }
  }
}
motion.addEventListener('change', updateMotion);
updateMotion();

const paths = {
  telegram: 'M2.1 10.7 20.8 3c1.3-.5 2 .2 1.7 1.7l-3 15c-.2 1.2-.9 1.5-2 .8l-6-4.5c-.7-.5-.6-1 .1-1.7l6.1-6c.4-.4.1-.7-.4-.4l-8.6 5.5c-.7.4-1.4.5-2.1.3l-4.5-1.4c-1.4-.4-1.4-1 0-1.6Z',
  github: 'M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.7-1.29-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.39.97.1-.75.41-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.29-.52-1.48.12-3.08 0 0 .98-.32 3.2 1.19a11.3 11.3 0 0 1 5.84 0c2.22-1.51 3.19-1.19 3.19-1.19.64 1.6.24 2.79.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.3 5.73.41.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z',
  discord: 'M5 4 9 3l.7 1.6a18 18 0 0 1 4.6 0L15 3l4 1c3 4 4.4 9 4 14l-5 2.6-1.3-2 2.2-1.2-.6-.5a15 15 0 0 1-12.6 0l-.6.5 2.2 1.2-1.3 2L1 18C.6 13 2 8 5 4Zm3 6a1.9 2.3 0 1 0 .01 0Zm8 0a1.9 2.3 0 1 0 .01 0Z',
  x: 'M2 2h6.3l5 6.7L19 2h2.5l-7.1 8.2L23 22h-6.3l-5.5-7.5L4.7 22H2.2l7.9-9.1Zm3.6 1.8L17.7 20.2h1.7L7.3 3.8Z',
  tiktok: 'M13 2h4a5 5 0 0 0 5 5v4a9 9 0 0 1-5-1.5v6a7 7 0 1 1-8-7v4a3.1 3.1 0 1 0 4 3Z',
  play: 'M5 2 21 12 5 22Z',
  pause: 'M5 3h5v18H5zM14 3h5v18h-5z',
};
const strokes = {
  instagram: 'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6ZM12 7.5a4.5 4.5 0 1 0 .01 0M17.6 6.4h.1',
  custom: 'M10 13a5 5 0 0 0 7 .1l4-4a4.6 4.6 0 0 0-6.5-6.5L12 5M14 11a5 5 0 0 0-7-.1l-4 4a4.6 4.6 0 0 0 6.5 6.5L12 19',
  share: 'M12 15V2m-4 4 4-4 4 4M6 10H4v11h16V10h-2',
  volume: 'M2 9h4l6-5v16l-6-5H2ZM16 9q2 3 0 6M19 5q6 7 0 14',
  mute: 'M2 9h4l6-5v16l-6-5H2ZM17 10l5 5m0-5-5 5',
};
function icon(element, key, label) {
  const style = strokes[key] ? 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"' : 'fill-rule="evenodd"';
  element.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path ' + style + ' d="' + (strokes[key] || paths[key]) + '"/></svg>';
  element.setAttribute('aria-label', label);
  element.title = label;
}
function link(key, url, label) {
  if (!/^https?:\/\//i.test(url)) return;
  const a = document.createElement('a');
  a.href = url;
  a.rel = 'noopener noreferrer';
  a.target = '_blank';
  icon(a, key, label);
  $('nav').append(a);
}
let noticeTimer;
function notify(message) {
  clearTimeout(noticeTimer);
  $('#notice').textContent = message;
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 2300);
}
if (links.discord?.startsWith('@')) {
  const discord = document.createElement('button');
  const username = links.discord.slice(1);
  icon(discord, 'discord', 'Copy Discord username ' + links.discord);
  discord.onclick = async () => {
    try {
      await navigator.clipboard.writeText(username);
      notify('Discord ' + links.discord + ' copied');
    } catch {
      prompt('Copy Discord username', username);
    }
  };
  $('nav').append(discord);
}
for (const label of ['Discord', 'Telegram', 'GitHub', 'Instagram', 'TikTok', 'X']) {
  const key = label.toLowerCase();
  link(key, links[key], label);
}
for (const item of links.custom) link('custom', item.url, item.label);
if (window.profile.showShare) {
  const share = document.createElement('button');
  icon(share, 'share', 'Share profile');
  $('nav').append(share);
  share.onclick = async () => {
    try {
      if (navigator.share) return await navigator.share({title: document.title, url: location.href});
      await navigator.clipboard.writeText(location.href);
      notify('Link copied');
    } catch (error) {
      if (error.name !== 'AbortError') prompt('Copy profile link', location.href);
    }
  };
}
for (const [i, item] of [...$('nav').children].entries()) {
  item.style.setProperty('--order', i);
}

if (animation.parallax && matchMedia('(pointer: fine)').matches) {
  const city = $('.city');
  window.addEventListener('pointermove', event => {
    if (!entered || root.classList.contains('still') || event.pointerType !== 'mouse') return;
    const x = (.5 - event.clientX / innerWidth) * 1.6;
    const y = (.5 - event.clientY / innerHeight) * 1.2;
    city.style.translate = x + '% ' + y + '%';
  });
  document.addEventListener('pointerleave', () => { city.style.translate = ''; });
}
if (window.profile.showClock) {
  const ny = new Intl.DateTimeFormat('en-GB', {timeZone: 'America/New_York', timeStyle: 'medium'});
  const tick = () => { $('time').textContent = ny.format(new Date()); };
  tick();
  setInterval(tick, 1000);
  $('.clock').hidden = false;
}

const toggle = $('#toggle');
const sound = $('#sound');
const volume = $('#volume');
const seek = $('#seek');
const paint = input => input.style.setProperty('--fill', input.value / input.max * 100 + '%');
let level = Math.min(1, Math.max(0, music.volume));
let previous = level || .35;
let context, gain;

// Mobile Safari may restrict media volume to the hardware buttons.
function connectVolume() {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (AudioEngine && audio.volume !== level && !context) {
    context = new AudioEngine();
    gain = context.createGain();
    context.createMediaElementSource(audio).connect(gain).connect(context.destination);
    gain.gain.value = level;
  }
  context?.resume();
}
function updateVolume() {
  if (gain) gain.gain.value = level;
  else audio.volume = level;
  const silent = audio.muted || !level;
  volume.value = silent ? 0 : level * 100;
  paint(volume);
  icon(sound, silent ? 'mute' : 'volume', silent ? 'Unmute' : 'Mute');
}
function updatePlay() {
  if (audio.paused) icon(toggle, 'play', 'Play');
  else icon(toggle, 'pause', 'Pause');
}
function play() {
  connectVolume();
  audio.play().catch(updatePlay);
}
if (music.src) {
  $('.track strong').textContent = music.title;
  $('.track span').textContent = music.artist;
  $('.cover').hidden = true;
  showImage($('.cover'), music.cover);
  audio.loop = music.loop;
  audio.onloadedmetadata = () => {
    seek.max = audio.duration;
    $('#player').hidden = false;
  };
  audio.onerror = () => { $('#player').hidden = true; };
  audio.onplay = audio.onpause = updatePlay;
  audio.ontimeupdate = () => {
    seek.value = audio.currentTime;
    paint(seek);
  };
  seek.oninput = () => { audio.currentTime = Number(seek.value); paint(seek); };
  toggle.onclick = () => audio.paused ? play() : audio.pause();
  sound.onclick = () => {
    if (!level) { level = previous; audio.muted = false; }
    else audio.muted = !audio.muted;
    updateVolume();
  };
  volume.oninput = () => {
    level = volume.value / 100;
    if (level) previous = level;
    audio.muted = !level;
    updateVolume();
    connectVolume();
  };
  updatePlay();
  updateVolume();
  audio.src = music.src;
}

gate.onclick = () => {
  if (entered) return;
  entered = true;
  root.classList.add('open');
  gate.inert = true;
  $('main').inert = false;
  $('#name').focus({preventScroll: true});
  setTimeout(() => { gate.hidden = true; }, root.classList.contains('still') ? 0 : animation.entranceMs);
  updateMotion();
  if (music.src && music.playOnEnter && !audio.error) play();
};

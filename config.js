// Edit here, then refresh. Paths are relative to index.html.
window.profile = {
  name: 'Luqzino',
  avatar: 'assets/avatar.webp',
  background: {
    image: 'assets/skyline.webp',
    video: 'assets/skyline.mp4',
    useVideo: false, // Switch on after adding the optional MP4.
  },
  phrases: ['somewhere above the city.', 'in silence.', 'midnight.'],
  links: {
    discord: '@luqzino', // A handle copies on click. A full URL opens directly.
    telegram: 'https://t.me/luqzino',
    github: 'https://github.com/luqzino',
    instagram: '',
    tiktok: '',
    x: '',
    custom: [], // e.g. [{ label: 'My site', url: 'https://example.org' }]
  },
  showShare: true,
  showClock: true,
  music: {
    src: 'assets/music.mp3',
    title: 'After Hours',
    artist: 'Midnight Skyline',
    cover: 'assets/skyline.webp',
    volume: 0.35, // 0 to 1
    loop: true,
    playOnEnter: true,
  },
  animation: {
    enabled: true,
    parallax: true,
    entranceMs: 2000,
    driftSeconds: 38,
    typeMs: 82,
    eraseMs: 42,
    holdMs: 2600,
  },
};

// script.js - VibeList demo app with real audio previews
(() => {
  // Small sample dataset with previewUrl (public sample MP3s)
  const TRACKS = [
    { id: 1, title: "Sunrise Drive", artist: "Nova Lane", language: "English", mood: "Chill", vibe: "Late Night Drive", genre: "Indie/Lo-Fi", duration: 180, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 2, title: "Heartbeat Run", artist: "Pulse Theory", language: "English", mood: "Energetic", vibe: "Workout", genre: "Pop", duration: 210, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 3, title: "Café Afternoon", artist: "K. Rivera", language: "Spanish", mood: "Chill", vibe: "Study Focus", genre: "Indie/Lo-Fi", duration: 200, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 4, title: "Neon Streets", artist: "Seokjin Park", language: "Korean", mood: "Energetic", vibe: "Party", genre: "Hip-Hop", duration: 190, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { id: 5, title: "Monsoon Letters", artist: "Asha Rao", language: "Hindi", mood: "Melancholy", vibe: "Late Night Drive", genre: "Indie/Lo-Fi", duration: 230, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { id: 6, title: "Bounce Back", artist: "MC Frey", language: "English", mood: "Happy", vibe: "Workout", genre: "Hip-Hop", duration: 175, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
    { id: 7, title: "Quiet Library", artist: "Lo Fi Collective", language: "English", mood: "Chill", vibe: "Study Focus", genre: "Indie/Lo-Fi", duration: 300, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
    { id: 8, title: "Fiesta del Alma", artist: "Sofia y Los Amigos", language: "Spanish", mood: "Happy", vibe: "Party", genre: "Pop", duration: 205, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { id: 9, title: "Skyline Echoes", artist: "The Commuters", language: "English", mood: "Melancholy", vibe: "Late Night Drive", genre: "Rock", duration: 240, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
    { id: 10, title: "Circuit Breaker", artist: "Volt", language: "English", mood: "Energetic", vibe: "Workout", genre: "Rock", duration: 220, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
    { id: 11, title: "Midnight Study", artist: "Study Beats", language: "English", mood: "Chill", vibe: "Study Focus", genre: "Indie/Lo-Fi", duration: 260, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
    { id: 12, title: "Saturday Night Lights", artist: "The Neon", language: "English", mood: "Happy", vibe: "Party", genre: "Pop", duration: 195, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
    { id: 13, title: "Sundown Silhouettes", artist: "E. Suri", language: "Hindi", mood: "Chill", vibe: "Late Night Drive", genre: "Indie/Lo-Fi", duration: 215, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
    { id: 14, title: "Ritmo Urbano", artist: "MC Raza", language: "Spanish", mood: "Energetic", vibe: "Party", genre: "Hip-Hop", duration: 185, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
    { id: 15, title: "Paper Planes", artist: "Acoustic Union", language: "English", mood: "Melancholy", vibe: "Study Focus", genre: "Indie/Lo-Fi", duration: 225, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
    { id: 16, title: "Pulse of Seoul", artist: "K-Beat", language: "Korean", mood: "Happy", vibe: "Party", genre: "Pop", duration: 200, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" },
    { id: 17, title: "Road to Nowhere", artist: "Wandering Pines", language: "English", mood: "Melancholy", vibe: "Late Night Drive", genre: "Rock", duration: 255, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 18, title: "Gym Anthem", artist: "Vigor", language: "English", mood: "Energetic", vibe: "Workout", genre: "Hip-Hop", duration: 170, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 19, title: "City of Stars", artist: "Luna & Co", language: "Korean", mood: "Chill", vibe: "Late Night Drive", genre: "Indie/Lo-Fi", duration: 210, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 20, title: "Velvet Sky", artist: "Moonchild", language: "English", mood: "Happy", vibe: "Late Night Drive", genre: "Indie/Lo-Fi", duration: 190, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
  ];

  // DOM refs
  const languageEl = document.getElementById('language');
  const moodEl = document.getElementById('mood');
  const vibeEl = document.getElementById('vibe');
  const genreEl = document.getElementById('genre');
  const limitEl = document.getElementById('limit');
  const sortEl = document.getElementById('sort');

  const generateBtn = document.getElementById('generateBtn');
  const playlistContainer = document.getElementById('playlist-container');
  const playlistTitle = document.getElementById('playlist-title');
  const trackCount = document.getElementById('track-count');

  const shuffleBtn = document.getElementById('shuffleBtn');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  // Single shared audio element for previews
  let currentAudio = new Audio();
  let playingId = null;

  // Format seconds to mm:ss
  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  // Utility: shuffle array in-place
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Track rendering and state
  let currentPlaylist = [];

  function resetAllPlayButtons() {
    const btns = playlistContainer.querySelectorAll('.play-btn');
    btns.forEach(b => {
      b.textContent = '▶';
      b.classList.remove('playing');
      b.setAttribute('aria-pressed', 'false');
    });
  }

  function renderTrack(track) {
    const el = document.createElement('div');
    el.className = 'track';
    el.dataset.id = track.id;

    const cover = document.createElement('div');
    cover.className = 'cover';
    const initials = track.title.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
    cover.textContent = initials;

    const info = document.createElement('div');
    info.className = 'track-info';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = track.title;
    const artist = document.createElement('div');
    artist.className = 'artist';
    artist.textContent = `${track.artist} • ${formatDuration(track.duration)}`;
    const tags = document.createElement('div');
    tags.className = 'tags';
    ['language','mood','vibe','genre'].forEach(k => {
      const t = document.createElement('span');
      t.className = 'tag';
      t.textContent = track[k];
      tags.appendChild(t);
    });

    info.appendChild(title);
    info.appendChild(artist);
    info.appendChild(tags);

    const actions = document.createElement('div');
    actions.className = 'track-actions';

    const playBtn = document.createElement('button');
    playBtn.className = 'action-btn play play-btn';
    playBtn.type = 'button';
    playBtn.setAttribute('aria-label', `Preview ${track.title}`);
    playBtn.setAttribute('aria-pressed', 'false');
    playBtn.textContent = '▶';

    playBtn.addEventListener('click', async () => {
      // toggle play/pause with single shared audio element
      if (!track.previewUrl) {
        alert('No preview available for this track.');
        return;
      }

      // if clicking the same playing track -> pause
      if (playingId === track.id && !currentAudio.paused) {
        currentAudio.pause();
        resetAllPlayButtons();
        return;
      }

      // otherwise play this track
      try {
        // reset others visually
        resetAllPlayButtons();
        playBtn.textContent = '■';
        playBtn.classList.add('playing');
        playBtn.setAttribute('aria-pressed', 'true');

        // set source and play
        if (currentAudio.src !== track.previewUrl) {
          currentAudio.src = track.previewUrl;
        }
        currentAudio.currentTime = 0;
        await currentAudio.play();
        playingId = track.id;
      } catch (err) {
        console.error('Playback failed', err);
        alert('Playback failed (CORS or autoplay policy). Try interacting with the page first or use direct preview URLs.');
        resetAllPlayButtons();
      }
    });

    // When audio ends, reset buttons
    currentAudio.addEventListener('ended', () => {
      resetAllPlayButtons();
      playingId = null;
    });
    currentAudio.addEventListener('pause', () => {
      // If paused and the button still shows playing, reset (handles user pausing)
      const btn = playlistContainer.querySelector(`.track[data-id="${track.id}"] .play-btn`);
      if (btn && currentAudio.paused) {
        btn.textContent = '▶';
        btn.classList.remove('playing');
        btn.setAttribute('aria-pressed', 'false');
        playingId = null;
      }
    });
    currentAudio.addEventListener('error', (e) => {
      console.warn('Audio error', e);
      resetAllPlayButtons();
      playingId = null;
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'action-btn';
    addBtn.type = 'button';
    addBtn.textContent = 'Add';
    addBtn.title = 'Add to saved playlist (demo)';
    addBtn.addEventListener('click', () => {
      const idx = currentPlaylist.findIndex(t => t.id === track.id);
      if (idx > -1) {
        const [t] = currentPlaylist.splice(idx, 1);
        currentPlaylist.unshift(t);
        savePlaylist();
        renderPlaylist(currentPlaylist);
      }
    });

    actions.appendChild(playBtn);
    actions.appendChild(addBtn);

    el.appendChild(cover);
    el.appendChild(info);
    el.appendChild(actions);

    return el;
  }

  function renderPlaylist(list) {
    playlistContainer.innerHTML = '';
    if (!list || list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = 'No tracks match your filters — try changing Language, Mood, Vibe or Genre.';
      playlistContainer.appendChild(empty);
      trackCount.textContent = '0 Songs';
      return;
    }

    list.forEach(t => {
      playlistContainer.appendChild(renderTrack(t));
    });
    trackCount.textContent = `${list.length} Songs`;
  }

  // Persistence
  function savePlaylist() {
    try {
      localStorage.setItem('vibelist:lastPlaylist', JSON.stringify(currentPlaylist));
    } catch (e) {
      // ignore storage errors
      console.warn('Could not save playlist', e);
    }
  }

  function loadPlaylist() {
    try {
      const raw = localStorage.getItem('vibelist:lastPlaylist');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          currentPlaylist = parsed;
          renderPlaylist(currentPlaylist);
          return;
        }
      }
    } catch (e) {
      console.warn('Could not load playlist', e);
    }
    // no saved playlist -> render empty initial state
    renderPlaylist([]);
  }

  // Filter, sort, generate
  function generatePlaylist() {
    const lang = languageEl.value;
    const mood = moodEl.value;
    const vibe = vibeEl.value;
    const genre = genreEl.value;
    let limit = parseInt(limitEl.value, 10) || 12;
    limit = Math.min(Math.max(limit, 1), 50);

    // filter
    let results = TRACKS.filter(t => {
      if (lang !== 'all' && t.language !== lang) return false;
      if (mood !== 'all' && t.mood !== mood) return false;
      if (vibe !== 'all' && t.vibe !== vibe) return false;
      if (genre !== 'all' && t.genre !== genre) return false;
      return true;
    });

    // sort
    const sortBy = sortEl.value;
    if (sortBy === 'title') {
      results.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'duration') {
      results.sort((a, b) => a.duration - b.duration);
    } // 'relevance' keeps original TRACKS order (which is our demo relevance)

    // limit
    results = results.slice(0, limit);

    // set current playlist and render
    currentPlaylist = results.slice();
    savePlaylist();
    const parts = [];
    if (lang !== 'all') parts.push(lang);
    if (mood !== 'all') parts.push(mood);
    if (vibe !== 'all') parts.push(vibe);
    if (genre !== 'all') parts.push(genre);
    playlistTitle.textContent = parts.length ? `Playlist • ${parts.join(' • ')}` : 'Your Custom Playlist';
    renderPlaylist(currentPlaylist);
  }

  // Shuffle displayed playlist
  function shuffleCurrent() {
    if (!currentPlaylist || currentPlaylist.length === 0) return;
    currentPlaylist = shuffle(currentPlaylist);
    savePlaylist();
    renderPlaylist(currentPlaylist);
  }

  // Copy to clipboard
  async function copyJSON() {
    if (!currentPlaylist || currentPlaylist.length === 0) {
      alert('No playlist to copy. Generate one first.');
      return;
    }
    const txt = JSON.stringify(currentPlaylist, null, 2);
    try {
      await navigator.clipboard.writeText(txt);
      alert('Playlist JSON copied to clipboard.');
    } catch (e) {
      // fallback: create temporary textarea
      const ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        alert('Playlist JSON copied to clipboard.');
      } catch (_) {
        alert('Copy failed — you can download the playlist instead.');
      } finally {
        document.body.removeChild(ta);
      }
    }
  }

  // Download JSON
  function downloadJSON() {
    if (!currentPlaylist || currentPlaylist.length === 0) {
      alert('No playlist to download. Generate one first.');
      return;
    }
    const blob = new Blob([JSON.stringify(currentPlaylist, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    a.download = `vibelist-playlist-${ts}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Wire up events
  generateBtn.addEventListener('click', generatePlaylist);
  shuffleBtn.addEventListener('click', () => {
    shuffleCurrent();
  });
  copyBtn.addEventListener('click', copyJSON);
  downloadBtn.addEventListener('click', downloadJSON);

  // Keyboard accessibility: enter triggers generate when focus on inputs
  [languageEl, moodEl, vibeEl, genreEl, limitEl, sortEl].forEach(el => {
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') generatePlaylist();
    });
  });

  // Initialize: load saved playlist or leave empty
  loadPlaylist();

  // Optional: auto-generate a default small playlist on first visit
  if (!currentPlaylist || currentPlaylist.length === 0) {
    // show a short curated list
    currentPlaylist = TRACKS.slice(0, 8);
    savePlaylist();
    renderPlaylist(currentPlaylist);
  }

  // Expose for debugging (optional)
  window.VibeList = {
    generatePlaylist,
    currentPlaylist,
    TRACKS,
    playPreview,
    stopPreview
  };
})();

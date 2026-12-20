(function () {
  const audio = document.getElementById("bgMusic");
  const titleEl = document.getElementById("songTitle");
  const icon = document.getElementById("musicIcon");
  const ytShell = document.getElementById("ytPlayerShell");
  const ytFrame = document.getElementById("ytPlayerFrame");
  const ytLink = document.getElementById("ytPlayerLink");
  const songs = window.SONGS || [];
  let idx = 0;
  let ytPlaying = false;

  audio.loop = false; // biar lanjut ke lagu berikutnya, bukan ngulang satu lagu

  function setIcon() {
    const song = songs[idx];
    if (song && song.youtube) {
      icon.className = ytPlaying ? "fas fa-pause" : "fab fa-youtube";
      document.getElementById("musicBtn").title = ytPlaying ? "Tutup pemutar lagu" : "Putar lagu di website";
      return;
    }
    icon.className = audio.paused ? "fas fa-music" : "fas fa-pause";
    document.getElementById("musicBtn").title = "Play/Pause";
  }

  function load(i) {
    if (!songs.length) return;
    idx = (i + songs.length) % songs.length;
    if (ytPlaying) stopYoutube();
    const song = songs[idx];
    titleEl.textContent = song.artist ? song.title + " — " + song.artist : song.title;
    if (song.youtube) {
      titleEl.href = song.youtube;
      titleEl.setAttribute("aria-label", "Buka " + song.title + " oleh " + song.artist + " di YouTube");
      audio.pause();
    } else {
      stopYoutube();
      titleEl.removeAttribute("href");
      titleEl.removeAttribute("aria-label");
      audio.src = song.file;
    }
    setIcon();
  }

  function play() {
    const song = songs[idx];
    if (song.youtube) {
      if (ytPlaying) {
        stopYoutube();
        return;
      }
      const videoId = new URL(song.youtube).searchParams.get("v");
      if (!videoId) return;
      if (location.protocol === "file:") {
        window.open(song.youtube, "_blank");
        return;
      }
      audio.pause();
      ytLink.href = song.youtube;
      ytFrame.src = "https://www.youtube.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&playsinline=1&controls=1&rel=0";
      ytShell.hidden = false;
      ytPlaying = true;
      setIcon();
      return;
    }
    audio.play().then(setIcon).catch(setIcon);
  }

  window.toggleMusic = function () {
    if (!songs.length) return;
    if (songs[idx].youtube) {
      play();
      return;
    }
    if (audio.paused) play();
    else audio.pause();
  };

  window.nextSong = function () {
    load(idx + 1);
    play();
  };

  window.prevSong = function () {
    load(idx - 1);
    play();
  };

  function stopYoutube() {
    ytPlaying = false;
    ytShell.hidden = true;
    ytFrame.src = "about:blank";
    setIcon();
  }

  document.getElementById("ytPlayerClose").addEventListener("click", stopYoutube);
  window.addEventListener("chatbot:open", function () {
    ytShell.classList.add("chat-open");
  });
  window.addEventListener("chatbot:close", function () {
    ytShell.classList.remove("chat-open");
  });

  audio.addEventListener("play", setIcon);
  audio.addEventListener("pause", setIcon);
  audio.addEventListener("ended", function () {
    load(idx + 1);
    if (!songs[idx].youtube) play();
  });

  if (!songs.length) {
    titleEl.textContent = "Belum ada lagu (jalankan generate-playlist.js)";
  } else {
    load(Math.floor(Math.random() * songs.length)); // mulai dari lagu acak
  }
})();

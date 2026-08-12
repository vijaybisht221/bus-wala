const songs = [
  {
    title: "Barsaat Ke Mausam Mein",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523251/01_Barsaat_Ke_Mausam_Mein.mp3"
  },
  {
    title: "Teri Chunnariya",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523280/02_Teri_Chunnariya.mp3"
  },
  {
    title: "Tujhko Hi Dulhan Banaoonga",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523251/03_Tujhko_Hi_Dulhan_Banaoonga.mp3"
  },
  {
    title: "itna na mujhse tu pyar badha",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523237/04_itna_na_mujhse_tu_pyar_badha.mp3"
  },
  {
    title: "Phool Maangu Na Bahaar Maangu",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523272/05_Phool_Maangu_Na_Bahaar_Maangu.mp3"
  },
  {
    title: "Tere Ishq Mein Naachenge",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523393/06_Tere_Ishq_Mein_Naachenge.mp3"
  },
  {
    title: "Tera Rang Balle Balle",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523344/07_Tera_Rang_Balle_Balle.mp3"
  },
  {
    title: "Tumsa Koi Pyaara",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523356/08_Tumsa_Koi_Pyaara.mp3"
  },
  {
    title: "Chunnari Chunnari",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523400/09_Chunnari_Chunnari.mp3"
  },
  {
    title: "Aaye Ho Meri Zindagi Mein - Male",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523334/10_Aaye_Ho_Meri_Zindagi_Mein_-_Male.mp3"
  },
  {
    title: "Meri Mehbooba",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523256/11_Meri_Mehbooba.mp3"
  },
  {
    title: "Aakhir Tumhein Aana Hai",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523245/12_Aakhir_Tumhein_Aana_Hai.mp3"
  },
  {
    title: "Taal Se Taal",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523220/13_Taal_Se_Taal.mp3"
  },
  {
    title: "Kisi Disco Mein Jaaye",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523285/14_Kisi_Disco_Mein_Jaaye.mp3"
  },
  {
    title: "Dil Pardesi Ho Gaya",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523291/15_Dil_Pardesi_Ho_Gaya.mp3"
  },
  {
    title: "Kahin Mujhe Pyar Hua Toh Nahin",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523276/16_Kahin_Mujhe_Pyar_Hua_Toh_Nahin.mp3"
  },
  {
    title: "Phoolon Sa Chehra Tera",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523287/17_Phoolon_Sa_Chehra_Tera.mp3"
  },
  {
    title: "Tum Toh Dhokhebaaz Ho",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523340/18_Tum_Toh_Dhokhebaaz_Ho.mp3"
  },
  {
    title: "Dil Jaane Jigar Tujh Pe",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523333/19_Dil_Jaane_Jigar_Tujh_Pe.mp3"
  },
  {
    title: "Mehboob Mere",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523385/20_Mehboob_Mere.mp3"
  },
  {
    title: "Dekha Tujhe Toh",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523358/21_Dekha_Tujhe_Toh.mp3"
  },
  {
    title: "Ghoongte Mein Chanda",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523359/22_Ghoongte_Mein_Chanda.mp3"
  },
  {
    title: "Pucho Zara Pucho",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523386/23_Pucho_Zara_Pucho.mp3"
  },
  {
    title: "Pyar Dilon Ka Mela Hai",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523388/24_Pyar_Dilon_Ka_Mela_Hai.mp3"
  },
  {
    title: "Dekha ek khwab",
    file: "https://res.cloudinary.com/ajhquo74/video/upload/v1786523412/25_Dekha_ek_khwab.mp3"
  }
];

const audio = document.getElementById("audio");
const play = document.getElementById("play");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const seek = document.getElementById("seek");
const title = document.getElementById("songTitle");
const status = document.getElementById("status");
const current = document.getElementById("current");
const total = document.getElementById("total");

let index = 0;

function time(sec) {
  if (!Number.isFinite(sec)) return "0:00";

  return Math.floor(sec / 60) + ":" +
    String(Math.floor(sec % 60)).padStart(2, "0");
}

function load(i, auto = false) {
  index = (i + songs.length) % songs.length;

  audio.src = songs[index].file;
  title.textContent = songs[index].title;

  status.textContent = "Ready to play";
  seek.value = 0;
  current.textContent = "0:00";
  total.textContent = "0:00";

  if (auto) {
    audio.play().then(() => {
      play.textContent = "❚❚";
      status.textContent = "Playing";
    }).catch(() => {
      status.textContent = "Play button dabao";
    });
  }
}

play.onclick = () => {
  if (audio.paused) {
    audio.play().then(() => {
      play.textContent = "❚❚";
      status.textContent = "Playing";
    }).catch(() => {
      status.textContent = "MP3 file nahi mili";
    });
  } else {
    audio.pause();
    play.textContent = "▶";
    status.textContent = "Paused";
  }
};

prev.onclick = () => {
  load(index - 1, true);
};

next.onclick = () => {
  load(index + 1, true);
};

audio.ontimeupdate = () => {
  if (audio.duration) {
    seek.value = (audio.currentTime / audio.duration) * 100;

    current.textContent = time(audio.currentTime);
    total.textContent = time(audio.duration);
  }
};

seek.oninput = () => {
  if (audio.duration) {
    audio.currentTime =
      (seek.value / 100) * audio.duration;
  }
};

audio.onended = () => {
  load(index + 1, true);
};

audio.onerror = () => {
  status.textContent = "MP3 file nahi mili";
};

const randomIndex = Math.floor(Math.random() * songs.length);
load(randomIndex);
const playlistBtn = document.getElementById("playlistBtn");

const playlistBox = document.createElement("div");
playlistBox.id = "playlistPopup";

document.body.appendChild(playlistBox);

songs.forEach((song, i) => {
  const item = document.createElement("div");

  item.className = "popupSong";

  item.innerHTML = `
    <span>${String(i + 1).padStart(2, "0")}</span>
    <span>${song.title}</span>
  `;

  item.onclick = () => {
    load(i, true);
    playlistBox.classList.remove("show");
  };

  playlistBox.appendChild(item);
});

playlistBtn.onclick = () => {
  playlistBox.classList.toggle("show");
};
function updateLiveTime() {
  const clock = document.getElementById("liveTime");

  const now = new Date();

  clock.textContent = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

updateLiveTime();
setInterval(updateLiveTime, 1000);
const hornAudio = document.getElementById("hornAudio");
const hornSound = document.getElementById("hornSound");

hornAudio.onclick = () => {

  hornSound.currentTime = 0;
  hornSound.play();

  const heading = document.querySelector("h1");

  heading.classList.remove("horn-shake");

  void heading.offsetWidth;

  heading.classList.add("horn-shake");
};
  
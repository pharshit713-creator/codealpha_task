console.log("welcome to spotify");
let songIndex = 0;
let audioElement = new Audio("song1.mp3");
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let masterSongImage = document.getElementById("masterSongImage");
let masterSongName = document.getElementById("masterSongName");
let next = document.getElementById("next");
let previous = document.getElementById("previous");
let volumeSlider = document.getElementById("volumeSlider");
let songItems = Array.from(document.getElementsByClassName("songItem"));
let timestamps = document.querySelectorAll(".timestamp");

let songs = [
  { songName: " Tum Hi Ho ", filePath: "song1.mp3", coverPath: "cover1.jpg" },
  { songName: "Raabta", filePath: "song2.mp3", coverPath: "images2.jpg" },
  { songName: "LOVER", filePath: "song3.mp3", coverPath: "images3.jpg" },
  { songName: "E-Ishq", filePath: "song4.mp3", coverPath: "images4.jpg" },
  { songName: "Hum-Tere-Bina", filePath: "song5.mp3", coverPath: "images5.jpg" },
  { songName: "Yuhi Baras Baras", filePath: "song6.mp3", coverPath: "images6.jpg" },
  { songName: "Hip-Hop", filePath: "song7.mp3", coverPath: "images7.jpg" },
];

songItems.forEach((element, i) => {
  element.getElementsByTagName("img")[0].src = songs[i].coverPath;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});
songItems.forEach((element, i) => {

    let tempAudio = new Audio(songs[i].filePath);

    tempAudio.addEventListener("loadedmetadata", () => {

        let minutes = Math.floor(tempAudio.duration / 60);
        let seconds = Math.floor(tempAudio.duration % 60);

        if (seconds < 10) {
            seconds = "0" + seconds;
        }

        let icon = timestamps[i].querySelector("i");

        timestamps[i].innerHTML = `${minutes}:${seconds} `;

        timestamps[i].appendChild(icon);

    });

});

masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
  } else {
    audioElement.pause();
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
  }
});

audioElement.addEventListener("timeupdate", () => {
  progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  myProgressBar.value = progress;
});
myProgressBar.addEventListener("change", () => {
  audioElement.currentTime =
    (myProgressBar.value * audioElement.duration) / 100;
});
const makeAllPlays = () => {
  Array.from(document.getElementsByClassName("songItemPlay")).forEach(
    (element) => {
      element.classList.remove("fa-pause-circle");
      element.classList.add("fa-play-circle");
    },
  );
};
function playSong() {
  audioElement.src = songs[songIndex].filePath;
  audioElement.currentTime = 0;
  audioElement.play();

  masterSongImage.src = songs[songIndex].coverPath;
  masterSongName.innerText = songs[songIndex].songName;

  makeAllPlays();

  document.getElementById(songIndex).classList.remove("fa-play-circle");
  document.getElementById(songIndex).classList.add("fa-pause-circle");

  masterPlay.classList.remove("fa-play-circle");
  masterPlay.classList.add("fa-pause-circle");
}

Array.from(document.getElementsByClassName("songItemPlay")).forEach(
  (element) => {
    element.addEventListener("click", (e) => {
      let clickedSong = parseInt(e.target.id);

      if (songIndex === clickedSong && !audioElement.paused) {
        audioElement.pause();

        e.target.classList.remove("fa-pause-circle");
        e.target.classList.add("fa-play-circle");

        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");
      } else {
        songIndex = clickedSong;
        playSong();
      }
    });
  },
);
next.addEventListener("click", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex++;
  }

  playSong();
});

// 👇 YAHAN PREVIOUS BUTTON

previous.addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex = songs.length - 1;
  } else {
    songIndex--;
  }

  playSong();

});
audioElement.volume = 1;

volumeSlider.addEventListener("input", () => {
    audioElement.volume = volumeSlider.value / 100;
});

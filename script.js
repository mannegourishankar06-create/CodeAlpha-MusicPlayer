const songs = [

{
    title:"Newyork Nagaram",
    artist:"AR Rahaman",
    file:"songs/Newyork Nagaram.mpeg"
},

{
    title:"Beat it",
    artist:"Michael Jackson",
    file:"songs/Beat it.mpeg"
},

{
    title:"Taanu Nenu",
    artist:"Vijay Prakash",
    file:"songs/Taanu Nenu.mpeg"
},

{
    title:"Chakori",
    artist:"SathyaPrakash",
    file:"songs/Chakori.mpeg"
},

{
    title:"Raanjhanaa",
    artist:"Jasvinder Singh",
    file:"songs/Raanjhanaa.mpeg"
}



];

let currentSong = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

function loadSong(){

    audio.src = songs[currentSong].file;

    title.textContent =
    songs[currentSong].title;

    artist.textContent =
    songs[currentSong].artist;
}

loadSong();

function playPause(){

    if(audio.paused){
        audio.play();
    }
    else{
        audio.pause();
    }
}

function nextSong(){

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong();
    audio.play();
}

function previousSong(){

    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong();
    audio.play();
}

audio.addEventListener("timeupdate", function(){

    progress.value =
    (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", function(){

    audio.currentTime =
    (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", function(){

    audio.volume = volume.value;
});

audio.addEventListener("ended", function(){

    nextSong();
});
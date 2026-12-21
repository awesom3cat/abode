var title = document.getElementById("title");
var artist = document.getElementById("artist");
var cover = document.getElementById("cover");
var description = document.getElementById("description");
var release = document.getElementById("release");
var songs = document.getElementById("songs");

async function loadJSON() {
    const response = await fetch("/music/released/albums.json")
    const albums = await response.json();

    loadData(0, albums)
}

function loadData(id, json) {
    title.innerHTML =  json.albums[id].title;
    artist.innerHTML =  json.albums[id].artist;
    cover.src =  json.albums[id].cover;
    description.innerHTML =  json.albums[id].description;
    release.innerHTML =  json.albums[id].released;

    for (var i = 0; i < json.albums[id].songs.length ; i++) {
        const song_title = document.createElement("p");
        const song = document.createElement("audio");
        const song_description = document.createElement("p");
        const hr = document.createElement("hr");

        song_title.innerHTML = json.albums[id].songs[i].title;
        song.controls = true;
        song.src = json.albums[id].songs[i].path;

        song_description.innerHTML = json.albums[id].songs[i].description;

        songs.append(song_title);
        songs.append(song);
        songs.append(song_description);
        songs.append(hr);
    }
}

loadJSON();
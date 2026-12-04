/* vault.js */

const table = document.getElementById("table");
const container = document.getElementById("container");

async function loadJSON() {
    const response = await fetch("vault.json")
    const songs = await response.json();

    generateDoohickies(songs)
}

async function generateDoohickies(songs) {


    for (i = 0; i < songs.songs.length; i++)
    {
        const div = document.createElement("div");
		div.classList.add("song");

        const text = document.createElement("p");
        text.style.fontWeight = 700;
		text.innerText = songs.songs[i].title + " - " + songs.songs[i].year; 

        const play = document.createElement("audio");
        play.src = songs.songs[i].link;
        play.controls = true;

        const desc = document.createElement("p");
        desc.style.fontSize = "small";
        desc.style.paddingLeft = "10px";
        desc.style.paddingRight = "10px";

		desc.innerText = songs.songs[i].description

        div.append(text);
        div.append(play);
        div.append(desc)

		container.append(div);
        
    }
}

loadJSON()
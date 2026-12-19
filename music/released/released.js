/* vault.js */

const table = document.getElementById("table");
const container = document.getElementById("container");

async function loadJSON() {
    const response = await fetch("albums.json")
    const albums = await response.json();

    generateAlbums(albums)
}

async function generateAlbums(albums) {

    for (i = 0; i < albums.albums.length; i++)
    {


        const a = document.createElement("a");
        a.href = albums.albums[i].link;
        a.classList.add("album");
        // console.log(albums.albums[i].link);

        const div = document.createElement("div");

        const img = document.createElement("img");
        img.src = albums.albums[i].cover;
        img.classList.add("cover");
        
        const p = document.createElement("p");
        p.innerHTML = albums.albums[i].title;

        div.append(img);
        div.append(p);
        
        a.append(div);

        container.append(a);

    }
}

loadJSON()
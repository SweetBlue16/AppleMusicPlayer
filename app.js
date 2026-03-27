const songs = [
    { id: 1, title: "The Fate of Ophelia", artist: "Taylor Swift", album: "The Life of a Showgirl", cover: "covers/the-life-of-a-showgirl.png"},
    { id: 2, title: "As It Was", artist: "Harry Styles", album: "Harry's House", cover: "covers/harrys-house.jpg"},
    { id: 3, title: "Don't Start Now", artist: "Dua Lipa", album: "Future Nostalgia", cover: "covers/future-nostalgia.jpg"},
    { id: 4, title: "Manchild", artist: "Sabrina Carpenter", album: "Man's Best Friend", cover: "covers/mans-best-friend.jpg"},
    { id: 5, title: "Golden", artist: "HUNTR/X", album: "K-Pop Demon Hunters", cover: "covers/kpop-demon-hunters.jpg"},
    { id: 6, title: "Vanish into You", artist: "Lady Gaga", album: "MAYHEM", cover: "covers/mayhem.png"},
    { id: 7, title: "Overpass Grafitti", artist: "Ed Sheeran", album: "=", cover: "covers/=.jpg"},
    { id: 8, title: "Easy On Me", artist: "Adele", album: "30", cover: "covers/30.png"},
    { id: 9, title: "Down Bad", artist: "Taylor Swift", album: "THE TORTURED POETS DEPARTMENT", cover: "covers/the-tortured-poets-department.jpg"}
]

const tableBody = document.getElementById("song-table-body");
const currentSongTitle = document.getElementById("current-song-title");
const currentSongArtist = document.getElementById("current-song-artist");
const playPauseButton = document.getElementById("play-pause-btn");
const currentSongCover = document.getElementById("current-song-cover");

let isPlaying = false;
let currentSong = null;
let currentPlayingRowElement = null;

function initApp() {
    renderTable();
    setupEventListeners();
}

function renderTable() {
    tableBody.innerHTML = '';
    songs.forEach((song, index) => {
        const tr = document.createElement("tr");

        const tdNumber = document.createElement("td");
        tdNumber.textContent = index + 1;
        
        const tdTitle = document.createElement("td");
        const titleContainer = document.createElement("div");
        titleContainer.className = "title-container";
        
        const coverImg = document.createElement("img");
        coverImg.src = song.cover;
        coverImg.className = "table-cover";
        coverImg.alt = song.title + " cover";

        const titleText = document.createElement("span");
        titleText.textContent = song.title;
        titleText.style.fontWeight = "bold";

        titleContainer.appendChild(coverImg);
        titleContainer.appendChild(titleText);
        tdTitle.appendChild(titleContainer);

        const tdArtist = document.createElement("td");
        tdArtist.textContent = song.artist;

        const tdAlbum = document.createElement("td");
        tdAlbum.textContent = song.album;

        const tdAction = document.createElement("td");
        const playButton = document.createElement("button");
        playButton.textContent = "Escuchar";
        playButton.className = "action-btn";
        playButton.dataset.id = song.id;
        tdAction.appendChild(playButton);

        tr.appendChild(tdNumber);
        tr.appendChild(tdTitle);
        tr.appendChild(tdArtist);
        tr.appendChild(tdAlbum);
        tr.appendChild(tdAction);

        tableBody.appendChild(tr);
    })
}

function setupEventListeners() {
    tableBody.addEventListener("click", (event) => {
        if (event.target.classList.contains('action-btn')) {
            const songId = parseInt(event.target.dataset.id);
            const selectedSong = songs.find(song => song.id === songId);
            playSong(selectedSong);
        }
    });
    playPauseButton.addEventListener("click", togglePlayPause);
}

function playSong(song) {
    currentSong = song;
    isPlaying = true;

    currentSongTitle.textContent = song.title + " - " + song.album;
    currentSongArtist.textContent = song.artist;

    currentSongCover.src = song.cover;
    currentSongCover.style.display = "block";

    playPauseButton.disabled = false;
    playPauseButton.textContent = "⏸";

    if (currentPlayingRowElement) {
        currentPlayingRowElement.classList.remove('playing-row');
        const oldEqualizer = currentPlayingRowElement.querySelector('.equalizer');
        if (oldEqualizer) {
            oldEqualizer.remove();
        }
    }

    const playButton = tableBody.querySelector(`button[data-id="${song.id}"]`);
    if (playButton) {
        currentPlayingRowElement = playButton.closest('tr');
        currentPlayingRowElement.classList.add('playing-row');

        const numberCell = currentPlayingRowElement.querySelector('td:first-child');
        if (numberCell) {
            const equalizerElement = document.createElement('div');
            equalizerElement.className = 'equalizer';
            equalizerElement.innerHTML = `
                <div class="equalizer-bar"></div>
                <div class="equalizer-bar"></div>
                <div class="equalizer-bar"></div>
            `;
            numberCell.prepend(equalizerElement);
        }
    }
}

function togglePlayPause() {
    if (!currentSong) return;
    isPlaying = !isPlaying;
    playPauseButton.textContent = isPlaying ? "⏸" : "▶";
}

document.addEventListener("DOMContentLoaded", () => {
    const checkTable = document.getElementById("song-table-body");
    if (!checkTable) {
        console.error("Error: No se encontró el tbody 'song-table-body' en el DOM.");
        return;
    }
    initApp();
});
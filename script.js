
// Moodify - Mood-based music recommendations


const songs = [
    {
        title: "Sunshine Days",
        artist: "The Happy Notes",
        mood: "Happy",
        emoji: "☀️",
        file: "assets/music/sunshine.mp3"
    },
    {
        title: "Golden Hour",
        artist: "Dreamy Sounds",
        mood: "Happy",
        emoji: "🌅",
        file: "assets/music/golden-hour.mp3"
    },
    {
        title: "Midnight Rain",
        artist: "Soft Echo",
        mood: "Sad",
        emoji: "🌧️",
        file: "assets/music/midnight-rain.mp3"
    },
    {
        title: "Fading Memories",
        artist: "Silent Waves",
        mood: "Sad",
        emoji: "🌙",
        file: "assets/music/fading-memories.mp3"
    },
    {
        title: "Break the Silence",
        artist: "Rebel Hearts",
        mood: "Angry",
        emoji: "⚡",
        file: "assets/music/break-the-silence.mp3"
    },
    {
        title: "Fire Within",
        artist: "The Rebels",
        mood: "Angry",
        emoji: "🔥",
        file: "assets/music/fire-within.mp3"
    },
    {
        title: "Peaceful Mind",
        artist: "Nature Sounds",
        mood: "Relaxed",
        emoji: "🌿",
        file: "assets/music/peaceful-mind.mp3"
    },
    {
        title: "Ocean Breeze",
        artist: "Calm Collective",
        mood: "Relaxed",
        emoji: "🌊",
        file: "assets/music/ocean-breeze.mp3"
    },
    {
        title: "Endless Love",
        artist: "Velvet Voices",
        mood: "Romantic",
        emoji: "❤️",
        file: "assets/music/endless-love.mp3"
    },
    {
        title: "Only You",
        artist: "Moonlight Duo",
        mood: "Romantic",
        emoji: "🌹",
        file: "assets/music/only-you.mp3"
    },
    {
        title: "Unstoppable",
        artist: "Rise Up",
        mood: "Motivated",
        emoji: "🚀",
        file: "assets/music/unstoppable.mp3"
    },
    {
        title: "Dream Big",
        artist: "Power Beats",
        mood: "Motivated",
        emoji: "💪",
        file: "assets/music/dream-big.mp3"
    }
];

// Store favourite songs
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

// Get website elements
const moodCards = document.querySelectorAll(".mood-card");
const recommendationSection = document.querySelector(".recommendation-section");

// Listen for mood selection
moodCards.forEach(card => {
    card.addEventListener("click", function () {

        const selectedMood = this.dataset.mood;

        showRecommendations(selectedMood);

    });
});

const moodDescriptions = {
    Happy: "A little sunshine for your day ☀️",
    Sad: "It's okay to feel everything. 🌧️",
    Angry: "Let it out. Find your rhythm. ⚡",
    Relaxed: "Take a breath and slow down. 🌿",
    Romantic: "For the moments that feel like love. ❤️",
    Motivated: "Keep going. You're capable of more. 🚀"
};

// Display songs based on selected mood
function showRecommendations(mood) {

    const filteredSongs = songs.filter(song => song.mood === mood);

    recommendationSection.innerHTML = `
        <h2>Music for your ${mood} mood</h2>

        <p>Here are some songs selected just for you.</p>
        <p class="mood-description">${moodDescriptions[mood]}</p>

        

        <div class="song-container" id="songContainer">

            ${filteredSongs.map(song => `
                <div class="song-card">
                    <div class="song-emoji">${song.emoji}</div>
                    <h3>${song.title}</h3>

                    <button class="play-button" onclick="playSongByIndex(${songs.indexOf(song)})">
                        ▶ Play
                    </button>

                    <button class="favourite-button ${favourites.some(favourite => favourite.title === song.title) ? "active" : ""}"
                        onclick="toggleFavourite(${songs.indexOf(song)}); this.classList.toggle('active')">
                        ♡
                    </button>

                    <p>${song.artist}</p>
                    <span>${song.mood}</span>
                </div>
            `).join("")}

        </div>
    `;

    recommendationSection.scrollIntoView({
        behavior: "smooth"
    });
}


const audioPlayer = document.getElementById("audioPlayer");
let currentSongIndex = -1;

const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const progressBar = document.getElementById("progressBar");

const volumeControl = document.getElementById("volumeControl");

// Set the initial volume
audioPlayer.volume = volumeControl.value;

// Change volume when slider moves
volumeControl.addEventListener("input", function() {
    audioPlayer.volume = volumeControl.value;
});
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

// Convert seconds into minutes and seconds
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

// Update progress bar while song plays
audioPlayer.addEventListener("timeupdate", function() {
    if (audioPlayer.duration) {
        progressBar.value =
            (audioPlayer.currentTime / audioPlayer.duration) * 100;

        currentTime.textContent = formatTime(audioPlayer.currentTime);
    }
});

// Display song duration
audioPlayer.addEventListener("loadedmetadata", function() {
    duration.textContent = formatTime(audioPlayer.duration);
});

// Allow users to move through the song
progressBar.addEventListener("input", function() {
    if (audioPlayer.duration) {
        audioPlayer.currentTime =
            (progressBar.value / 100) * audioPlayer.duration;
    }
});
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const pauseButton = document.getElementById("pauseButton");

// Play a selected song
function playSong(song) {
    currentSongIndex = songs.indexOf(song);
    if (song.file !== "assets/music/sunshine.mp3") {
    alert("This song is not available yet. More music will be added soon!");
    return;
    }
    audioPlayer.src = song.file;
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;

    audioPlayer.play().then(() => {
        pauseButton.textContent = "⏸ Pause";
    }).catch(error => {
        console.error("Playback error:", error);
        alert("Unable to play this audio file.");
    });
}

// Find and play a song using its index
function playSongByIndex(index) {
    playSong(songs[index]);
}

// Play and pause button
pauseButton.addEventListener("click", () => {
    if (audioPlayer.paused) {
        if (!audioPlayer.src) {
            alert("Please select a song first!");
            return;
        }

        audioPlayer.play();
        pauseButton.textContent = "⏸ Pause";
    } else {
        audioPlayer.pause();
        pauseButton.textContent = "▶ Resume";
    }
});

function searchSongs() {

    const searchInput = document.getElementById("searchInput");

    const searchValue = searchInput.value.toLowerCase();

    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(searchValue) ||
        song.artist.toLowerCase().includes(searchValue)
    );

    const songContainer = document.getElementById("songContainer");

    if (filteredSongs.length === 0) {
    songContainer.innerHTML = "<p>No songs found. Try another search.</p>";}   
    else {
    songContainer.innerHTML = filteredSongs.map(song => `
        <div class="song-card">
            <div class="song-emoji">${song.emoji}</div>
            <h3>${song.title}</h3>

            <button class="play-button" onclick="playSongByIndex(${songs.indexOf(song)})">
                ▶ Play
            </button>

            <p>${song.artist}</p>
            <span>${song.mood}</span>
        </div>
    `).join("");
    }

    songContainer.scrollIntoView({
    behavior: "smooth",
    block: "start"
    });

    songContainer.innerHTML = filteredSongs.map(song => `
        <div class="song-card">

            <div class="song-emoji">${song.emoji}</div>

            <h3>${song.title}</h3>

            <button class="play-button" onclick="playSongByIndex(${songs.indexOf(song)})">
                ▶ Play
            </button>

           <button class="favourite-button ${favourites.some(favourite => favourite.title === song.title) ? "active" : ""}"
                onclick="toggleFavourite(${songs.indexOf(song)}); this.classList.toggle('active')">
                ♡
            </button>

            <p>${song.artist}</p>

            <span>${song.mood}</span>

        </div>
    `).join("");

    
}

// Search when the button is clicked
document.getElementById("searchButton").addEventListener("click", searchSongs);

// Search when Enter is pressed
document.getElementById("searchInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchSongs();
    }
});

function toggleFavourite(index) {
    const song = songs[index];

    const alreadyFavourite = favourites.some(
        favourite => favourite.title === song.title
    );

    if (alreadyFavourite) {
        favourites = favourites.filter(
            favourite => favourite.title !== song.title
        );
    } else {
        favourites.push(song);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));
    updateFavouritesCount();
}

function updateFavouritesCount() {
    document.getElementById("favouritesCount").textContent = favourites.length;
}

//Display favourite songs
function showFavourites() {
    const recommendationSection = document.querySelector(".recommendation-section");

    if (favourites.length === 0) {
        recommendationSection.innerHTML = `
            <h2>Your Favourites ❤️</h2>
            <p>You haven't added any favourite songs yet.</p>
        `;
        return;
    }

    recommendationSection.innerHTML = `
        <h2>Your Favourite Songs ❤️</h2>
        <p>All the songs you've saved in one place.</p>

        <div class="song-container">
            ${favourites.map(song => `
                <div class="song-card">
                    <div class="song-emoji">${song.emoji}</div>
                    <h3>${song.title}</h3>
                    <button class="favourite-play-button"
                        onclick="playSongByIndex(${songs.findIndex(originalSong => originalSong.title === song.title)})">
                        ▶ Play
                    </button>
                    <button class="favourite-button active"
                        onclick="toggleFavourite(${songs.findIndex(originalSong => originalSong.title === song.title)}); showFavourites(); updateFavouritesCount()"
                        ♥
                    </button>
                    <p>${song.artist}</p>
                    
                </div>
            `).join("")}
        </div>
    `;

    recommendationSection.scrollIntoView({
    behavior: "smooth"
    });
}

document.getElementById("favouritesLink").addEventListener("click", function(event) {
    event.preventDefault();
    showFavourites();
});

updateFavouritesCount();

document.addEventListener("DOMContentLoaded", function() {

    const backToTopButton = document.getElementById("backToTop");

    backToTopButton.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    window.addEventListener("scroll", function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

});

// Play previous song
previousButton.addEventListener("click", function() {
    if (currentSongIndex === -1) {
        alert("Please select a song first!");
        return;
    }

    let previousIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(songs[previousIndex]);
});

// Play next song
nextButton.addEventListener("click", function() {
    if (currentSongIndex === -1) {
        alert("Please select a song first!");
        return;
    }

    let nextIndex = (currentSongIndex + 1) % songs.length;
    playSong(songs[nextIndex]);
});

// Reset player when a song finishes
audioPlayer.addEventListener("ended", function() {
    pauseButton.textContent = "▶ Play";
    progressBar.value = 0;
    currentTime.textContent = "0:00";
});

document.getElementById("surpriseButton").addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * songs.length);
    const randomSong = songs[randomIndex];

    showRecommendations(randomSong.mood);

    setTimeout(function() {
        playSong(randomSong);
    }, 500);
});


const JAMENDO_CLIENT_ID = "f882d19b";

// Store songs received from Jamendo
let jamendoSongs = [];

async function loadJamendoSongs() {
    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=12&tags=pop&audioformat=mp32`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to connect to Jamendo.");
        }

        const data = await response.json();

        jamendoSongs = data.results.map(track => ({
            title: track.name,
            artist: track.artist_name,
            file: track.audio,
            image: track.image,
            shareurl: track.shareurl,
            license: track.license_ccurl,
            duration: track.duration
        }));

        console.log("Jamendo songs loaded:", jamendoSongs);
        console.table(jamendoSongs);
        displayJamendoSongs();

    } catch (error) {
        console.error("Jamendo loading error:", error);
    }
}

// Display Jamendo songs on the website
function displayJamendoSongs() {
    const container = document.getElementById("jamendoSongContainer");

    if (jamendoSongs.length === 0) {
        container.innerHTML = "<p>No songs available right now.</p>";
        return;
    }

    container.innerHTML = jamendoSongs.map((song, index) => `
        <div class="song-card">
            <img src="${song.image}" alt="${song.title}" class="album-cover">

            <h3>${song.title}</h3>
            <p>${song.artist}</p>

            <button class="play-button" onclick="playJamendoSongByIndex(${index})">
                ▶ Play
            </button>
        </div>
    `).join("");
}

// Play a Jamendo song by its index
function playJamendoSongByIndex(index) {
    const song = jamendoSongs[index];

    if (song) {
        playJamendoSong(song);
    }
}

// Play a Jamendo song
function playJamendoSong(song) {
    audioPlayer.pause();

    audioPlayer.src = song.file;

    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;

    audioPlayer.load();

    audioPlayer.play()
        .then(() => {
            pauseButton.textContent = "⏸ Pause";
        })
        .catch(error => {
            console.error("Playback error:", error);
            alert("This song couldn't be played. Please try another one.");
        });
}

// Fetch multiple songs when the website loads
loadJamendoSongs();

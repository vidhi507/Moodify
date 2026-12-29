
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

        localStorage.setItem("selectedMood", selectedMood);

        window.location.href = "discover.html";

    });
});
// Jamendo tags for each Moodify mood
const jamendoMoodTags = {
    Happy: "happy,upbeat",
    Sad: "sad,melancholic",
    Angry: "rock,metal",
    Relaxed: "ambient,chill",
    Romantic: "love,romantic",
    Motivated: "motivational,energetic"
};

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
    recommendationSection.innerHTML = `
        <h2>Music for your ${mood} mood</h2>

        <p>Here are some songs selected just for you.</p>

        <p class="mood-description">
            ${moodDescriptions[mood]}
        </p>
    `;

    loadJamendoByMood(mood);

    document.getElementById("discoverMusic").scrollIntoView({
        behavior: "smooth"
    });
}


const audioPlayer = document.getElementById("audioPlayer");
let currentSongIndex = -1;

const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const progressBar = document.getElementById("progressBar");

const volumeControl = document.getElementById("volumeControl");

// Set the initial volume and listen for changes
if (audioPlayer && volumeControl) {
    audioPlayer.volume = volumeControl.value;

    volumeControl.addEventListener("input", function() {
        audioPlayer.volume = volumeControl.value;
    });
}
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

// Convert seconds into minutes and seconds
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}


// Update progress bar while song plays
if (audioPlayer && progressBar && currentTime && duration) {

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
}
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const pauseButton = document.getElementById("pauseButton");

// Play a selected song
function playSong(song) {
    currentSongIndex = songs.indexOf(song);
    currentJamendoIndex = -1;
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
// Play and pause button
if (pauseButton && audioPlayer) {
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
}


async function searchSongs() {
    const searchInput = document.getElementById("searchInput");
    const searchValue = searchInput.value.trim();

    const container = document.getElementById("jamendoSongContainer");

    if (searchValue === "") {
        loadJamendoSongs();
        return;
    }

    container.innerHTML = "<p>Searching for music...</p>";

    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=12&search=${encodeURIComponent(searchValue)}&audioformat=mp32`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Search failed.");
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

        displayJamendoSongs();

        document.getElementById("discoverMusic").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        console.error("Jamendo search error:", error);
        container.innerHTML = "<p>Unable to search right now. Please try again.</p>";
    }
}


// Search when the button is clicked
// Search when the button is clicked
const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");

if (searchButton && searchInput) {
    searchButton.addEventListener("click", searchSongs);

    // Search when Enter is pressed
    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchSongs();
        }
    });
}


function toggleFavourite(song) {
    const alreadyFavourite = favourites.some(
        favourite => favourite.title === song.title &&
                     favourite.artist === song.artist
    );

    if (alreadyFavourite) {
        favourites = favourites.filter(
            favourite => !(favourite.title === song.title &&
                           favourite.artist === song.artist)
        );
    } else {
        favourites.push(song);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));
    updateFavouritesCount();
}


function updateFavouritesCount() {
    const favouritesCount = document.getElementById("favouritesCount");

    if (favouritesCount) {
        favouritesCount.textContent = favourites.length;
    }
}

//Display favourite songs
function showFavourites() {
    const container = document.getElementById("favouritesContainer");

    if (!container) return;

    if (favourites.length === 0) {
        container.innerHTML = `
            <p>You haven't added any favourite songs yet. ❤️</p>
        `;
        return;
    }

    container.innerHTML = favourites.map((song, index) => `
        <div class="song-card">

            ${song.image
                ? `<img src="${song.image}" alt="${song.title}" class="album-cover">`
                : `<div class="song-emoji">${song.emoji || "🎵"}</div>`
            }

            <h3>${song.title}</h3>
            <p>${song.artist}</p>

            <button class="favourite-play-button"
                onclick="playFavouriteSong(${index})">
                ▶ Play
            </button>

            <button class="favourite-button active"
                onclick="removeFavourite(${index})">
                ♥
            </button>

        </div>
    `).join("");
}


function playFavouriteSong(index) {
    const song = favourites[index];

    if (!song) return;

    if (song.file.startsWith("http")) {

        const jamendoFavourites = favourites.filter(
            favourite => favourite.file.startsWith("http")
        );

        jamendoSongs = jamendoFavourites;

        const songIndex = jamendoSongs.findIndex(
            favourite =>
                favourite.title === song.title &&
                favourite.artist === song.artist
        );

        playJamendoSongByIndex(songIndex);

    } else {
        playSong(song);
    }
}


function removeFavourite(index) {
    favourites.splice(index, 1);

    localStorage.setItem("favourites", JSON.stringify(favourites));

    updateFavouritesCount();
    showFavourites();

    // Refresh the Jamendo song cards
    displayJamendoSongs();
}



// Favourites now opens as a separate page

updateFavouritesCount();

document.addEventListener("DOMContentLoaded", function() {

    const backToTopButton = document.getElementById("backToTop");

    if (backToTopButton) {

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

    }

});

// Play previous song
if (previousButton) {
    previousButton.addEventListener("click", function() {

        if (currentJamendoIndex !== -1 && jamendoSongs.length > 0) {
            let previousIndex =
                (currentJamendoIndex - 1 + jamendoSongs.length) % jamendoSongs.length;

            playJamendoSongByIndex(previousIndex);
            return;
        }

        if (currentSongIndex !== -1) {
            let previousIndex =
                (currentSongIndex - 1 + songs.length) % songs.length;

            playSong(songs[previousIndex]);
            return;
        }

        alert("Please select a song first!");
    });
}

// Play next song
if (nextButton) {
    nextButton.addEventListener("click", function() {

        if (currentJamendoIndex !== -1 && jamendoSongs.length > 0) {
            let nextIndex = (currentJamendoIndex + 1) % jamendoSongs.length;
            playJamendoSongByIndex(nextIndex);
            return;
        }

        if (currentSongIndex !== -1) {
            let nextIndex = (currentSongIndex + 1) % songs.length;
            playSong(songs[nextIndex]);
            return;
        }

        alert("Please select a song first!");
    });
}
// Play next song
nextButton.addEventListener("click", function() {

    if (currentJamendoIndex !== -1 && jamendoSongs.length > 0) {
        let nextIndex = (currentJamendoIndex + 1) % jamendoSongs.length;
        playJamendoSongByIndex(nextIndex);
        return;
    }

    if (currentSongIndex !== -1) {
        let nextIndex = (currentSongIndex + 1) % songs.length;
        playSong(songs[nextIndex]);
        return;
    }

    alert("Please select a song first!");
});

// Automatically play the next song when one finishes
if (audioPlayer) {
    audioPlayer.addEventListener("ended", function() {

        progressBar.value = 0;
        currentTime.textContent = "0:00";

        if (currentJamendoIndex !== -1 && jamendoSongs.length > 0) {

            let nextIndex = (currentJamendoIndex + 1) % jamendoSongs.length;
            playJamendoSongByIndex(nextIndex);

        } else if (currentSongIndex !== -1) {

            let nextIndex = (currentSongIndex + 1) % songs.length;
            playSong(songs[nextIndex]);

        } else {

            pauseButton.textContent = "▶ Play";

        }

    });
}

const surpriseButton = document.getElementById("surpriseButton");

if (surpriseButton) {
    surpriseButton.addEventListener("click", function() {

        const moods = Object.keys(jamendoMoodTags);

        const randomMood = moods[
            Math.floor(Math.random() * moods.length)
        ];

        localStorage.setItem("selectedMood", randomMood);

        window.location.href = "discover.html";

    });
}



const JAMENDO_CLIENT_ID = "f882d19b";

// Store songs received from Jamendo
let jamendoSongs = [];
let currentJamendoIndex = -1;
// Search for songs using Jamendo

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


// Load Jamendo songs based on the selected mood
async function loadJamendoByMood(mood) {
    const tags = jamendoMoodTags[mood];

    if (!tags) return;

    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=12&tags=${encodeURIComponent(tags)}&audioformat=mp32`;

    const container = document.getElementById("jamendoSongContainer");

    if (!container) return;

    container.innerHTML = "<p>Finding music for your mood...</p>";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to load mood-based songs.");
        }

        const data = await response.json();

        jamendoSongs = data.results.map(track => ({
            title: track.name,
            artist: track.artist_name,
            file: track.audio,
            image: track.image,
            shareurl: track.shareurl,
            license: track.license_ccurl,
            duration: track.duration,
            mood: mood
        }));

        displayJamendoSongs();

    } catch (error) {
        console.error("Mood music error:", error);
        container.innerHTML = "<p>Unable to load songs. Please try again.</p>";
    }
}


// Display Jamendo songs on the website

function displayJamendoSongs() {
    const container = document.getElementById("jamendoSongContainer");
    if (!container) return;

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

            <button class="favourite-button ${
                favourites.some(favourite =>
                    favourite.title === song.title &&
                    favourite.artist === song.artist
                ) ? "active" : ""
            }"
                onclick='toggleFavourite(jamendoSongs[${index}]); displayJamendoSongs()'>
                ♡
            </button>
        </div>
    `).join("");
}


// Play a Jamendo song by its index
function playJamendoSongByIndex(index) {
    const song = jamendoSongs[index];

   if (song) {
        currentSongIndex = -1;
        currentJamendoIndex = index;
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
// Load Jamendo songs only on pages with a song container
// Load music when the page opens
if (document.getElementById("jamendoSongContainer")) {

    const savedMood = localStorage.getItem("selectedMood");

    if (savedMood) {
        localStorage.removeItem("selectedMood");
        showRecommendations(savedMood);
    } else {
        loadJamendoSongs();
    }

}

// Display favourites when the Favourites page opens
if (document.getElementById("favouritesContainer")) {
    showFavourites();
}

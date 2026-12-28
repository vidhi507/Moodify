
// Moodify - Mood-based music recommendations

const songs = [
    {
        title: "Sunshine Days",
        artist: "The Happy Notes",
        mood: "Happy",
        emoji: "☀️"
    },
    {
        title: "Golden Hour",
        artist: "Dreamy Sounds",
        mood: "Happy",
        emoji: "🌅"
    },
    {
        title: "Midnight Rain",
        artist: "Soft Echo",
        mood: "Sad",
        emoji: "🌧️"
    },
    {
        title: "Fading Memories",
        artist: "Silent Waves",
        mood: "Sad",
        emoji: "🌙"
    },
    {
        title: "Break the Silence",
        artist: "Rebel Hearts",
        mood: "Angry",
        emoji: "⚡"
    },
    {
        title: "Fire Within",
        artist: "The Rebels",
        mood: "Angry",
        emoji: "🔥"
    },
    {
        title: "Peaceful Mind",
        artist: "Nature Sounds",
        mood: "Relaxed",
        emoji: "🌿"
    },
    {
        title: "Ocean Breeze",
        artist: "Calm Collective",
        mood: "Relaxed",
        emoji: "🌊"
    },
    {
        title: "Endless Love",
        artist: "Velvet Voices",
        mood: "Romantic",
        emoji: "❤️"
    },
    {
        title: "Only You",
        artist: "Moonlight Duo",
        mood: "Romantic",
        emoji: "🌹"
    },
    {
        title: "Unstoppable",
        artist: "Rise Up",
        mood: "Motivated",
        emoji: "🚀"
    },
    {
        title: "Dream Big",
        artist: "Power Beats",
        mood: "Motivated",
        emoji: "💪"
    }
];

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

// Display songs based on selected mood
function showRecommendations(mood) {

    const filteredSongs = songs.filter(song => song.mood === mood);

    recommendationSection.innerHTML = `
        <h2>Music for your ${mood} mood</h2>

        <p>Here are some songs selected just for you.</p>

        <div class="song-container">

            ${filteredSongs.map(song => `
                <div class="song-card">

                    <div class="song-emoji">${song.emoji}</div>

                    <h3>${song.title}</h3>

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

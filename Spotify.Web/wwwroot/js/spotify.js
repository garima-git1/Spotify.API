let favoriteSongs = [];
let recentlyPlayed = [];

if (isLoggedIn) {

    recentlyPlayed =

        JSON.parse(

            localStorage.getItem(

                "recentlyPlayed_" +
                currentUserId

            )

        ) || [];
}
if (!isLoggedIn) {

    document.getElementById(
        "recentlyPlayedSection"
    ).style.display = "none";
}
function showLoader() {

    let loader =
        document.getElementById("loader");

    if (loader) {

        loader.style.display = "flex";
    }
}

function hideLoader() {

    let loader =
        document.getElementById("loader");

    if (loader) {

        loader.style.display = "none";
    }
}
if (typeof currentUserId !== "undefined") {
    fetch(
        `https://localhost:7041/api/Favorite/${currentUserId}`)

        .then(response => response.json())

        .then(data => {

            favoriteSongs =
                data.map(x => x.songId);
        });
}
window.songs = [
    "/songs/song1.mp3",
    "/songs/song2.mp3",
    "/songs/song3.mp3",
    "/songs/song4.mp3",
    "/songs/song5.mp3",
    "/songs/song6.mp3",
    "/songs/song7.mp3",
    "/songs/song8.mp3",
    "/songs/song9.mp3",
    "/songs/song10.mp3",

    // ED SHEERAN

    "/songs/song11.mp3",
    "/songs/song12.mp3",
    "/songs/song13.mp3",
    "/songs/song14.mp3",
    "/songs/song15.mp3",

    // THE WEEKND 

    "/songs/weeknd2.mp3",
    "/songs/weeknd3.mp3",
    "/songs/weeknd4.mp3",
    "/songs/weeknd5.mp3",
    "/songs/weeknd6.mp3",
    "/songs/weeknd7.mp3",
    "/songs/weeknd8.mp3",
    "/songs/weeknd9.mp3",
    "/songs/weeknd10.mp3",

    // DUA LIPA

    "/songs/dua2.mp3",
    "/songs/dua3.mp3",
    "/songs/dua4.mp3",
    "/songs/dua5.mp3",
    "/songs/dua6.mp3",
    "/songs/dua7.mp3",

    // CHARLIE PUTH

    "/songs/charlie2.mp3",
    "/songs/charlie3.mp3",
    "/songs/charlie4.mp3",
    "/songs/charlie5.mp3",
    "/songs/charlie6.mp3",
    "/songs/charlie7.mp3",
    "/songs/charlie8.mp3",

    // ALAN WALKER

    "/songs/alan2.mp3",
    "/songs/alan3.mp3",
    "/songs/alan4.mp3",
    "/songs/alan5.mp3",
    "/songs/alan6.mp3",
    "/songs/alan7.mp3",
    "/songs/alan8.mp3",
    "/songs/alan9.mp3",
    "/songs/alan10.mp3"
];

window.songNames = [

    // OLD SONGS

    "Shape Of You",
    "Perfect",
    "Believer",
    "Blinding Lights",
    "Closer",
    "Faded",
    "Attention",
    "Levitating",
    "Senorita",
    "Memories",

    // ED SHEERAN

    "Photograph",
    "Thinking Out Loud",
    "Bad Habits",
    "Castle On The Hill",
    "Shivers",

    // THE WEEKND

    "Save Your Tears",
    "Starboy",
    "Die For You",
    "Reminder",
    "Call Out My Name",
    "Often",
    "The Hills",
    "Earned It",
    "After Hours",

    // DUA LIPA

    "Dont Start Now",
    "New Rules",
    "Physical",
    "Break My Heart",
    "IDGAF",
    "Love Again",

    // CHARLIE PUTH

    "We Dont Talk Anymore",
    "One Call Away",
    "Left And Right",
    "Light Switch",
    "How Long",
    "Dangerously",
    "Cheating On You",

    // ALAN WALKER

    "Alone",
    "Darkside",
    "Sing Me To Sleep",
    "The Spectre",
    "On My Way",
    "Play",
    "Heading Home",
    "Diamond Heart",
    "Lily"
];

window.artistNames = [

    // OLD SONGS

    "Ed Sheeran",
    "Ed Sheeran",
    "Imagine Dragons",
    "The Weeknd",
    "Chainsmokers",
    "Alan Walker",
    "Charlie Puth",
    "Dua Lipa",
    "Shawn Mendes",
    "Maroon 5",

    // ED SHEERAN

    "Ed Sheeran",
    "Ed Sheeran",
    "Ed Sheeran",
    "Ed Sheeran",
    "Ed Sheeran",

    // THE WEEKND

    "The Weeknd",
    "The Weeknd",
    "The Weeknd",
    "The Weeknd",
    "The Weeknd",
    "The Weeknd",
    "The Weeknd",
    "The Weeknd",
    "The Weeknd",

    // DUA LIPA

    "Dua Lipa",
    "Dua Lipa",
    "Dua Lipa",
    "Dua Lipa",
    "Dua Lipa",
    "Dua Lipa",

    // CHARLIE PUTH

    "Charlie Puth",
    "Charlie Puth",
    "Charlie Puth",
    "Charlie Puth",
    "Charlie Puth",
    "Charlie Puth",
    "Charlie Puth",

    // ALAN WALKER

    "Alan Walker",
    "Alan Walker",
    "Alan Walker",
    "Alan Walker",
    "Alan Walker",
    "Alan Walker",
    "Alan Walker",
    "Alan Walker",
    "Alan Walker"
];

window.songImages = [

    // OLD SONGS

    "/images/song1.jpg",
    "/images/song2.jpg",
    "/images/song3.jpg",
    "/images/song4.jpg",
    "/images/song5.jpg",
    "/images/song6.jpg",
    "/images/song7.jpg",
    "/images/song8.jpg",
    "/images/song9.jpg",
    "/images/song10.jpg",

    // ED SHEERAN

    "/images/song11.jpg",
    "/images/song12.jpg",
    "/images/song13.jpg",
    "/images/song14.jpg",
    "/images/song15.jpg",

    // THE WEEKND

    "/images/weeknd2.jpg",
    "/images/weeknd3.jpg",
    "/images/weeknd4.jpg",
    "/images/weeknd5.jpg",
    "/images/weeknd6.jpg",
    "/images/weeknd7.jpg",
    "/images/weeknd8.jpg",
    "/images/weeknd9.jpg",
    "/images/weeknd10.jpg",

    // DUA LIPA

    "/images/dua2.jpg",
    "/images/dua3.jpg",
    "/images/dua4.jpg",
    "/images/dua5.jpg",
    "/images/dua6.jpg",
    "/images/dua7.jpg",

    // CHARLIE PUTH

    "/images/charlie2.jpg",
    "/images/charlie3.jpg",
    "/images/charlie4.jpg",
    "/images/charlie5.jpg",
    "/images/charlie6.jpg",
    "/images/charlie7.jpg",
    "/images/charlie8.jpg",

    // ALAN WALKER

    "/images/alan2.jpg",
    "/images/alan3.jpg",
    "/images/alan4.jpg",
    "/images/alan5.jpg",
    "/images/alan6.jpg",
    "/images/alan7.jpg",
    "/images/alan8.jpg",
    "/images/alan9.jpg",
    "/images/alan10.jpg"
];

let currentSongIndex = 0;

let currentAudio = new Audio();

const volumeBar =
    document.getElementById("volumeBar");

const muteBtn =
    document.getElementById("muteBtn");

let isPlaying = false;

// PLAY SONG

function playSong(songPath, songName, artistName, imagePath) {
    if (!isLoggedIn) {

        document.getElementById("loginPopup")
            .style.display = "flex";

        return;
    }
    // PREVIOUS SONG STOP

    currentAudio.pause();

    // NEW AUDIO

    currentAudio = new Audio(songPath);

    // PLAY SONG

    currentAudio.play();

    // PLAY STATE

    isPlaying = true;

    // SHOW PLAYER

    document.getElementById("musicPlayer")
        .style.display = "flex";

    // PLAY / PAUSE BUTTON

    document.getElementById("playPauseBtn")
        .innerText = "⏸";

    // SONG NAME

    document.getElementById("playerSongName")
        .innerText = songName;

    // ARTIST NAME

    document.getElementById("playerArtistName")
        .innerText = artistName;

    // SONG IMAGE

    document.getElementById("playerImage")
        .src = imagePath;

    // RECENTLY PLAYED

    addToRecentlyPlayed(
        songPath,
        songName,
        artistName,
        imagePath
    );

    // CURRENT SONG INDEX

    currentSongIndex =
        songs.findIndex(x => x === songPath);

    // SONG DURATION

    currentAudio.addEventListener("loadedmetadata", function () {

        document.getElementById("duration")
            .innerText =
            formatTime(currentAudio.duration);

    });

    // PROGRESS BAR

    currentAudio.addEventListener("timeupdate", function () {

        let progress =
            (currentAudio.currentTime /
                currentAudio.duration) * 100;

        document.getElementById("progressBar")
            .value = progress;

        document.getElementById("currentTime")
            .innerText =
            formatTime(currentAudio.currentTime);

    });

    // AUTO NEXT SONG

    currentAudio.addEventListener("ended", function () {

        nextSong();

    });
}
// PLAY / PAUSE

function togglePlay() {

    if (isPlaying) {

        currentAudio.pause();

        isPlaying = false;

        document.getElementById("playPauseBtn")
            .innerText = "▶";

    }
    else {

        currentAudio.play();

        isPlaying = true;

        document.getElementById("playPauseBtn")
            .innerText = "⏸";
    }
}

// NEXT SONG

function nextSong() {

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {

        currentSongIndex = 0;
    }

    playSong(
        songs[currentSongIndex],
        songNames[currentSongIndex],
        artistNames[currentSongIndex],
        songImages[currentSongIndex]
    );
}

// PREVIOUS SONG

function previousSong() {

    currentSongIndex--;

    if (currentSongIndex < 0) {

        currentSongIndex = songs.length - 1;
    }

    playSong(
        songs[currentSongIndex],
        songNames[currentSongIndex],
        artistNames[currentSongIndex],
        songImages[currentSongIndex]
    );
}

// TIME FORMAT

function formatTime(seconds) {

    let mins =
        Math.floor(seconds / 60);

    let secs =
        Math.floor(seconds % 60);

    if (secs < 10) {

        secs = "0" + secs;
    }

    return mins + ":" + secs;
}

function toggleSidebar() {

    document.getElementById("sidebar")
        .classList.toggle("hide");
}

// SLIDER POSITIONS

let trendingPosition = 0;
let mostPlayedPosition = 0;
let artistPosition = 0;
let recentPlayPosition = 0;

// SLIDE RIGHT

function slideRight(id) {

    const slider =
        document.getElementById(id);

    if (id === "trendingSlider") {

        trendingPosition -= 960;

        if (trendingPosition < -960) {

            trendingPosition = -960;
        }

        slider.style.transform =
            `translateX(${trendingPosition}px)`;
    }

    if (id === "recentlyPlayedSlider") {

        recentPlayPosition -= 960;

        if (recentPlayPosition < -960) {

            recentPlayPosition = -960;
        }

        slider.style.transform =
            `translateX(${recentPlayPosition}px)`;
    }

    if (id === "mostPlayedSlider") {

        mostPlayedPosition -= 960;

        if (mostPlayedPosition < -480) {

            mostPlayedPosition = -480;
        }

        slider.style.transform =
            `translateX(${mostPlayedPosition}px)`;
    }

    if (id === "artistSlider") {

        artistPosition -= 480;

        if (artistPosition < -480) {

            artistPosition = -480;
        }

        slider.style.transform =
            `translateX(${artistPosition}px)`;
    }
}

// SLIDE LEFT

function slideLeft(id) {

    const slider =
        document.getElementById(id);

    if (id === "trendingSlider") {

        trendingPosition += 960;

        if (trendingPosition > 0) {

            trendingPosition = 0;
        }

        slider.style.transform =
            `translateX(${trendingPosition}px)`;
    }

    if (id === "recentlyPlayedSlider") {

        recentPlayPosition += 960;

        if (recentPlayPosition > 0) {

            recentPlayPosition = 0;
        }

        slider.style.transform =
            `translateX(${recentPlayPosition}px)`;
    }

    if (id === "mostPlayedSlider") {

        mostPlayedPosition += 960;

        if (mostPlayedPosition > 0) {

            mostPlayedPosition = 0;
        }

        slider.style.transform =
            `translateX(${mostPlayedPosition}px)`;
    }

    if (id === "artistSlider") {

        artistPosition += 480;

        if (artistPosition > 0) {

            artistPosition = 0;
        }

        slider.style.transform =
            `translateX(${artistPosition}px)`;
    }
}

let progressBar =
    document.getElementById("progressBar");

if (progressBar) {

    progressBar.addEventListener("input", function () {

        let seekTime =
            (this.value / 100) *
            currentAudio.duration;

        currentAudio.currentTime =
            seekTime;
    });
}

function closePopup() {

    document.getElementById("loginPopup")
        .style.display = "none";
}
function toggleFavorite(element, songId) {

    // LOGIN CHECK

    if (!isLoggedIn) {

        window.location.href =
            "/Account/Login";

        return;
    }

    // CHECK CURRENT HEART

    let isFavorite =
        element.innerHTML.trim() === "❤";

    // REMOVE FAVORITE

    if (isFavorite) {
        showLoader();
        fetch(

            `https://localhost:7041/api/Favorite/${currentUserId}/${songId}`,

            {
                method: 'DELETE'
            })

            .then(response => {

                if (response.ok) {

                    // CHANGE HEART EVERYWHERE

                    let allHearts =
                        document.querySelectorAll(

                            `.heart-btn[data-song-id='${songId}']`
                        );

                    allHearts.forEach(heart => {

                        heart.innerHTML = "♡";
                        heart.classList.remove("active");
                    });

                    // REMOVE FROM ARRAY

                    favoriteSongs =
                        favoriteSongs.filter(
                            x => x != songId
                        );

                    // FAVORITE PAGE REMOVE

                    if (
                        window.location.pathname ===
                        "/Home/Favorite"
                    ) {

                        element.closest(
                            ".favorite-song")
                            .remove();
                    }
                }
            });
        setTimeout(() => {

            hideLoader();

        }, 100);
    }

    // ADD FAVORITE

    else {
        showLoader();
        fetch(
            'https://localhost:7041/api/Favorite',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({

                    userId: currentUserId,

                    songId: songId
                })
            })

            .then(response => {

                if (response.ok) {

                    // CHANGE HEART EVERYWHERE

                    let allHearts =
                        document.querySelectorAll(

                            `.heart-btn[data-song-id='${songId}']`
                        );

                    allHearts.forEach(heart => {

                        heart.innerHTML = "❤";
                        heart.classList.add("active");
                    });

                    // ADD IN ARRAY

                    if (
                        !favoriteSongs.includes(songId)
                    ) {

                        favoriteSongs.push(songId);
                    }
                }
            });
        setTimeout(() => {

            hideLoader();

        }, 100);
    }
}

window.playSong = playSong;


// FAVORITE PAGE SONGS

if (window.location.pathname === "/Home/Favorite") {
    showLoader();
    fetch(

        `https://localhost:7041/api/Favorite/${currentUserId}`)

        .then(response => response.json())

        .then(data => {

            let html = "";

            data.forEach(favorite => {

                let songIndex =
                    favorite.songId - 1;

                html += `

                <div class="favorite-song">

                    <div class="favorite-left">

                        <img src="${songImages[songIndex]}" />

                        <div>

                            <div class="favorite-song-name">

                                ${songNames[songIndex]}

                            </div>

                            <div class="favorite-artist">

                                ${artistNames[songIndex]}

                            </div>

                        </div>

                    </div>

                    <div class="favorite-right">

                        <button type="button"
                            class="favorite-play"

                            onclick="playSong(
                            songs[${songIndex}],
                            songNames[${songIndex}],
                            artistNames[${songIndex}],
                            songImages[${songIndex}]
                        )">

                            ▶ Play

                        </button>

                        <div class="favorite-heart heart-btn active"

                            data-song-id="${favorite.songId}"

                            onclick="toggleFavorite(
                            this,
                            ${favorite.songId})">

                            ❤

                        </div>

                    </div>

                </div>
                `;
            });

            document.getElementById(
                "favoriteSongs").innerHTML = html;
        });
    setTimeout(() => {

        hideLoader();

    }, 100);
}


// LOAD FAVORITES


if (isLoggedIn) {
    showLoader();
    fetch(

        `https://localhost:7041/api/Favorite/${currentUserId}`)

        .then(response => response.json())

        .then(data => {

            favoriteSongs =
                data.map(x => x.songId);

            data.forEach(favorite => {

                let hearts =
                    document.querySelectorAll(

                        `.heart-btn[data-song-id='${favorite.songId}']`
                    );

                hearts.forEach(heart => {

                    heart.innerHTML = "❤";

                    heart.classList.add("active");
                });
            });
        });
    setTimeout(() => {

        hideLoader();

    }, 100);
}


// GLOBAL SEARCH

const searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup",

        function () {

            let value =
                this.value.toLowerCase().trim();

            let resultDiv =
                document.getElementById(
                    "searchResults");

            // EMPTY SEARCH

            if (value === "") {

                resultDiv.innerHTML = "";

                document.querySelectorAll(
                    ".dashboard-section")
                    .forEach(section => {

                        section.style.display =
                            "block";
                    });

                return;
            }

            // HIDE DASHBOARD

            document.querySelectorAll(
                ".dashboard-section")
                .forEach(section => {

                    section.style.display =
                        "none";
                });

            // WAIT FOR FAVORITES

            setTimeout(() => {

                let html = "";

                let found = false;

                // SEARCH SONGS

                for (let i = 0;
                    i < songNames.length;
                    i++) {

                    let songName =
                        songNames[i]
                            .toLowerCase();

                    let artistName =
                        artistNames[i]
                            .toLowerCase();

                    if (
                        songName.includes(value)
                        ||
                        artistName.includes(value)
                    ) {

                        found = true;

                        html += `

                        <div class="search-song">

                            <div class="search-left">

                                <img src="${songImages[i]}" />

                                <div>

                                    <div class="search-song-name">

                                        ${songNames[i]}

                                    </div>

                                    <div class="search-artist">

                                        ${artistNames[i]}

                                    </div>

                                </div>

                            </div>

                            <div class="search-right">

                                <button class="search-play"

                                    onclick="playSong(
                                    '${songs[i]}',
                                    '${songNames[i]}',
                                    '${artistNames[i]}',
                                    '${songImages[i]}'
                                )">

                                    ▶ Play

                                </button>

                                <div class="heart-btn
                                ${favoriteSongs.indexOf(i + 1) !== -1 ? 'active' : ''}"

                                    data-song-id="${i + 1}"

                                    onclick="toggleFavorite(
                                    this,
                                    ${i + 1})">

                                    ${favoriteSongs.indexOf(i + 1) !== -1
                                                                ? '❤'
                                                                : '♡'}

                                </div>

                            </div>

                        </div>
                        `;
                    }
                }

                // NO RECORD

                if (!found) {

                    html = `

                    <div class="no-record">

                        No Record Found

                    </div>`;
                }

                resultDiv.innerHTML = html;

            }, 100);
        });
}
if (volumeBar) {

    volumeBar.addEventListener("input",

        function () {

            currentAudio.volume =
                this.value / 100;
        });
}

if (muteBtn) {
    muteBtn.addEventListener("click",

        function () {
            if (currentAudio.volume > 0) {
                currentAudio.volume = 0;

                volumeBar.value = 0;

                muteBtn.innerHTML = "🔇";
            }

            else {
                currentAudio.volume = 1;

                volumeBar.value = 100;

                muteBtn.innerHTML = "🔊";
            }
        });
}
function addToRecentlyPlayed(songPath, songName, artistName, songImage) {

    // REMOVE DUPLICATE

    recentlyPlayed =
        recentlyPlayed.filter(
            x => x.songName !== songName
        );

    // ADD NEW SONG TOP

    recentlyPlayed.unshift({

        songPath,
        songName,
        artistName,
        songImage
    });

    // MAX 10 SONGS

    if (recentlyPlayed.length > 10) {

        recentlyPlayed.pop();
    }
    localStorage.setItem(

        "recentlyPlayed_" + currentUserId,

        JSON.stringify(recentlyPlayed)
    );
    renderRecentlyPlayed();
}
renderRecentlyPlayed();
function renderRecentlyPlayed() {

    let container =
        document.getElementById(
            "recentlyPlayedSlider"
        );

    if (!container) return;

    let html = "";

    recentlyPlayed.forEach(song => {

        let songIndex =
            songs.indexOf(song.songPath);

        html += `

        <div class="song-card">

            <div class="heart-btn
            ${favoriteSongs.includes(songIndex + 1)
                ? 'active'
                : ''}"

                data-song-id="${songIndex + 1}"

                onclick="toggleFavorite(
                    this,
                    ${songIndex + 1}
                )">

                ${favoriteSongs.includes(songIndex + 1)
                ? '❤'
                : '♡'}

            </div>

            <img src="${song.songImage}"
                 class="song-image" />

            <h3>

                ${song.songName}

            </h3>

            <p>

                ${song.artistName}

            </p>

            <button class="play-btn"

                onclick="playSong(
                    '${song.songPath}',
                    '${song.songName}',
                    '${song.artistName}',
                    '${song.songImage}'
                )">

                ▶ Play

            </button>

        </div>
        `;
    });

    container.innerHTML = html;
}
function clearRecentlyPlayed() {

    recentlyPlayed = [];

    localStorage.removeItem(

        "recentlyPlayed_" +
        currentUserId
    );

    renderRecentlyPlayed();
}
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

                <div class="favorite-heart"
                    onclick="removeFavorite(${favorite.songId})">

                    ❤

                </div>

            </div>

        </div>
        `;
        });

        document.getElementById(
            "favoriteSongs").innerHTML = html;
    });

function removeFavorite(songId) {
    fetch(

        `https://localhost:7041/api/Favorite?userId=${currentUserId}&songId=${songId}`,

        {
            method: 'DELETE'
        })

        .then(response => {

            if (response.ok) {
                location.reload();
            }
        });
}
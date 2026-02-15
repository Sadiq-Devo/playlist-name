const songs = [
  { title: "Lose Yourself", artist: "Eminem", genre: "Hip Hop" },
  { title: "Billie Jean", artist: "Michael Jackson", genre: "Pop" },
  { title: "Meny Men", artist: "50 cent", genre: "Rap" },
];

function displaySongs(songList) {
  const container = document.getElementById("song-list");
  container.innerHTML = "";

  songList.forEach((song) => {
    const p = document.createElement("p");
    p.textContent = `${song.title} - ${song.artist} (${song.genre})`;
    container.appendChild(p);
  });
}
function filterSongs(genre) {
  if (genre === "All") {
    displaySongs(songs);
  } else {
    const filteredSongs = songs.filter((song) => song.genre === genre);
    displaySongs(filteredSongs);
  }
}

console.log("song-list element:",document.getElementById("songList"));
displaySongs(songs);

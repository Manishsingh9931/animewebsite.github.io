const animeList = [
  {
    title: "Attack on Titan",
    image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
  },
  {
    title: "Demon Slayer",
    image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
  },
  {
    title: "My Hero Academia",
    image: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
  },
  {
    title: "Jujutsu Kaisen",
    image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
  },
];

function loadAnimeCards() {
  const container = document.getElementById('anime-list');
  animeList.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <img src="${anime.image}" alt="${anime.title}" />
      <h3>${anime.title}</h3>
    `;
    container.appendChild(card);
  });
}

document.getElementById('toggle-theme').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

window.onload = loadAnimeCards;

const movies = [
  {
    title: "Inception",
    rating: 8.8,
    image: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"
  },
  {
    title: "Interstellar",
    rating: 8.6,
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    title: "The Dark Knight",
    rating: 9.0,
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  }
];

const movieContainer = document.getElementById("movieContainer");

movies.forEach(movie => {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  card.innerHTML = `
    <img src="${movie.image}" alt="${movie.title}">
    <div class="movie-info">
      <h3>${movie.title}</h3>
      <span>⭐ ${movie.rating}</span>
    </div>
  `;

  movieContainer.appendChild(card);
});

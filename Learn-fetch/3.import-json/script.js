// সরাসরি JSON ফাইল ইমপোর্ট করা
import moviesData from './data/movies.json' with { type: 'json' };

const container = document.getElementById("movie-container");

if (container) {
    moviesData.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <div class="poster-container">
                <span class="movie-badge">${movie.badge}</span>
                <img class="poster-image" src="${movie.image}" alt="${movie.title}">
                <div class="poster-overlay"></div>
            </div>
            <div class="movie-details">
                <h2 class="movie-title">${movie.title}</h2>
                <p class="movie-tagline">${movie.tagline}</p>
                
                <div class="movie-meta">
                    <span><strong>YEAR:</strong> ${movie.year}</span>
                    <span><strong>TIME:</strong> ${movie.duration}</span>
                    <span><strong>TYPE:</strong> ${movie.genre}</span>
                </div>
                
                <div class="movie-credits">
                    <p><strong>Directed by:</strong> ${movie.director}</p>
                    <p><strong>Written by:</strong> ${movie.writer}</p>
                    <p><strong>Produced by:</strong> ${movie.producer}</p>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}
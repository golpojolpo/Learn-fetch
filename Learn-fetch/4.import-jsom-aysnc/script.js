const container = document.getElementById("movie-container");

// JSON ফাইল লোড করার জন্য ফাংশন
async function loadMovies() {
    try {
        // ১. fetch এর মাধ্যমে json ফাইলটি নিয়ে আসা
        const response = await fetch('./data/movies.json');
        
        // ২. রেসপন্সকে জাভাস্ক্রিপ্ট অবজেক্টে রূপান্তর করা
        const moviesData = await response.json();

        // ৩. ডাইনামিকালি কার্ড রেন্ডার করা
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
    } catch (error) {
        console.error("Error loading JSON data:", error);
    }
}

// ফাংশনটি কল করা
loadMovies();
// ১. আপনার কার্ড ডাটা Array Object
const moviesData = [
    {
        title: "REGISTA FC",
        tagline: "The Beautiful Game, Directed.",
        badge: "FOOTBALL CINEMA",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROKW4XrIl4Hh5lrXGMN8wnC3hFx939jGSHuA&s", // ডেমো ফুটবল ইমেজ
        year: "2025",
        duration: "120 MIN",
        genre: "TACTICS",
        director: "NEXT.JS",
        writer: "PRISMA",
        producer: "SUPABASE"
    },
    {
        title: "TOUCHLINE",
        tagline: "A Cinematic Journey into Deep Tactics.",
        badge: "4K ULTRA",
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&auto=format&fit=crop", // আরেকটি ডেমো ইমেজ
        year: "2026",
        duration: "145 MIN",
        genre: "DRAMA / SPORTS",
        director: "REACT NATIVE",
        writer: "TAILWIND",
        producer: "VERCEL"
    },
    {
        title: "TOUCHLINE",
        tagline: "A Cinematic Journey into Deep Tactics.",
        badge: "4K ULTRA",
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&auto=format&fit=crop", // আরেকটি ডেমো ইমেজ
        year: "2026",
        duration: "145 MIN",
        genre: "DRAMA / SPORTS",
        director: "REACT NATIVE",
        writer: "TAILWIND",
        producer: "VERCEL"
    }
];

// ২. HTML কন্টেইনার সিলেক্ট করা
const container = document.getElementById("movie-container");

// ৩. Array থেকে ডেটা নিয়ে লুপের মাধ্যমে কার্ড জেনারেট করা
moviesData.forEach(movie => {
    // একটি নতুন div তৈরি করা
    const card = document.createElement("div");
    card.classList.add("movie-card");

    // কার্ডের ভেতরের HTML স্ট্রাকচার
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

    // কন্টেইনারে কার্ডটি পুশ করা
    container.appendChild(card);
});
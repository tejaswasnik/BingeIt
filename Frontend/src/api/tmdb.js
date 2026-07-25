export const endpoints = {
    trendingMovies: "/trending/movie/week",
    popularMovies: "/movie/popular",
    topRatedMovies: "/movie/top_rated",
    upcomingMovies: "/movie/upcoming",

    popularTV: "/tv/popular",

    movieDetails: (id) => `/movie/${id}`,

    movieCredits: (id) => `/movie/${id}/credits`,

    movieVideos: (id) => `/movie/${id}/videos`,

    movieImages: (id) => `/movie/${id}/images`,

    recommendations: (id) => `/movie/${id}/recommendations`
};
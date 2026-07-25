import React from "react";
import Navbar from "../../../components/Navbar/components/Navbar";
import MovieCard from "../../../components/MovieCard/components/MovieCard";
import "../styles/seriesdetails.scss";
import {
  RiArrowLeftSLine,
  RiPlayFill,
  RiPlayCircleFill,
  RiStarFill,
  RiStarHalfFill,
  RiShareLine,
  RiHeartLine,
  RiAddLine,
  RiTimeLine,
  RiThumbUpFill,
  RiThumbDownLine,
  RiArrowLeftLine,
  RiArrowRightLine,
} from "@remixicon/react";

const SeriesDetails = () => {
  // Hardcoded series data for structure/design
  const series = {
    title: "ABOUT THE SERIES",
    name: "Stranger Things",
    backdrop:
      "https://image.tmdb.org/t/p/original/56v2KjBlYj4YPOeWXiPHjCEIXCe.jpg",
    poster:
      "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    year: "2016 – 2025",
    seasons: 5,
    episodes: 42,
    rating: 8.7,
    genre: ["Sci-Fi", "Horror", "Drama"],
    certification: "TV-14",
    status: "Ended",
    network: "Netflix",
    synopsis:
      "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl. Set in the 1980s in the fictional town of Hawkins, Indiana, the series follows a group of kids who confront dangerous creatures from a parallel dimension known as the Upside Down.",
    creator: "The Duffer Brothers",
    creatorRole: "Creator / Writer / Executive Producer",
    cast: [
      {
        name: "Millie Bobby Brown",
        role: "Eleven",
        avatar:
          "https://image.tmdb.org/t/p/w185/1S9tb9LXJKMV2sYVnRkjL1IUGO6.jpg",
      },
      {
        name: "Finn Wolfhard",
        role: "Mike Wheeler",
        avatar:
          "https://image.tmdb.org/t/p/w185/5Ixf0Qf7KXuc7ingjrCMq1o5VPp.jpg",
      },
      {
        name: "David Harbour",
        role: "Jim Hopper",
        avatar:
          "https://image.tmdb.org/t/p/w185/chPekukMF5SNnW6b22NbYPqAR0i.jpg",
      },
      {
        name: "Winona Ryder",
        role: "Joyce Byers",
        avatar:
          "https://image.tmdb.org/t/p/w185/5KmyylAMFigVEVoHQppE9nNdEzr.jpg",
      },
    ],
    currentSeason: {
      number: 1,
      title: "Season 1",
      episodes: [
        {
          id: 1,
          number: 1,
          title: "Chapter One: The Vanishing of Will Byers",
          duration: "48 min",
          thumbnail:
            "https://image.tmdb.org/t/p/w500/56v2KjBlYj4YPOeWXiPHjCEIXCe.jpg",
          description:
            "On his way home from a friend's house, young Will sees something terrifying. Nearby, a sinister secret lurks just below the surface.",
        },
        {
          id: 2,
          number: 2,
          title: "Chapter Two: The Weirdo on Maple Street",
          duration: "55 min",
          thumbnail:
            "https://image.tmdb.org/t/p/w500/lueNe4WnzxaGrdVMnah5YPwYwXS.jpg",
          description:
            "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
        },
        {
          id: 3,
          number: 3,
          title: "Chapter Three: Holly, Jolly",
          duration: "51 min",
          thumbnail:
            "https://image.tmdb.org/t/p/w500/vxDchf27GexjHGzfLKPzRuMKPMo.jpg",
          description:
            "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
        },
        {
          id: 4,
          number: 4,
          title: "Chapter Four: The Body",
          duration: "50 min",
          thumbnail:
            "https://image.tmdb.org/t/p/w500/56v2KjBlYj4YPOeWXiPHjCEIXCe.jpg",
          description:
            "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover. Nancy and Jonathan form an unlikely alliance.",
        },
        {
          id: 5,
          number: 5,
          title: "Chapter Five: The Flea and the Acrobat",
          duration: "52 min",
          thumbnail:
            "https://image.tmdb.org/t/p/w500/lueNe4WnzxaGrdVMnah5YPwYwXS.jpg",
          description:
            "Hopper breaks into the lab while Nancy and Jonathan confront the darkness that's spreading through Hawkins. The kids ask Mr. Clarke about inter-dimensional travel.",
        },
      ],
    },
    photos: [
      "https://image.tmdb.org/t/p/w500/56v2KjBlYj4YPOeWXiPHjCEIXCe.jpg",
      "https://image.tmdb.org/t/p/w500/lueNe4WnzxaGrdVMnah5YPwYwXS.jpg",
      "https://image.tmdb.org/t/p/w500/vxDchf27GexjHGzfLKPzRuMKPMo.jpg",
      "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg",
    ],
    ratings: {
      critic: 88,
      audience: 89,
      imdb: 87,
      totalVotes: "342,200",
    },
    reviews: [
      {
        user: "Nostalgia_Fan",
        avatar: "https://i.pravatar.cc/60?img=15",
        rating: 5,
        text: "A phenomenal blend of 80s nostalgia and genuine horror. The young cast delivers performances way beyond their years. This show single-handedly brought back my love for sci-fi.",
        likes: 412,
        date: "3 days ago",
      },
      {
        user: "SeriesCritic",
        avatar: "https://i.pravatar.cc/60?img=22",
        rating: 4.5,
        text: "The Duffer Brothers have crafted a masterpiece. The pacing, the soundtrack, and the character development are all top-tier. Some later seasons don't quite match S1 but still excellent.",
        likes: 287,
        date: "1 week ago",
      },
    ],
    similar: [
      {
        id: 101,
        title: "Dark",
        year: 2017,
        rating: 8.8,
        poster:
          "https://image.tmdb.org/t/p/w300/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
      },
      {
        id: 102,
        title: "The OA",
        year: 2016,
        rating: 7.8,
        poster:
          "https://image.tmdb.org/t/p/w300/ppSoQJuPQaE26yflGiFPjfJYPRl.jpg",
      },
      {
        id: 103,
        title: "Black Mirror",
        year: 2011,
        rating: 8.8,
        poster:
          "https://image.tmdb.org/t/p/w300/7PRddO7z7mcPi21nZTCMGShAyy1.jpg",
      },
      {
        id: 104,
        title: "Severance",
        year: 2022,
        rating: 8.7,
        poster:
          "https://image.tmdb.org/t/p/w300/lFf6LLrQjYVHmr2tFnLrM9KHzOB.jpg",
      },
      {
        id: 105,
        title: "The Haunting of Hill House",
        year: 2018,
        rating: 8.6,
        poster:
          "https://image.tmdb.org/t/p/w300/oGisEJt5MPhPIRVbrPGzVORUWJB.jpg",
      },
      {
        id: 106,
        title: "Westworld",
        year: 2016,
        rating: 8.5,
        poster:
          "https://image.tmdb.org/t/p/w300/y55oBgC2x0BTjGIpS26JApFjKXI.jpg",
      },
      {
        id: 107,
        title: "Midnight Mass",
        year: 2021,
        rating: 7.7,
        poster:
          "https://image.tmdb.org/t/p/w300/eyMRKftaZqBqiMF3nCjkrTp3VHj.jpg",
      },
    ],
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<RiStarFill key={`full-${i}`} size={14} />);
    }
    if (hasHalf) {
      stars.push(<RiStarHalfFill key="half" size={14} />);
    }
    return stars;
  };

  return (
    <div className="series-details-page">
      {/* ─── NAVBAR ─── */}
      <nav>
        <Navbar />
      </nav>

      {/* ─── ABOUT THE SERIES ─── */}
      <section className="about-series" id="about-section">
        <div className="about-series__top">
          <div className="about-series__heading-row">
            <h2 className="section-heading">About the Series</h2>
            <span className="about-series__status">{series.status}</span>
          </div>

          <div className="about-series__main">
            <div className="about-series__poster">
              <img src={series.poster} alt={series.name} />
            </div>

            <div className="about-series__info">
              <div className="about-series__meta">
                <span className="about-series__tag">{series.certification}</span>
                <span>{series.year}</span>
                <span className="about-series__dot">•</span>
                <span>{series.seasons} Seasons</span>
                <span className="about-series__dot">•</span>
                <span>{series.episodes} Episodes</span>
                <span className="about-series__dot">•</span>
                <div className="about-series__imdb">
                  <RiStarFill size={14} className="about-series__star" />
                  <span>{series.rating}</span>
                </div>
              </div>

              <p className="about-series__synopsis">{series.synopsis}</p>

              <div className="about-series__genres">
                {series.genre.map((g) => (
                  <span key={g} className="about-series__genre-tag">
                    {g}
                  </span>
                ))}
              </div>

              <div className="about-series__actions">
                <button className="about-series__btn about-series__btn--start" id="start-series-btn">
                  <RiPlayFill size={16} />
                  Start Series
                </button>
                <button className="about-series__icon-btn" aria-label="Add to watchlist">
                  <RiAddLine size={18} />
                </button>
                <button className="about-series__icon-btn" aria-label="Share">
                  <RiShareLine size={18} />
                </button>
                <button className="about-series__icon-btn" aria-label="Favourite">
                  <RiHeartLine size={18} />
                </button>
              </div>
            </div>

            <div className="about-series__right">
              <div className="about-series__creator">
                <span className="about-series__label">Created by</span>
                <h3 className="about-series__creator-name">{series.creator}</h3>
                <span className="about-series__creator-role">{series.creatorRole}</span>
              </div>
              <div className="about-series__cast">
                <span className="about-series__label">Top Cast</span>
                <div className="about-series__cast-avatars">
                  {series.cast.map((member) => (
                    <div className="about-series__cast-member" key={member.name}>
                      <img src={member.avatar} alt={member.name} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EPISODES ─── */}
      <section className="episodes" id="episodes-section">
        <div className="episodes__header">
          <h2 className="section-heading">
            {series.currentSeason.title}
          </h2>
          <select className="episodes__season-select" defaultValue={series.currentSeason.number}>
            {[...Array(series.seasons)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                Season {i + 1}
              </option>
            ))}
          </select>
        </div>

        <div className="episodes__list">
          {series.currentSeason.episodes.map((ep) => (
            <div className="episodes__card" key={ep.id}>
              <div className="episodes__thumbnail">
                <img src={ep.thumbnail} alt={ep.title} loading="lazy" />
                <div className="episodes__play-overlay">
                  <RiPlayCircleFill size={36} />
                </div>
                <span className="episodes__ep-number">E{ep.number}</span>
              </div>
              <div className="episodes__info">
                <div className="episodes__title-row">
                  <h4 className="episodes__title">{ep.title}</h4>
                  <span className="episodes__duration">
                    <RiTimeLine size={13} />
                    {ep.duration}
                  </span>
                </div>
                <p className="episodes__description">{ep.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PHOTOS & VIDEOS ─── */}
      <section className="sd-media" id="media-section">
        <h2 className="section-heading">Photos & Videos</h2>
        <div className="sd-media__grid">
          {series.photos.map((photo, idx) => (
            <div
              className={`sd-media__item ${idx === 0 ? "sd-media__item--featured" : ""}`}
              key={idx}
            >
              <img src={photo} alt={`Scene ${idx + 1}`} />
              {idx === 0 && (
                <div className="sd-media__play-overlay">
                  <RiPlayCircleFill size={42} />
                  <span>Official Trailer</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─── RATINGS ─── */}
      <section className="sd-ratings" id="ratings-section">
        <h2 className="section-heading">Ratings</h2>
        <div className="sd-ratings__content">
          <div className="sd-ratings__bars">
            <div className="sd-ratings__bar-row">
              <span className="sd-ratings__bar-label">Critic Score</span>
              <div className="sd-ratings__bar-track">
                <div
                  className="sd-ratings__bar-fill sd-ratings__bar-fill--critic"
                  style={{ width: `${series.ratings.critic}%` }}
                />
              </div>
              <span className="sd-ratings__bar-value">{series.ratings.critic}%</span>
            </div>
            <div className="sd-ratings__bar-row">
              <span className="sd-ratings__bar-label">Audience Score</span>
              <div className="sd-ratings__bar-track">
                <div
                  className="sd-ratings__bar-fill sd-ratings__bar-fill--audience"
                  style={{ width: `${series.ratings.audience}%` }}
                />
              </div>
              <span className="sd-ratings__bar-value">{series.ratings.audience}%</span>
            </div>
            <div className="sd-ratings__bar-row">
              <span className="sd-ratings__bar-label">IMDb Rating</span>
              <div className="sd-ratings__bar-track">
                <div
                  className="sd-ratings__bar-fill sd-ratings__bar-fill--imdb"
                  style={{ width: `${series.ratings.imdb}%` }}
                />
              </div>
              <span className="sd-ratings__bar-value">{series.ratings.imdb}%</span>
            </div>
          </div>

          <div className="sd-ratings__cards">
            <div className="sd-ratings__card sd-ratings__card--green">
              <span className="sd-ratings__card-value">{series.ratings.critic}%</span>
              <span className="sd-ratings__card-label">Critic</span>
            </div>
            <div className="sd-ratings__card sd-ratings__card--yellow">
              <span className="sd-ratings__card-value">{series.ratings.audience}%</span>
              <span className="sd-ratings__card-label">Audience</span>
            </div>
            <div className="sd-ratings__card sd-ratings__card--blue">
              <span className="sd-ratings__card-value">{series.ratings.totalVotes}</span>
              <span className="sd-ratings__card-label">Votes</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── AUDIENCE REVIEWS ─── */}
      <section className="sd-reviews" id="reviews-section">
        <div className="sd-reviews__header">
          <h2 className="section-heading">Audience Reviews</h2>
          <span className="sd-reviews__count">{series.reviews.length} reviews</span>
        </div>
        <div className="sd-reviews__grid">
          {series.reviews.map((review, idx) => (
            <div className="sd-reviews__card" key={idx}>
              <div className="sd-reviews__card-header">
                <img
                  className="sd-reviews__avatar"
                  src={review.avatar}
                  alt={review.user}
                />
                <div className="sd-reviews__user-info">
                  <span className="sd-reviews__username">{review.user}</span>
                  <div className="sd-reviews__stars">{renderStars(review.rating)}</div>
                </div>
              </div>
              <p className="sd-reviews__text">{review.text}</p>
              <div className="sd-reviews__card-footer">
                <div className="sd-reviews__reactions">
                  <button className="sd-reviews__react-btn">
                    <RiThumbUpFill size={14} />
                    <span>{review.likes}</span>
                  </button>
                  <button className="sd-reviews__react-btn">
                    <RiThumbDownLine size={14} />
                  </button>
                </div>
                <span className="sd-reviews__date">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MORE SERIES LIKE THIS ─── */}
      <section className="sd-similar" id="similar-section">
        <div className="sd-similar__header">
          <h2 className="section-heading">More Shows Like This</h2>
          <div className="sd-similar__nav-arrows">
            <button className="sd-similar__arrow" aria-label="Previous">
              <RiArrowLeftLine size={18} />
            </button>
            <button className="sd-similar__arrow" aria-label="Next">
              <RiArrowRightLine size={18} />
            </button>
          </div>
        </div>
        <div className="sd-similar__scroll">
          {series.similar.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="sd-footer">
        <div className="sd-footer__brand">
          BINGE<span>IT</span>
        </div>
        <div className="sd-footer__links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
          <a href="#">© 2025 BingeIt</a>
        </div>
      </footer>
    </div>
  );
};

export default SeriesDetails;

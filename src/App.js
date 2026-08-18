import React, { useState, useMemo } from 'react';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [watchlist, setWatchlist] = useState([]);
  const [showWatchlist, setShowWatchlist] = useState(false);

  const movies = useMemo(() => [
    { id: 1, title: 'The Shawshank Redemption', rating: 9.3, year: 1994, genre: ['Drama'], poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop', description: 'Two imprisoned men bond over years, finding solace and eventual redemption.' },
    { id: 2, title: 'The Godfather', rating: 9.2, year: 1972, genre: ['Crime', 'Drama'], poster: 'https://images.unsplash.com/photo-1533613220915-609f21a91335?w=300&h=450&fit=crop', description: 'The story of the Corleone crime family and the transformation of Michael Corleone.' },
    { id: 3, title: 'The Dark Knight', rating: 9.0, year: 2008, genre: ['Action', 'Crime', 'Drama'], poster: 'https://images.unsplash.com/photo-1544716278-ca5e3af4abd8?w=300&h=450&fit=crop', description: 'Batman faces the Joker, a criminal mastermind who wants to plunge the city into chaos.' },
    { id: 4, title: 'Pulp Fiction', rating: 8.9, year: 1994, genre: ['Crime', 'Drama'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'Various interconnected stories of Los Angeles criminals, framed around a central plot.' },
    { id: 5, title: 'Inception', rating: 8.8, year: 2010, genre: ['Sci-Fi', 'Thriller'], poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop', description: 'A skilled thief who steals corporate secrets through dream-sharing technology.' },
    { id: 6, title: 'Forrest Gump', rating: 8.8, year: 1994, genre: ['Drama', 'Romance'], poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&h=450&fit=crop', description: 'The life of a simple man who witnesses and unwittingly influences several defining events.' },
    { id: 7, title: 'The Matrix', rating: 8.7, year: 1999, genre: ['Sci-Fi', 'Action'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'A computer hacker learns the truth about the world and his role in the war against control.' },
    { id: 8, title: 'Parasite', rating: 8.5, year: 2019, genre: ['Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'A poor family schemes their way into employment at a wealthy household.' },
    { id: 9, title: 'Interstellar', rating: 8.6, year: 2014, genre: ['Sci-Fi', 'Drama'], poster: 'https://images.unsplash.com/photo-1526208175166-93e33800a0e4?w=300&h=450&fit=crop', description: 'A team of explorers travel through a wormhole in space to find a new habitable planet.' },
    { id: 10, title: 'Avengers: Endgame', rating: 8.4, year: 2019, genre: ['Action', 'Adventure', 'Sci-Fi'], poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=300&h=450&fit=crop', description: 'After Thanos wipes out half of all life, the Avengers work to reverse his actions.' },
    { id: 11, title: 'Oppenheimer', rating: 8.2, year: 2023, genre: ['Biography', 'Drama', 'History'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'The life of J. Robert Oppenheimer and his role in the development of the atomic bomb.' },
    { id: 12, title: 'Dune: Part Two', rating: 8.0, year: 2024, genre: ['Sci-Fi', 'Adventure', 'Drama'], poster: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=450&fit=crop', description: 'Paul Atreides continues his journey to fulfill his destiny and seek vengeance.' },
    { id: 13, title: 'Fight Club', rating: 8.8, year: 1999, genre: ['Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club.' },
    { id: 14, title: 'The Silence of the Lambs', rating: 8.6, year: 1991, genre: ['Crime', 'Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'A young FBI cadet must receive the help of an incarcerated serial killer to catch another killer.' },
    { id: 15, title: 'Saving Private Ryan', rating: 8.6, year: 1998, genre: ['Drama', 'War'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'Following the Normandy Landings, a group of soldiers go on a mission to bring home Private James Ryan.' },
    { id: 16, title: 'The Green Mile', rating: 8.6, year: 1999, genre: ['Crime', 'Drama', 'Fantasy'], poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop', description: 'The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder.' },
    { id: 17, title: 'Se7en', rating: 8.6, year: 1995, genre: ['Crime', 'Drama', 'Mystery'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'Two detectives hunt a serial killer who uses the seven deadly sins as his motives.' },
    { id: 18, title: 'The Usual Suspects', rating: 8.5, year: 1995, genre: ['Crime', 'Drama', 'Mystery'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'A sole survivor tells of the twisty events leading up to a horrific gun battle.' },
    { id: 19, title: 'Back to the Future', rating: 8.5, year: 1985, genre: ['Adventure', 'Comedy', 'Sci-Fi'], poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop', description: 'A teenager is accidentally sent 30 years into the past and must ensure his parents fall in love.' },
    { id: 20, title: 'Gladiator', rating: 8.5, year: 2000, genre: ['Action', 'Adventure', 'Drama'], poster: 'https://images.unsplash.com/photo-1526208175166-93e33800a0e4?w=300&h=450&fit=crop', description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.' },
    { id: 21, title: 'The Departed', rating: 8.5, year: 2006, genre: ['Crime', 'Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&h=450&fit=crop', description: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang.' },
    { id: 22, title: 'The Lion King', rating: 8.5, year: 1994, genre: ['Animation', 'Adventure', 'Drama'], poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=300&h=450&fit=crop', description: 'Lion prince Simba flees his kingdom after the death of his father, only to learn the truth.' },
    { id: 23, title: 'Jurassic Park', rating: 8.2, year: 1993, genre: ['Action', 'Adventure', 'Sci-Fi'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'A pragmatic paleontologist tours an almost complete theme park with a couple and their kids.' },
    { id: 24, title: 'Titanic', rating: 7.8, year: 1997, genre: ['Drama', 'Romance'], poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop', description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious ill-fated R.M.S. Titanic.' },
    { id: 25, title: 'Toy Story', rating: 8.3, year: 1995, genre: ['Animation', 'Adventure', 'Comedy'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'A cowboy doll is profoundly threatened when a new spaceman action figure supplants him.' },
    { id: 26, title: 'The Shining', rating: 8.4, year: 1980, genre: ['Drama', 'Horror'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'A family isolated by heavy snow in a remote hotel descends into madness.' },
    { id: 27, title: 'Jaws', rating: 8.0, year: 1975, genre: ['Adventure', 'Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop', description: 'When a killer shark unleashes chaos on a beach community, the police chief takes action.' },
    { id: 28, title: 'Schindler\'s List', rating: 8.9, year: 1993, genre: ['Biography', 'Drama', 'History'], poster: 'https://images.unsplash.com/photo-1526208175166-93e33800a0e4?w=300&h=450&fit=crop', description: 'In German-occupied Poland during WWII, industrialist Oskar Schindler gradually becomes concerned with his plight of his Jewish workforce.' },
    { id: 29, title: 'The Pursuit of Happyness', rating: 8.2, year: 2006, genre: ['Biography', 'Drama'], poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&h=450&fit=crop', description: 'A struggling salesman takes custody of his son as he\'s poised to begin a life-changing professional endeavor.' },
    { id: 30, title: 'Good Will Hunting', rating: 8.3, year: 1997, genre: ['Drama', 'Romance'], poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=300&h=450&fit=crop', description: 'A working-class genius takes on stand-up mathematics and true love.' },
    { id: 31, title: 'American History X', rating: 8.4, year: 1998, genre: ['Crime', 'Drama'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'A former neo-nazi skinhead tries to prevent his younger brother from going down the same dark path.' },
    { id: 32, title: 'Requiem for a Dream', rating: 8.4, year: 2000, genre: ['Drama'], poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop', description: 'The destructive nature of addiction as four characters lose themselves in hermitic, addictive routines.' },
    { id: 33, title: 'The Prestige', rating: 8.5, year: 2006, genre: ['Drama', 'Mystery', 'Sci-Fi'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion.' },
    { id: 34, title: 'Memento', rating: 8.4, year: 2000, genre: ['Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'A man with short-term memory loss attempts to track down his wife\'s murderer.' },
    { id: 35, title: 'The Sixth Sense', rating: 8.1, year: 1999, genre: ['Drama', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop', description: 'A frightened boy who communicates with ghosts seeks the help of a disheartened child psychologist.' },
    { id: 36, title: 'Forrest Gump', rating: 8.8, year: 1994, genre: ['Drama', 'Romance'], poster: 'https://images.unsplash.com/photo-1526208175166-93e33800a0e4?w=300&h=450&fit=crop', description: 'The life of a simple man who witnesses and unwittingly influences several defining events.' },
    { id: 37, title: 'Gladiator II', rating: 7.5, year: 2024, genre: ['Action', 'Adventure', 'Drama'], poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&h=450&fit=crop', description: 'Years after witnessing gladiators battle to the death, Lucius is forced into the arena.' },
    { id: 38, title: 'The Conjuring', rating: 7.5, year: 2013, genre: ['Horror', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=300&h=450&fit=crop', description: 'Paranormal investigators work to help a family terrorized by a dark presence in their farmhouse.' },
    { id: 39, title: 'Insidious', rating: 7.2, year: 2010, genre: ['Horror', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'A family living in a house discovers that it is haunted and must battle a ghostly presence.' },
    { id: 40, title: 'The Ring', rating: 7.1, year: 2002, genre: ['Horror', 'Mystery'], poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop', description: 'A journalist must investigate a mysterious videotape which seems to cause the death of anyone who views it.' },
    { id: 41, title: 'Sinister', rating: 7.6, year: 2012, genre: ['Horror', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'A true crime writer discovers a box of home movies that plunge his family into a nightmarish experience.' },
    { id: 42, title: 'The Conjuring 2', rating: 7.3, year: 2016, genre: ['Horror', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'Paranormal investigators work to help a family terrorized by a dark presence in their home.' },
    { id: 43, title: 'A Quiet Place', rating: 7.5, year: 2018, genre: ['Drama', 'Horror', 'Sci-Fi'], poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop', description: 'A family must live in silence to avoid mysterious creatures that hunt by sound.' },
    { id: 44, title: 'The Woman in Black', rating: 6.4, year: 2012, genre: ['Drama', 'Horror', 'Mystery'], poster: 'https://images.unsplash.com/photo-1526208175166-93e33800a0e4?w=300&h=450&fit=crop', description: 'A young solicitor uncovers the secret of a village\'s haunted past.' },
    { id: 45, title: 'Hereditary', rating: 7.6, year: 2018, genre: ['Drama', 'Horror', 'Mystery'], poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&h=450&fit=crop', description: 'A family\'s dark secrets surface after the matriarch passes away.' },
    { id: 46, title: 'The Babadook', rating: 6.8, year: 2014, genre: ['Drama', 'Horror', 'Mystery'], poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=300&h=450&fit=crop', description: 'A single mother and her son experience terrifying occurrences following the reading of a sinister pop-up book.' },
    { id: 47, title: 'It Follows', rating: 6.8, year: 2014, genre: ['Horror', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'A girl is pursued by an unknown supernatural force after a sexual encounter.' },
    { id: 48, title: 'The Others', rating: 7.6, year: 2001, genre: ['Drama', 'Horror', 'Mystery'], poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop', description: 'A woman and her children experience supernatural occurrences in their home.' },
    { id: 49, title: 'Poltergeist', rating: 7.4, year: 1982, genre: ['Horror', 'Mystery', 'Thriller'], poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=450&fit=crop', description: 'A family\'s home is invaded by malevolent supernatural forces.' },
    { id: 50, title: 'The Exorcist', rating: 8.0, year: 1973, genre: ['Horror'], poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2d7b?w=300&h=450&fit=crop', description: 'Two priests attempt to exorcise a young girl possessed by a demonic entity.' },
    { id: 51, title: 'Black Swan', rating: 8.0, year: 2010, genre: ['Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop', description: 'A prima ballerina\'s psychological state deteriorates as she competes for the lead role in Swan Lake.' },
    { id: 52, title: 'The Wolf Among Us', rating: 8.0, year: 2014, genre: ['Adventure', 'Drama', 'Sci-Fi'], poster: 'https://images.unsplash.com/photo-1526208175166-93e33800a0e4?w=300&h=450&fit=crop', description: 'A gritty, violent story set in a remote small town where demons and angels coexist.' },
    { id: 53, title: 'Joker', rating: 8.4, year: 2019, genre: ['Crime', 'Drama', 'Thriller'], poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&h=450&fit=crop', description: 'A mentally troubled comedian embarks on a downward spiral of violence and humiliation.' },
    { id: 54, title: 'Tenet', rating: 7.3, year: 2020, genre: ['Action', 'Sci-Fi', 'Thriller'], poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=300&h=450&fit=crop', description: 'A secret agent is given a new mission to prevent an armed conflict between two worlds.' },
    { id: 55, title: 'Dunkirk', rating: 7.8, year: 2017, genre: ['Action', 'Drama', 'History'], poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop', description: 'Allied soldiers from Belgium, the British Empire, and France are surrounded by the German Army.' },
  ], []);

  const allGenres = ['All', ...new Set(movies.flatMap(m => m.genre))];

  const addToWatchlist = (movie) => {
    if (!watchlist.find(m => m.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
      alert(`✓ "${movie.title}" added to watchlist!`);
    } else {
      alert(`"${movie.title}" is already in your watchlist!`);
    }
  };

  const removeFromWatchlist = (movieId) => {
    setWatchlist(watchlist.filter(m => m.id !== movieId));
  };

  const isInWatchlist = (movieId) => {
    return watchlist.some(m => m.id === movieId);
  };

  const exploreMovie = (movie) => {
    alert(`🎬 Now Exploring:\n\n${movie.title}\n\nRating: ${movie.rating}/10\nYear: ${movie.year}\n\n${movie.description}\n\nThis would open a detailed movie page!`);
  };

  const filteredMovies = useMemo(() => {
    let result = movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           movie.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'all' || movie.genre.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });

    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'year') return b.year - a.year;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

    return result;
  }, [movies, searchTerm, selectedGenre, sortBy]);

  return (
    <div className="App">
      <header className="header">
        <div className="header-top">
          <div className="logo-section">
            <h1 className="header-logo">CINEMAHUB</h1>
            <p className="tagline">Your Entertainment Hub</p>
          </div>
          <div className="header-actions">
            <button 
              className="watchlist-btn-header"
              onClick={() => setShowWatchlist(!showWatchlist)}
            >
              <span className="icon">📋</span>
              My Watchlist <span className="count">({watchlist.length})</span>
            </button>
          </div>
        </div>
        
        <div className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search movies, actors, genres..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-bar-main"
            />
            <span className="search-icon-main">🔍</span>
          </div>
        </div>
      </header>

      <div className="container">
        {showWatchlist && (
          <div className="watchlist-section">
            <div className="watchlist-header">
              <h2>My Watchlist</h2>
              <button 
                className="close-btn"
                onClick={() => setShowWatchlist(false)}
              >
                ✕
              </button>
            </div>
            {watchlist.length > 0 ? (
              <div className="watchlist-grid">
                {watchlist.map(movie => (
                  <div key={movie.id} className="watchlist-item">
                    <div className="watchlist-info">
                      <h4>{movie.title}</h4>
                      <p>{movie.year} • {movie.genre.join(', ')}</p>
                      <p className="rating">⭐ {movie.rating}/10</p>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromWatchlist(movie.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-watchlist">Your watchlist is empty. Add some movies!</p>
            )}
          </div>
        )}

        <div className="controls-section">
          <div className="filters-container">
            <div className="filter-group">
              <label htmlFor="genre-select">Genre:</label>
              <select
                id="genre-select"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value.toLowerCase())}
                className="select-input"
              >
                {allGenres.map(genre => (
                  <option key={genre} value={genre.toLowerCase()}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="sort-select">Sort by:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="select-input"
              >
                <option value="rating">Top Rated</option>
                <option value="year">Newest First</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          <div className="results-info">
            Showing <strong>{filteredMovies.length}</strong> movie{filteredMovies.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="movies-grid">
          {filteredMovies.length > 0 ? (
            filteredMovies.map(movie => (
              <div key={movie.id} className="movie-card">
                <div className="movie-poster-container">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="movie-poster"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                    }}
                  />
                  <div className="movie-rating">
                    <span className="rating-star">⭐</span>
                    <span className="rating-value">{movie.rating}</span>
                  </div>
                </div>
                <div className="movie-details">
                  <h3 className="movie-title">{movie.title}</h3>
                  <p className="movie-year">{movie.year}</p>
                  <div className="genre-tags">
                    {movie.genre.map(g => (
                      <span key={g} className="genre-tag">{g}</span>
                    ))}
                  </div>
                  <p className="movie-description">{movie.description}</p>
                  <div className="movie-actions">
                    <button 
                      className="btn btn-explore"
                      onClick={() => exploreMovie(movie)}
                    >
                      🔍 Explore
                    </button>
                    <button 
                      className={`btn btn-watchlist ${isInWatchlist(movie.id) ? 'active' : ''}`}
                      onClick={() => addToWatchlist(movie)}
                    >
                      {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Watchlist'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No movies found. Try a different search or filter!</p>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2024 MovieDB. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

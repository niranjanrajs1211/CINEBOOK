/**
 * CineBook Static Data & LocalStorage Helpers
 * Seeds initial movies, theatres, and demo owner theatre data on first load only.
 */
(function (global) {
  'use strict';

  var STORAGE_KEYS = {
    MOVIES: 'cinebook_movies_v1',
    THEATRES: 'cinebook_theatres_v1',
    OWNER_THEATRE: 'cinebook_owner_theatre_v1',
    SHOWTIMES: 'cinebook_showtimes_v1',
    BOOKINGS: 'cinebook_bookings_v1',
    REVENUE: 'cinebook_revenue_v1',
    OWNER_SESSION: 'cinebook_owner_session_v1',
    OWNER_LOGGED_IN: 'ownerLoggedIn',
    SEEDED: 'cinebook_seeded_v1'
  };

  var DEMO_OWNER_CREDENTIALS = {
    email: 'owner@cinebook.demo',
    username: 'owner',
    password: 'Owner@123'
  };

  var DEFAULT_MOVIES = [
    {
      id: 'the-last-projectionist',
      title: 'The Last Projectionist',
      genre: 'Drama',
      language: 'English',
      duration: '2h 18m',
      status: 'now-showing',
      trending: true,
      poster: 'images/poster-last-projectionist.svg',
      releaseMonth: 'Nov 2026',
      releaseDate: '2026-11-14',
      synopsis: 'After forty years tending the carbon-arc projectors of a fading single-screen cinema, Arthur Pendleton prepares for his final weekend before the building closes for good. When an unmarked 35mm film turns up in the basement vault, a single secret screening draws estranged neighbors, former usherettes, and a young archivist back under one roof for an unforgettable night.',
      trailerLength: '2:14',
      cast: [
        { name: 'Arjun Kulkarni', role: 'Director' },
        { name: 'Devendra Rao', role: 'Lead Actor' },
        { name: 'Meera Krishnan', role: 'Lead Actress' },
        { name: 'Siddharth Sen', role: 'Music' },
        { name: 'Clara Lindholm', role: 'Cinematography' }
      ],
      theatreIds: ['theatre-1', 'theatre-3', 'theatre-2']
    },
    {
      id: 'apex-protocol',
      title: 'Apex Protocol',
      genre: 'Action',
      language: 'English',
      duration: '2h 06m',
      status: 'now-showing',
      trending: true,
      poster: 'images/poster-apex-protocol.svg',
      releaseMonth: 'Nov 2026',
      releaseDate: '2026-11-21',
      synopsis: 'When a dormant satellite network begins issuing impossible commands, systems engineer Mara Voss has one night to uncover who is steering it before the next signal reaches the city.',
      trailerLength: '2:08',
      cast: [
        { name: 'Rohan Mehta', role: 'Lead Actor' },
        { name: 'Anika Bose', role: 'Lead Actress' },
        { name: 'Victor Hale', role: 'Supporting Actor' }
      ],
      theatreIds: ['theatre-1', 'theatre-2', 'theatre-4']
    },
    {
      id: 'monsoon-nocturne',
      title: 'Monsoon Nocturne',
      genre: 'Drama',
      language: 'Hindi',
      duration: '2h 24m',
      status: 'now-showing',
      trending: false,
      poster: 'images/poster-monsoon-nocturne.svg',
      releaseMonth: 'Nov 2026',
      releaseDate: '2026-11-27',
      synopsis: 'On a rain-soaked night in Mumbai, a late-night radio host reconnects callers whose lives were changed by a song she once wrote and never finished.',
      trailerLength: '2:20',
      cast: [
        { name: 'Kavya Menon', role: 'Lead Actress' },
        { name: 'Ishaan Kapoor', role: 'Lead Actor' },
        { name: 'Nikhil Suri', role: 'Music' }
      ],
      theatreIds: ['theatre-1', 'theatre-3', 'theatre-5']
    },
    {
      id: 'sunday-matinee',
      title: 'Sunday Matinee',
      genre: 'Comedy',
      language: 'English',
      duration: '1h 48m',
      status: 'now-showing',
      trending: false,
      poster: 'images/poster-sunday-matinee.svg',
      releaseMonth: 'Dec 2026',
      releaseDate: '2026-11-27',
      synopsis: 'A mismatched group of regulars at a neighborhood picture house band together to save their beloved Sunday matinee from an ambitious redevelopment plan.',
      trailerLength: '1:56',
      cast: [
        { name: 'Lucy Hart', role: 'Lead Actress' },
        { name: 'Miles Bennett', role: 'Lead Actor' },
        { name: 'Priti Shah', role: 'Supporting Actress' }
      ],
      theatreIds: ['theatre-1', 'theatre-3', 'theatre-6']
    },
    {
      id: 'velvet-alibi',
      title: 'Velvet Alibi',
      genre: 'Thriller',
      language: 'Hindi',
      duration: '2h 04m',
      status: 'now-showing',
      trending: false,
      poster: 'images/poster-velvet-alibi.svg',
      releaseMonth: 'Dec 2026',
      releaseDate: '2026-12-04',
      synopsis: 'A celebrated courtroom interpreter recognizes a voice from a case she thought was closed, pulling her into a dangerous search for the truth behind a perfect alibi.',
      trailerLength: '2:12',
      cast: [
        { name: 'Sana Qureshi', role: 'Lead Actress' },
        { name: 'Rahul Khanna', role: 'Lead Actor' },
        { name: 'Kabir Anand', role: 'Supporting Actor' }
      ],
      theatreIds: ['theatre-2', 'theatre-3', 'theatre-5']
    },
    {
      id: 'crimson-signal',
      title: 'Crimson Signal',
      genre: 'Sci-Fi',
      language: 'English',
      duration: '2h 32m',
      status: 'now-showing',
      trending: false,
      poster: 'images/poster-crimson-signal.svg',
      releaseMonth: 'Dec 2026',
      releaseDate: '2026-12-11',
      synopsis: 'A research crew at the edge of the solar system receives a message encoded in the pulse of a red star, and discovers it is answering a question they have not asked yet.',
      trailerLength: '2:24',
      cast: [
        { name: 'Nadia Wells', role: 'Lead Actress' },
        { name: 'Ethan Cole', role: 'Lead Actor' },
        { name: 'Mina Park', role: 'Supporting Actress' }
      ],
      theatreIds: ['theatre-1', 'theatre-2', 'theatre-4']
    },
    {
      id: 'marina-breeze',
      title: 'Marina Breeze',
      genre: 'Romance',
      language: 'Tamil',
      duration: '2h 15m',
      status: 'now-showing',
      trending: false,
      poster: 'images/poster-marina-breeze.svg',
      releaseMonth: 'Dec 2026',
      releaseDate: '2026-12-18',
      synopsis: 'Two childhood friends return to their coastal hometown to settle an old family dispute, only to find that the place—and each other—have changed in unexpected ways.',
      trailerLength: '2:06',
      cast: [
        { name: 'Aadhira Raj', role: 'Lead Actress' },
        { name: 'Karthik Iyer', role: 'Lead Actor' },
        { name: 'Leela Raman', role: 'Supporting Actress' }
      ],
      theatreIds: ['theatre-1', 'theatre-3', 'theatre-6']
    },
    {
      id: 'deccan-express',
      title: 'Deccan Express',
      genre: 'Action',
      language: 'Telugu',
      duration: '2h 28m',
      status: 'now-showing',
      trending: false,
      poster: 'images/poster-deccan-express.svg',
      releaseMonth: 'Dec 2026',
      releaseDate: '2026-12-25',
      synopsis: 'A night-train conductor and a rookie constable race across the Deccan plateau to protect a witness before the express reaches its final station.',
      trailerLength: '2:18',
      cast: [
        { name: 'Vikram Reddy', role: 'Lead Actor' },
        { name: 'Siri Naidu', role: 'Lead Actress' },
        { name: 'Dev Malik', role: 'Supporting Actor' }
      ],
      theatreIds: ['theatre-2', 'theatre-4', 'theatre-6']
    },
    {
      id: 'orbital-winter',
      title: 'Orbital Winter',
      genre: 'Sci-Fi',
      language: 'English',
      duration: '2h 20m',
      status: 'upcoming',
      trending: false,
      poster: 'images/poster-orbital-winter.svg',
      releaseMonth: 'Jan 2027',
      releaseDate: '2027-01-15',
      synopsis: 'After a climate experiment strands a station above a frozen Earth, a small crew must choose between preserving their mission and finding a way home.',
      trailerLength: '2:10',
      cast: [
        { name: 'Amara King', role: 'Lead Actress' },
        { name: 'Jonas Reed', role: 'Lead Actor' },
        { name: 'Sofia Chen', role: 'Supporting Actress' }
      ],
      theatreIds: ['theatre-2', 'theatre-4']
    },
    {
      id: 'paper-lanterns',
      title: 'Paper Lanterns',
      genre: 'Romance',
      language: 'Hindi',
      duration: '2h 10m',
      status: 'upcoming',
      trending: false,
      poster: 'images/poster-paper-lanterns.svg',
      releaseMonth: 'Feb 2027',
      releaseDate: '2027-02-12',
      synopsis: 'A letter writer in Jaipur begins leaving anonymous notes at a lantern festival, unaware that the person answering them is closer than she thinks.',
      trailerLength: '2:02',
      cast: [
        { name: 'Tara Bhatia', role: 'Lead Actress' },
        { name: 'Aman Sethi', role: 'Lead Actor' },
        { name: 'Ritu Desai', role: 'Supporting Actress' }
      ],
      theatreIds: ['theatre-1', 'theatre-3', 'theatre-5']
    },
    {
      id: 'silent-harbor',
      title: 'Silent Harbor',
      genre: 'Thriller',
      language: 'Tamil',
      duration: '2h 08m',
      status: 'upcoming',
      trending: false,
      poster: 'images/poster-silent-harbor.svg',
      releaseMonth: 'Mar 2027',
      releaseDate: '2027-03-19',
      synopsis: 'A harbor master finds a vessel listed in no registry and must uncover its cargo before the fog lifts and the ship disappears again.',
      trailerLength: '2:09',
      cast: [
        { name: 'Megha Srinath', role: 'Lead Actress' },
        { name: 'Aravind Das', role: 'Lead Actor' },
        { name: 'Joseph Dsouza', role: 'Supporting Actor' }
      ],
      theatreIds: ['theatre-2', 'theatre-3', 'theatre-4']
    },
    {
      id: 'copper-crown',
      title: 'Copper Crown',
      genre: 'Comedy',
      language: 'Telugu',
      duration: '1h 58m',
      status: 'upcoming',
      trending: false,
      poster: 'images/poster-copper-crown.svg',
      releaseMonth: 'Apr 2027',
      releaseDate: '2027-04-09',
      synopsis: 'When a small-town museum mistakenly receives a priceless royal crown, its eccentric staff stage an increasingly elaborate exhibition to keep the town from giving it back.',
      trailerLength: '1:58',
      cast: [
        { name: 'Anand Rao', role: 'Lead Actor' },
        { name: 'Madhavi Raju', role: 'Lead Actress' },
        { name: 'Pranav Gopal', role: 'Supporting Actor' }
      ],
      theatreIds: ['theatre-1', 'theatre-5', 'theatre-6']
    }
  ];

  var DEFAULT_THEATRES = [
    {
      id: 'theatre-1',
      name: 'Grand Lumiere Cinema',
      location: 'Downtown Arts District · 1.2 km',
      highlight: 'Dolby Atmos & 35mm Repertory',
      facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
      screens: 6,
      image: 'images/theatre-grand-lumiere.svg',
      description: 'Historic flagship cinema pairing Dolby Atmos auditoriums with curated 35mm repertory screenings.',
      address: '214 Mercer Street, Downtown Arts District',
      phone: '+1 (555) 301-4820',
      email: 'concierge@grandlumiere.example'
    },
    {
      id: 'theatre-3',
      name: 'Palace Courtyard Theatre',
      location: 'Old Quarter · 2.1 km',
      highlight: '4K Dual Projection & Courtyard Café',
      facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
      screens: 4,
      image: 'images/theatre-palace-courtyard.svg',
      description: 'Four boutique screening rooms anchored by an open-air courtyard café and espresso bar.',
      address: '19 Fountain Square, Old Quarter',
      phone: '+1 (555) 622-1194',
      email: 'hello@palacecourtyard.example'
    },
    {
      id: 'theatre-2',
      name: 'Rialto IMAX & Lounge',
      location: 'Midtown West · 2.8 km',
      highlight: 'Laser IMAX & Heated Recliners',
      facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
      screens: 8,
      image: 'images/theatre-rialto-imax.svg',
      description: 'Large-format Laser IMAX destination featuring heated leather recliners and a quiet mezzanine lounge.',
      address: '880 West Avenue, Midtown West',
      phone: '+1 (555) 412-9075',
      email: 'desk@rialtolounge.example'
    },
    {
      id: 'theatre-4',
      name: 'Metro Pavilion Multiplex',
      location: 'Eastside Harbor · 4.1 km',
      highlight: '10 Screens & Waterfront Dining',
      facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
      screens: 10,
      image: 'images/theatre-metro-pavilion.svg',
      description: 'Modern waterfront ten-plex built for opening-night blockbusters with spacious concourses.',
      address: '505 Pier Boulevard, Eastside Harbor',
      phone: '+1 (555) 748-3302',
      email: 'support@metropavilion.example'
    },
    {
      id: 'theatre-5',
      name: 'Savoy Heritage House',
      location: 'University Row · 4.7 km',
      highlight: 'Art-House Premieres & Classic Sound',
      facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
      screens: 4,
      image: 'images/theatre-savoy-heritage.svg',
      description: 'Intimate four-screen venue beloved by students and festival audiences for independent releases.',
      address: '72 Elm Terrace, University Row',
      phone: '+1 (555) 819-2044',
      email: 'boxoffice@savoyhouse.example'
    },
    {
      id: 'theatre-6',
      name: 'Skyline Atrium Screens',
      location: 'Northgate Mall · 6.2 km',
      highlight: '12 Screens & Family Matinees',
      facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
      screens: 12,
      image: 'images/theatre-skyline-atrium.svg',
      description: 'Twelve-screen multiplex inside Northgate Mall with easy garage parking and full dining options.',
      address: '1200 Northgate Plaza, Level 3',
      phone: '+1 (555) 934-5561',
      email: 'info@skylineatrium.example'
    }
  ];

  var DEFAULT_OWNER_THEATRE = {
    id: 'owner-starlight',
    name: 'Starlight Cinemas',
    location: 'Downtown Arts District',
    screens: 5,
    image: 'images/theatre-starlight.svg',
    gallery: [
      'images/theatre-rialto-imax.svg',
      'images/theatre-palace-courtyard.svg',
      'images/theatre-metro-pavilion.svg',
      'images/theatre-skyline-atrium.svg'
    ],
    description: 'Starlight Cinemas is a restored five-screen neighborhood auditorium featuring Dolby Atmos sound, laser projection, and curated evening repertory alongside new releases.',
    address: '142 Marquee Ave, Arts District',
    phone: '+1 (555) 890-4412',
    email: 'desk@starlightcinemas.example',
    facilities: [
      'Parking',
      'Food Court',
      'Restrooms',
      'Wheelchair Access',
      'Air Conditioning',
      'Snack Bar'
    ]
  };

  var DEFAULT_SHOWTIMES = [
    {
      id: 'show-1',
      movieTitle: 'The Last Projectionist',
      screen: 'Screen 1 (Dolby)',
      date: '2026-12-08',
      times: ['11:30 AM', '3:15 PM', '7:00 PM'],
      price: 280
    },
    {
      id: 'show-2',
      movieTitle: 'Apex Protocol',
      screen: 'Screen 2 (IMAX)',
      date: '2026-12-08',
      times: ['1:00 PM', '5:30 PM', '9:15 PM'],
      price: 350
    },
    {
      id: 'show-3',
      movieTitle: 'Monsoon Nocturne',
      screen: 'Screen 3',
      date: '2026-12-08',
      times: ['12:15 PM', '4:00 PM', '8:00 PM'],
      price: 220
    },
    {
      id: 'show-4',
      movieTitle: 'Sunday Matinee',
      screen: 'Screen 4',
      date: '2026-12-08',
      times: ['10:30 AM', '2:00 PM'],
      price: 190
    },
    {
      id: 'show-5',
      movieTitle: 'Velvet Alibi',
      screen: 'Screen 5',
      date: '2026-12-08',
      times: ['6:30 PM', '9:45 PM'],
      price: 260
    }
  ];

  var DEFAULT_BOOKINGS = [
    { movieTitle: 'Apex Protocol', bookings: 86, status: 'Filling Fast' },
    { movieTitle: 'The Last Projectionist', bookings: 64, status: 'Available' },
    { movieTitle: 'Monsoon Nocturne', bookings: 52, status: 'Available' },
    { movieTitle: 'Sunday Matinee', bookings: 38, status: 'Available' }
  ];

  var DEFAULT_REVENUE = [
    { movieTitle: 'Apex Protocol', revenue: 21500 },
    { movieTitle: 'The Last Projectionist', revenue: 14200 },
    { movieTitle: 'Monsoon Nocturne', revenue: 11100 },
    { movieTitle: 'Sunday Matinee', revenue: 7200 }
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function safeRead(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : clone(fallback);
    } catch (err) {
      global.console.warn('CineBook could not read local data for "' + key + '".', err);
      return clone(fallback);
    }
  }

  function safeWrite(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      global.console.warn('CineBook could not save local data for "' + key + '".', err);
      return false;
    }
  }

  function seedDataIfNeeded() {
    try {
      if (global.localStorage.getItem(STORAGE_KEYS.SEEDED)) {
        return;
      }
      var seeded = [
        safeWrite(STORAGE_KEYS.MOVIES, DEFAULT_MOVIES),
        safeWrite(STORAGE_KEYS.THEATRES, DEFAULT_THEATRES),
        safeWrite(STORAGE_KEYS.OWNER_THEATRE, DEFAULT_OWNER_THEATRE),
        safeWrite(STORAGE_KEYS.SHOWTIMES, DEFAULT_SHOWTIMES),
        safeWrite(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS),
        safeWrite(STORAGE_KEYS.REVENUE, DEFAULT_REVENUE)
      ].every(Boolean);
      if (!seeded) {
        return;
      }
      global.localStorage.setItem(STORAGE_KEYS.SEEDED, 'true');
    } catch (err) {
      global.console.warn('CineBook could not seed local demo data.', err);
    }
  }

  function migrateStoredMovies() {
    var storedMovies = safeRead(STORAGE_KEYS.MOVIES, DEFAULT_MOVIES);
    if (!Array.isArray(storedMovies)) {
      storedMovies = clone(DEFAULT_MOVIES);
    }

    var storedByTitle = {};
    storedMovies.forEach(function (movie) {
      if (movie && movie.title) {
        storedByTitle[movie.title] = movie;
      }
    });

    var migratedMovies = DEFAULT_MOVIES.map(function (movie) {
      var stored = storedByTitle[movie.title] || {};
      delete storedByTitle[movie.title];
      return Object.assign({}, movie, stored, { id: movie.id });
    });

    storedMovies.forEach(function (movie) {
      if (movie && movie.title && storedByTitle[movie.title]) {
        migratedMovies.push(movie);
      }
    });

    if (JSON.stringify(storedMovies) !== JSON.stringify(migratedMovies)) {
      safeWrite(STORAGE_KEYS.MOVIES, migratedMovies);
    }
    return migratedMovies;
  }

  function migrateStoredTheatres() {
    var storedTheatres = safeRead(STORAGE_KEYS.THEATRES, DEFAULT_THEATRES);
    if (!Array.isArray(storedTheatres)) {
      storedTheatres = clone(DEFAULT_THEATRES);
    }

    var storedById = {};
    storedTheatres.forEach(function (theatre) {
      if (theatre && theatre.id) {
        storedById[theatre.id] = theatre;
      }
    });

    var migratedTheatres = DEFAULT_THEATRES.map(function (theatre) {
      var stored = storedById[theatre.id] || {};
      delete storedById[theatre.id];
      return Object.assign({}, stored, theatre);
    });

    storedTheatres.forEach(function (theatre) {
      if (theatre && theatre.id && storedById[theatre.id]) {
        migratedTheatres.push(theatre);
      }
    });

    if (JSON.stringify(storedTheatres) !== JSON.stringify(migratedTheatres)) {
      safeWrite(STORAGE_KEYS.THEATRES, migratedTheatres);
    }
    return migratedTheatres;
  }

  seedDataIfNeeded();

  global.CineBookData = {
    KEYS: STORAGE_KEYS,
    getMovies: function () {
      return migrateStoredMovies();
    },
    saveMovies: function (movies) {
      return safeWrite(STORAGE_KEYS.MOVIES, movies);
    },
    getTheatres: function () {
      return migrateStoredTheatres();
    },
    saveTheatres: function (theatres) {
      return safeWrite(STORAGE_KEYS.THEATRES, theatres);
    },
    getOwnerTheatre: function () {
      return safeRead(STORAGE_KEYS.OWNER_THEATRE, DEFAULT_OWNER_THEATRE);
    },
    saveOwnerTheatre: function (theatre) {
      return safeWrite(STORAGE_KEYS.OWNER_THEATRE, theatre);
    },
    getShowtimes: function () {
      return safeRead(STORAGE_KEYS.SHOWTIMES, DEFAULT_SHOWTIMES);
    },
    saveShowtimes: function (showtimes) {
      return safeWrite(STORAGE_KEYS.SHOWTIMES, showtimes);
    },
    getBookings: function () {
      return safeRead(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
    },
    saveBookings: function (bookings) {
      return safeWrite(STORAGE_KEYS.BOOKINGS, bookings);
    },
    getRevenue: function () {
      return safeRead(STORAGE_KEYS.REVENUE, DEFAULT_REVENUE);
    },
    saveRevenue: function (revenue) {
      return safeWrite(STORAGE_KEYS.REVENUE, revenue);
    },
    getOwnerSession: function () {
      return safeRead(STORAGE_KEYS.OWNER_SESSION, { loggedIn: false, email: '' });
    },
    getOwnerLoggedIn: function () {
      return safeRead(STORAGE_KEYS.OWNER_LOGGED_IN, false) === true;
    },
    saveOwnerSession: function (session) {
      var sessionSaved = safeWrite(STORAGE_KEYS.OWNER_SESSION, session);
      var loggedInSaved = safeWrite(STORAGE_KEYS.OWNER_LOGGED_IN, Boolean(session && session.loggedIn));
      if (!sessionSaved || !loggedInSaved) {
        safeWrite(STORAGE_KEYS.OWNER_LOGGED_IN, false);
        return false;
      }
      return true;
    },
    getDemoOwnerCredentials: function () {
      return clone(DEMO_OWNER_CREDENTIALS);
    },
    resetAll: function () {
      try {
        Object.keys(STORAGE_KEYS).forEach(function (k) {
          global.localStorage.removeItem(STORAGE_KEYS[k]);
        });
      } catch (err) {
        global.console.warn('CineBook could not clear all local demo data.', err);
      }
      seedDataIfNeeded();
    }
  };
})(window);

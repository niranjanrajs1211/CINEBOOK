# CineBook — Movie Discovery & Theatre Management Demo

CineBook is a responsive, static nine-page demo for discovering fictional movies and theatres and previewing theatre-owner management screens. Its colors, typography (`Bodoni Moda` and `Newsreader`), spacing, radii, and components follow the Google Stitch export in `../stitch-design/`. The Movie Details page follows the supplied design screenshots. The export also contains a moviegoer login design; it is not included.

## Technologies Used

- Semantic HTML5
- CSS3 with custom properties, Grid, Flexbox, and responsive media queries
- Vanilla JavaScript (no frameworks or external JavaScript libraries)
- Browser LocalStorage for sample data and owner-demo edits
- Local SVG placeholder artwork; Google Fonts and Material Symbols are loaded as external font stylesheets

## Project Structure

```
cinebook-website/
├── index.html               (Home)
├── movies.html              (Movies)
├── movie-details.html       (Movie Details)
├── theatres.html            (Theatre Listing)
├── about.html               (About / Contact)
├── owner-login.html         (Theatre Owner Login)
├── owner-home.html          (Theatre Owner Home)
├── owner-dashboard.html     (Theatre Owner Dashboard)
├── theatre-profile.html     (Theatre Profile)
├── css/
│   ├── base.css             (Design tokens, resets, typography, buttons, tags, cards, forms, toasts, grid)
│   ├── customer.css         (Customer pages styling)
│   ├── owner.css            (Owner portal pages styling)
│   └── movie-details.css    (Movie details layout and responsive styles)
├── js/
│   ├── data.js              (Sample movies, theatres, showtimes, bookings, revenue + LocalStorage helpers)
│   ├── common.js            (Mobile hamburger menu, active nav highlight, toast helper)
│   ├── home.js
│   ├── movies.js
│   ├── theatres.js
│   ├── about.js
│   ├── owner-login.js
│   ├── owner-home.js
│   ├── owner-dashboard.js
│   ├── theatre-profile.js
│   └── movie-details.js
├── images/                  (Local SVG posters & theatre placeholder visuals)
└── README.md
```

## Features & Scope

1. `index.html` — Home: featured movies, quick search and genre links, nearby theatres, and platform highlights.
2. `movies.html` — Movies: search and combined genre/language filters for 8 now-showing and 4 upcoming fictional films.
3. `movie-details.html` — Movie Details: synopsis, release information, cast and crew, trailer-length placeholder, and theatres showing the selected movie. Movie cards link here using `?id=...`.
4. `theatres.html` — Theatre Listing: searchable directory of 6 fictional theatres.
5. `about.html` — About / Contact: platform information, contact details, a locally validated demo form, and FAQ accordion.
6. `owner-login.html` — Theatre Owner Login: client-side demo credential check and password visibility toggle.
7. `owner-home.html` — Theatre Owner Home: owner welcome and navigation to management pages.
8. `owner-dashboard.html` — Theatre Owner Dashboard: LocalStorage showtime and ticket-price editing, plus clearly labelled sample bookings and revenue.
9. `theatre-profile.html` — Theatre Profile: read-only customer profiles with `?id=...`; the protected owner route provides a validated profile editor.

### Demo Login

- Email: `owner@cinebook.demo` (or username `owner`)
- Password: `Owner@123`

### Limitations

- This is a frontend demonstration only. There is no backend, server-side authentication, booking service, or payment processing.
- Owner login is a client-side check, not real authentication.
- Sample data and owner changes are stored only in the current browser's LocalStorage; they are not shared across browsers or devices.
- The contact form validates and displays a confirmation locally. It does not send or store messages.
- All movie, theatre, booking, and revenue information is fictional/sample data.
- The Stitch ZIP does not include a Movie Details screen or image assets. The supplied screenshots were used as the visual reference; existing local SVG artwork is used for movie and theatre images.
- Official social media profile URLs were not provided; the About page's social icons currently link to its contact section.
- Google Fonts and Material Symbols require an internet connection; the site includes no external JavaScript libraries.

## How to Run

1. **Direct file open**: Open `cinebook-website/index.html` directly in any modern browser.
2. **Simple local server** (recommended):
   ```powershell
   cd C:\path\to\cinebook-website
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080` in your browser.

## Deployment

The site has no build step. Publish the contents of `cinebook-website` as the static site root.

### GitHub Pages

1. Create a GitHub repository and add the contents of this folder, including `index.html`, `css/`, `js/`, and `images/`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch and the repository root (`/`), then save.
4. Open the Pages URL shown in the settings after the deployment finishes.

### Netlify

1. Create a new site in Netlify and connect the repository, or use Netlify Drop to upload this folder.
2. Set the publish directory to the directory containing `index.html` (for a repository containing this project folder, use `cinebook-website`).
3. Leave the build command empty and deploy the site.
4. Open the generated Netlify URL.

After deployment, LocalStorage still belongs to each visitor's browser; no data is uploaded to GitHub Pages or Netlify.

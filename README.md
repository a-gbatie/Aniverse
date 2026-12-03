# AniVerse

AniVerse is a responsive anime discovery application built with React and powered by the Kitsu API. It allows users to discover top-rated anime, search for titles, filter results, view detailed anime information, and maintain personalized watchlists and favorites.

This project demonstrates component-based architecture, asynchronous API integration, client-side routing, controlled components, state management, and responsive web design.

## Features

### Anime Discovery

- Discover top-rated anime using the Kitsu API.
- View a featured anime on the homepage.
- Browse anime through a responsive card grid.
- Navigate to individual anime details.

### Search and Filtering

- Search for anime by title or keyword.
- Filter returned anime results by media type.
- View the number of matching results.
- Reset search and filtering preferences.
- Handle empty search results gracefully.

### Anime Details

- View anime information through dynamic routes.
- Display available posters, titles, synopses, ratings,
  episode counts, release dates, and airing statuses.
- Add or remove anime from a watchlist or favorites.

### Personal Watchlist

- Add anime to a personal watchlist.
- Remove anime from the watchlist.
- Prevent duplicate entries.
- Preserve watchlist data across browser refreshes.

### Favorites

- Mark anime as favorites using an interactive heart button.
- Browse saved anime on a dedicated Favorites page.
- Remove anime from favorites.
- Maintain favorites independently from the watchlist.
- Preserve favorites across browser refreshes.

### User Experience

- Responsive layouts for desktop, tablet, and mobile devices.
- Consistent dark-themed design system.
- Loading, error, and empty states.
- Accessible navigation and interactive controls.
- Custom page for invalid application routes.

## Screenshots

### Home Page

The homepage features a highlighted anime and a collection of top-rated anime retrieved from the Kitsu API.

![AniVerse Home Page](docs/screenshots/Home.png)

### Explore Page

Users can discover anime, search for specific titles, and filter the displayed results.

![AniVerse Explore Page](docs/screenshots/Explore.png)

### Search Results

Search results are dynamically rendered based on the user's submitted search query.

![Anime Search Results](docs/screenshots/SearchAnime.png)

### Anime Details

Individual anime pages display detailed information and provide access to watchlist and favorite controls.

![Anime Details Page](docs/screenshots/AnimeDetails.png)

### Watchlist

Users can manage a personalized collection of anime they want to watch.

![AniVerse Watchlist](docs/screenshots/Watchlist.png)

### Favorites

Users can maintain a separate collection of their favorite anime.

![AniVerse Favorites](docs/screenshots/Favorites.png)

### Loading State

Loading feedback is displayed while the application waits for an API response.

![Anime Loading State](docs/screenshots/LoadingAnime.png)

### Invalid Route

The application handles invalid routes with a dedicated Not Found page.

![Invalid Route Page](docs/screenshots/Invalid.png)

## Technologies Used

| Technology        | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| React             | Component-based user interface                  |
| JavaScript (ES6+) | Application logic                               |
| React Router DOM  | Client-side navigation and dynamic routing      |
| React Context API | Shared application state                        |
| React Hooks       | State management and side effects               |
| CSS3              | Styling and responsive layouts                  |
| Vite              | Development server and production build tooling |
| Kitsu API         | External anime data                             |
| Fetch API         | Asynchronous HTTP requests                      |
| localStorage      | Persistent watchlist and favorites              |
| ESLint            | Static code analysis                            |
| Git and GitHub    | Version control and repository hosting          |

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js
- npm
- Git

This project was developed using Node.js v24.13.0 and npm v11.6.2.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/a-gbatie/Aniverse.git
   ```

2. Navigate into the project directory:

   ```bash
   cd Aniverse
   ```

3. Install the project dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal,
   typically:

   ```text
   http://localhost:5173
   ```

An internet connection is required to retrieve anime data from the Kitsu API.

No API key or additional environment configuration is required for the public API endpoints used in this application.

### Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Creates a production build            |
| `npm run lint`    | Runs ESLint code analysis             |
| `npm run preview` | Previews the production build locally |

### Production Build

To generate a production-ready version of the application:

```bash
npm run build
```

The generated files are stored in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## Application Routes

AniVerse uses React Router DOM to provide client-side navigation without requiring full page reloads.

| Route        | Description                            |
| ------------ | -------------------------------------- |
| `/`          | Homepage and top-rated anime           |
| `/explore`   | Anime discovery, search, and filtering |
| `/anime/:id` | Dynamic anime details page             |
| `/watchlist` | Personal watchlist                     |
| `/favorites` | Personal favorites                     |
| `*`          | Fallback route for invalid URLs        |

The `/anime/:id` route uses a dynamic URL parameter to identify and retrieve an individual anime.

## API Documentation

AniVerse retrieves anime information from the Kitsu API.

### Base URL

```text
https://kitsu.io/api/edge
```

### API Endpoints

| Method | Endpoint                                    | Description                                  |
| ------ | ------------------------------------------- | -------------------------------------------- |
| GET    | `/anime?sort=-averageRating&page[limit]=20` | Retrieves top-rated anime                    |
| GET    | `/anime?filter[text]=QUERY&page[limit]=20`  | Searches for anime matching a query          |
| GET    | `/anime/:id`                                | Retrieves information about a specific anime |

### Retrieve Top-Rated Anime

```http
GET https://kitsu.io/api/edge/anime?sort=-averageRating&page[limit]=20
```

This endpoint requests up to 20 anime sorted by average rating in descending order.

### Search Anime

```http
GET https://kitsu.io/api/edge/anime?filter[text]=naruto&page[limit]=20
```

This endpoint retrieves up to 20 anime matching the submitted search query.

Search parameters are constructed using `URLSearchParams` to ensure proper URL encoding.

### Retrieve Anime Details

```http
GET https://kitsu.io/api/edge/anime/1
```

This endpoint retrieves information about an individual anime using its unique Kitsu ID.

### API Service

All external API communication is centralized in:

```text
src/services/animeApi.js
```

The service exposes three functions:

| Function             | Responsibility                          |
| -------------------- | --------------------------------------- |
| `getTopAnime()`      | Retrieves top-rated anime               |
| `searchAnime(query)` | Retrieves anime matching a search query |
| `getAnimeById(id)`   | Retrieves individual anime details      |

A reusable `fetchAnime()` function handles HTTP requests, response validation, JSON parsing, and error propagation.

### Data Normalization

Kitsu returns anime information using a nested JSON:API response structure.

The application uses a `normalizeAnime()` function to transform each anime response into a consistent object containing the following properties:

| Property    | Description             |
| ----------- | ----------------------- |
| `id`        | Unique anime identifier |
| `title`     | Canonical anime title   |
| `synopsis`  | Anime description       |
| `score`     | Average rating          |
| `image`     | Poster image URL        |
| `episodes`  | Episode count           |
| `status`    | Airing status           |
| `startDate` | Start date              |
| `endDate`   | End date                |
| `type`      | Anime media subtype     |

Data normalization simplifies component rendering and reduces dependency on the original API response structure.

### Error Handling

The API service checks HTTP response statuses before processing returned data.

Application pages maintain loading and error states to provide feedback when requests are pending or unsuccessful.

React effect cleanup also prevents outdated API responses from updating component state.

## Project Structure

```text
Aniverse/
├── docs/
│   └── screenshots/
│       ├── AnimeDetails.png
│       ├── Explore.png
│       ├── Favorites.png
│       ├── Home.png
│       ├── Invalid.png
│       ├── LoadingAnime.png
│       ├── SearchAnime.png
│       └── Watchlist.png
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AnimeCard.jsx
│   │   ├── AnimeCard.css
│   │   ├── AnimeFilter.jsx
│   │   ├── AnimeFilter.css
│   │   ├── AnimeGrid.jsx
│   │   ├── AnimeGrid.css
│   │   ├── FavoriteButton.jsx
│   │   ├── FavoriteButton.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SearchBar.css
│   │   ├── WatchlistButton.jsx
│   │   └── WatchlistButton.css
│   ├── context/
│   │   ├── FavoritesContext.js
│   │   ├── FavoritesProvider.jsx
│   │   ├── WatchlistContext.js
│   │   └── WatchlistProvider.jsx
│   ├── hooks/
│   │   ├── useFavorites.js
│   │   └── useWatchlist.js
│   ├── pages/
│   │   ├── AnimeDetails.jsx
│   │   ├── AnimeDetails.css
│   │   ├── Explore.jsx
│   │   ├── Explore.css
│   │   ├── Favorites.jsx
│   │   ├── Favorites.css
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── NotFound.jsx
│   │   ├── Watchlist.jsx
│   │   └── Watchlist.css
│   ├── services/
│   │   └── animeApi.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## State Management

AniVerse uses local component state and React Context to manage application data.

### Local State

The `useState` hook manages page-specific information, including:

- Anime data returned from the API.
- Search input values.
- Submitted search queries.
- Selected media types.
- Loading states.
- Error states.

The search input and filter controls are implemented as controlled components, allowing React state to serve as the source of truth for their values.

### Global State

The React Context API manages data shared across multiple pages and components.

Two independent providers are used:

- `WatchlistProvider`
- `FavoritesProvider`

Custom hooks provide access to the corresponding context values and state management functions:

- `useWatchlist()`
- `useFavorites()`

This approach reduces unnecessary prop drilling and allows components throughout the application to access and update shared collections.

### Data Persistence

Watchlist and favorite collections are stored using the browser's `localStorage` API.

The following storage keys are used:

| Storage Key          | Purpose                     |
| -------------------- | --------------------------- |
| `aniverse-watchlist` | Stores the user's watchlist |
| `aniverse-favorites` | Stores the user's favorites |

Stored collections are retrieved during state initialization.

The `useEffect` hook synchronizes collection changes with localStorage.

Both providers prevent duplicate anime entries and handle storage-related errors.

## Development Challenges

### 1. External API Connectivity

The project was originally designed to use the Jikan API.

During development, requests to Jikan repeatedly timed out, including requests made directly from the terminal.

To resolve this issue, the application was migrated to the Kitsu API.

### 2. Inconsistent API Response Structures

Kitsu returns anime information using nested objects containing resource identifiers and attributes.

Working directly with these objects would have increased component complexity.

A data normalization function was introduced to provide a consistent anime object throughout the application.

This also resolved inconsistencies between search results and top-rated anime results.

### 3. Asynchronous Data Fetching

API requests introduce loading delays and the possibility of failed responses.

The application uses asynchronous functions, `try/catch/finally` blocks, and conditional rendering to manage the request lifecycle.

Effect cleanup was implemented to prevent outdated requests from updating component state.


### 4. Responsive User Interface

The application needed to remain usable across different screen sizes.

CSS Grid, Flexbox, media queries, and reusable design tokens were implemented to maintain consistent layouts, spacing, colors, and component styling.

### 5. Git Repository Configuration

During initial development, the project inherited Git history from an existing parent repository.

The AniVerse project history was separated into a clean repository while preserving its relevant development commits.

Feature-based branches were then used to organize the remaining development process.

## Testing and Validation

The application was manually tested throughout development and during a final validation phase. Screenshot provided.

### Functionality Testing

- [x] Top-rated anime retrieval
- [x] Featured anime rendering
- [x] Anime search
- [x] Media type filtering
- [x] Search and filter reset
- [x] Dynamic anime details routing
- [x] Watchlist additions and removals
- [x] Favorite additions and removals
- [x] Duplicate entry prevention
- [x] Watchlist and favorites persistence
- [x] Empty state rendering
- [x] Loading state rendering
- [x] Error state rendering
- [x] Invalid route handling
- [x] Navigation between application pages

### Code Validation

The following commands were executed successfully during final validation:

```bash
npm run lint
npm run build
npm run preview
```

## Future Enhancements

Potential improvements for future versions include:

- Animated loading skeletons.
- Automated unit and integration testing.
- API request retry functionality.
- Pagination and infinite scrolling.
- Additional genre and rating filters.
- Advanced sorting options.
- Featured anime carousel.
- Personalized anime recommendations.
- Watchlist progress tracking.
- User authentication.
- Cloud-based watchlist and favorites synchronization.

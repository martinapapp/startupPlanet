# Startup Planet

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![MIT License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A REST API serving a curated dataset of the world's most promising startups, filterable by industry, country, continent, funding status, and more.
*[link here](https://startupplanet-production.up.railway.app/)*

## Index

- [About](#about)
- [Usage](#usage)
- [Development](#development)
- [Changelog](#changelog)
- [Contribution](#contribution)
- [License](#license)

---

## About

Startup Planet is a hands-on learning project built to get comfortable with Express.js and API development. The main goal was to learn how to:

- Set up an **Express.js** server from scratch
- Define and organise **API routes** using `express.Router()`
- Handle **GET endpoints** with both query and path parameters
- Filter responses using **query parameters** (e.g. `?industry=AI&has_mvp=true`)
- Filter responses using **path parameters** (e.g. `/api/country/Germany`)
- Return appropriate **HTTP status codes** (`200`, `400`, `404`) with descriptive error messages
- Structure a backend with **MVC architecture** — separating routes, controllers, and data
- Use **ES Modules** (`import`/`export`) in a Node.js environment
- Enable **CORS** so the API can be consumed by frontend clients
- Simulate a **third-party API integration** using a service layer and a local mock endpoint
- Manage **environment variables** with `dotenv` to keep configuration flexible and deployment-ready

---

## Usage

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/startup-planet.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   ```
   API_URL=your-url-here
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. The API will be running at `http://localhost:8000`

### Commands

```bash
npm start    # Starts the Express server on port 8000
```

---

## Development

### Pre-Requisites

- **Node.js** v18 or higher
- **npm** v8 or higher
- A text editor
- A REST client for testing

### File Structure

| No | File Name | What it does |
|----|-----------|--------------|
| 1 | `server.js` | Entry point — sets up Express, registers middleware, mounts the mock endpoint and API router |
| 2 | `routes/apiRoutes.js` | Defines the API routes and maps them to their controller functions |
| 3 | `controllers/getAllData.js` | Handles `GET /api` — fetches data via the service, applies query filters, returns results |
| 4 | `controllers/getDataByPathParams.js` | Handles `GET /api/:field/:term` — fetches data via the service, filters by path-defined field |
| 5 | `services/startupService.js` | Fetches startup data from the configured API URL — swap `API_URL` in `.env` for a real API |
| 6 | `data/data.js` | The startup dataset — served by the mock endpoint, acts as a stand-in for a real external API |

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `API_URL` | `http://localhost:8000/mock/startups` | URL of the startup data API. Replace with a real API URL when available. |
| `PORT` | `8000` | Port the server runs on. Set automatically by hosting platforms on deployment. |

### Build

The server is a straightforward Express app with no build step required. On startup, `server.js` registers CORS middleware, exposes a `/mock/startups` endpoint that serves `data.js` as a stand-in for a real external API, and mounts the main API router at `/api`. Requests flow from the router into the appropriate controller, which calls `startupService.js` to fetch the data, applies the filters, and returns a JSON response. To swap in a real data source, just update `API_URL` in `.env` — no code changes needed.

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api` | Returns all startups (supports query filters) |
| GET | `/api/:field/:term` | Returns startups filtered by a specific field and value |

**Available query parameters for `GET /api`:**

| Parameter | Type | Example |
|-----------|------|---------|
| `industry` | string | `?industry=AI` |
| `country` | string | `?country=Germany` |
| `continent` | string | `?continent=Europe` |
| `is_seeking_funding` | boolean | `?is_seeking_funding=true` |
| `has_mvp` | boolean | `?has_mvp=false` |

**Available fields for `GET /api/:field/:term`:**

`country`, `continent`, `industry`

Example: `GET /api/industry/Healthcare`

---

## Changelog

### v1.1.0 — Third-party API integration (mock)

The data layer was refactored to simulate a third-party API integration, making the project more realistic and deployment-ready.

**What changed:**

- Added `services/startupService.js` — a dedicated service layer that fetches startup data via `fetch()` from a configurable URL, instead of importing it directly. This is the only place that knows where the data comes from.
- Added a `GET /mock/startups` endpoint in `server.js` — it serves `data.js` as a JSON response, acting as a stand-in for a real external API. When a real API is available, only the `API_URL` in `.env` needs to change.
- Updated `controllers/getAllData.js` and `controllers/getDataByPathParams.js` — both now call `fetchStartups()` from the service. The filter logic is unchanged.
- Added `dotenv` — environment variables are now loaded from a `.env` file. `API_URL` controls the data source, `PORT` controls the server port.

**Why:** The original version imported data directly from a local file, which doesn't reflect how real backends work. This refactor introduces the service layer pattern and makes it trivial to swap in a live data source later.

---

## Contribution

1. Found a bug? Open an issue and I'll try to fix it.
2. Advice? If you have ideas for new filters, endpoints, or ways to improve the API design, let me know!

---

## License


Feel free to use this for your own practice! **MIT** License.

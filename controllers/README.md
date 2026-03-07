# Startup Planet

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![MIT License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A practice project built while learning Express.js and API development — a REST API serving a curated dataset of the world's most promising startups, filterable by industry, country, continent, funding status, and more.

## Index

- [About](#about)
- [Usage](#usage)
- [Development](#development)
- [Contribution](#contribution)
- [License](#license)

---

## About

Startup Planet is a hands-on learning project built to get comfortable with Express.js and making/handling API calls. The main goal was to learn how to:

- Set up an **Express.js** server from scratch
- Define and organise **API routes** using `express.Router()`
- Make and handle **API calls** using GET endpoints
- Filter API responses using **query parameters** (e.g. `?industry=AI&has_mvp=true`)
- Filter API responses using **path parameters** (e.g. `/api/country/Germany`)
- Return appropriate **HTTP status codes** (`200`, `400`, `404`) with descriptive error messages
- Structure a backend with **MVC architecture** — separating routes, controllers, and data
- Use **ES Modules** (`import`/`export`) in a Node.js environment
- Enable **CORS** so the API can be consumed by frontend clients

---

## Usage

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/startup-planet.git
   ```
2. Navigate into the project directory:
   ```bash
   cd startup-planet
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. The API will be running at `http://localhost:8000`

### Commands

```bash
npm start    // Starts the Express server on port 8000
```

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

## Development

### Pre-Requisites

- **Node.js** v18 or higher
- **npm** v8 or higher
- A text editor 
- A REST client for testing 

### File Structure

| No | File Name | What it does |
|----|-----------|--------------|
| 1 | `server.js` | Entry point — sets up Express, registers middleware and routes, starts the server |
| 2 | `routes/apiRoutes.js` | Defines the API routes and maps them to their controller functions |
| 3 | `controllers/getAllData.js` | Handles `GET /api` — reads query params and returns filtered startup data |
| 4 | `controllers/getDataByPathParams.js` | Handles `GET /api/:field/:term` — returns startups filtered by a path-defined field |
| 5 | `data/data.js` | The startup dataset — an exported array of startup objects |

### Build

The server is a straightforward Express app with no build step required. On startup, `server.js` registers CORS middleware, mounts the API router at `/api`, and adds a catch-all 404 handler for unknown endpoints. Requests flow from the router into the appropriate controller, which filters the in-memory dataset from `data.js` and sends back a JSON response. All filtering is case-insensitive to improve usability.

---

## Contribution

1. Found a bug? Open an issue and I'll try to fix it.
2. Advice? If you have ideas for new filters, endpoints, or ways to improve the API design, let me know!

---

## License

Feel free to use this for your own practice! **MIT** License.
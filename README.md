# Anime Microservices Platform

![Java](https://img.shields.io/badge/Java-17-orange?style=flat&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.1-green?style=flat&logo=springboot)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat&logo=mongodb)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-JPA-4169E1?style=flat&logo=postgresql)

**University project - TWeb 2025**

Anime Microservices Platform is a web application for exploring anime and the people behind them. Users can search the catalog, browse anime and character pages, view related staff and voice actors, manage a profile and favorites, and interact with ratings and recommendations.

The application is split into four services. A web client sends requests to an API gateway, which routes catalog requests to a Java service and rating-related requests to a Node.js service. The services use separate databases: PostgreSQL stores relational catalog data, while MongoDB stores ratings and related data.

## Features

- Search and browse anime.
- View anime, character, and staff details.
- Browse characters, voice actors, and staff associated with anime.
- View user profiles and favorite items.
- Submit ratings and track viewing status.
- View rating statistics and anime recommendations.
- Explore API documentation through Swagger.

## Architecture overview

The diagram shows how a browser request flows through the web client and gateway to the backend services. Each backend service communicates with its own database.

```mermaid
flowchart LR
    User((User)) -->|Browser| Client["Web client :3030"]
    Client -->|HTTP requests| Gateway["API gateway :3000"]
    Gateway -->|Catalog requests| Catalog["Catalog service :8081"]
    Gateway -->|Ratings and recommendations| Rating["Rating service :3001"]
    Catalog -->|JPA and Hibernate| PostgreSQL[("PostgreSQL: anime")]
    Rating -->|Mongoose| MongoDB[("MongoDB: anime_ratings")]
```

| Component | Technology | Local port | Responsibility |
| --- | --- | ---: | --- |
| `solution/client` | Express, Handlebars | `3030` | Renders the web interface |
| `solution/api-gateway` | Express | `3000` | Routes and aggregates API requests |
| `solution/catalog-service` | Java 17, Spring Boot, JPA | `8081` | Serves anime, character, person, and profile data |
| `solution/rating-service` | Node.js, Express, Mongoose | `3001` | Manages ratings, favorites, statistics, and recommendations |

The client uses the gateway for API requests. The gateway connects to the catalog and rating services, and each service connects to its respective database. All components are configured to use local addresses by default.

## Repository structure

```text
TWeb_Project_2025_Bubbico/
├── data/
│   ├── mongo/             # MongoDB CSV datasets
│   └── *.csv              # Catalog and relationship datasets
├── report/                # Project report
└── solution/
    ├── api-gateway/
    ├── catalog-service/
    ├── client/
    └── rating-service/
```

## Requirements

- Java JDK 17
- Node.js and npm
- PostgreSQL
- MongoDB

The Gradle Wrapper is included in `solution/catalog-service`.

## Database configuration

### PostgreSQL

The catalog service connects to the `anime` database on `localhost:5432`. Its settings are in `solution/catalog-service/src/main/resources/application.properties`.

Before starting the service:

1. Create a PostgreSQL database named `anime`.
2. Set the database username and password in `application.properties`.
3. Ensure the database schema and tables expected by the service already exist.

The service uses Hibernate's `ddl-auto=validate` setting, which checks the schema but does not create or update tables. CSV datasets are available under `data/`; the repository does not include an automated PostgreSQL import script.

### MongoDB

The rating service connects to `mongodb://127.0.0.1:27017/anime_ratings`. Start MongoDB before starting the service. Initial data, if needed, must be imported separately from the datasets under `data/mongo/`.

The following indexes can help common rating and recommendation queries:

```javascript
use anime_ratings

db.ratings.createIndex({ anime_id: 1, score: -1 })
db.ratings.createIndex({ anime_id: 1, username: 1 }, { unique: true })
db.recommendations.createIndex({ mal_id: 1 })
```

## Run locally

Start PostgreSQL and MongoDB first. Then run each application in a separate terminal, from the repository root.

### 1. Catalog service

```bash
cd solution/catalog-service
./gradlew bootRun
```

On Windows, use `.\gradlew.bat bootRun` from the `solution\catalog-service` directory.
The service listens on `http://localhost:8081`.

### 2. Rating service

```bash
cd solution/rating-service
npm install
npm start
```

The service listens on `http://localhost:3001`.

### 3. API gateway

```bash
cd solution/api-gateway
npm install
npm start
```

The gateway listens on `http://localhost:3000`.

### 4. Web client

```bash
cd solution/client
npm install
npm start
```

Open the application at `http://localhost:3030`.

## Useful links

- [Web application](http://localhost:3030)
- [API gateway](http://localhost:3000)
- [Gateway Swagger UI](http://localhost:3000/api-docs/)
- [Catalog service Swagger UI](http://localhost:8081/swagger-ui/index.html)
- [Rating service Swagger UI](http://localhost:3001/api-docs/)

These links are available when the corresponding services are running locally.

## Run tests

The catalog service tests can be run with:

```bash
cd solution/catalog-service
./gradlew test
```

## Configuration notes

- The client sends browser API requests to `http://localhost:3000`.
- The gateway connects to the catalog service at `localhost:8081` and the rating service at `localhost:3001`.
- The rating service connects to MongoDB at `127.0.0.1:27017`.
- The repository does not include a Docker Compose configuration; start the databases and application services separately.
- If you use different hosts or ports, update the corresponding service configuration and URLs.

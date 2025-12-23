# TWeb_Project_2025_Bubbico

## Database Setup

Required indexes for performance:

```javascript
// Run in Mongosh
use anime_ratings
db.ratings.createIndex({ anime_id: 1, score: -1 })
```

## Swagger on springboot server
http://localhost:8081/swagger-ui/index.html

## Swagger on mongoDB server
http://localhost:3001/api-docs/

## Swagger on main server
http://localhost:3000/api-docs/


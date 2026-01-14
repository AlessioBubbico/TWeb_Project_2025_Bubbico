# TWeb_Project_2025_Bubbico

## 🚀 Quick Access links
Ecco i link principali per accedere all'applicazione e alla documentazione:

* **💻 Frontend Client:** [http://localhost:3030](http://localhost:3030)
* **🌐 API Gateway:** [http://localhost:3000](http://localhost:3000)

---

## 🗺️ Service Map (Ports)
Riepilogo dei servizi attivi e delle relative porte:

| Servizio | Tecnologia | Porta  | Descrizione |
| :--- | :--- |:-------| :--- |
| **Client** | Express/HBS | `3030` | Interfaccia Utente (Frontend) |
| **API Gateway** | Express | `3000` | Punto di ingresso unico per le API |
| **Catalog Service** | Java Spring | `8081` | Gestione Dettagli Anime (SQL) |
| **Rating Service** | Node/Mongo | `3001` | Gestione Voti e Raccomandazioni |

---

## 📚 API Documentation (Swagger)
Documentazione tecnica per testare le API:

* **Main Gateway (Aggregated):** [http://localhost:3000/api-docs/](http://localhost:3000/api-docs/)
* **Spring Boot Server (Catalog):** [http://localhost:8081/swagger-ui/index.html](http://localhost:8081/swagger-ui/index.html)
* **MongoDB Server (Ratings/Recs):** [http://localhost:3001/api-docs/](http://localhost:3001/api-docs/)

---

## 🗄️ Database Setup

### MongoDB Indexes
Per migliorare le performance delle query, esegui questi comandi nella shell di Mongo (`mongosh`) o su Compass:

```javascript
use anime_ratings

// Indice per ordinare velocemente i voti per anime
db.ratings.createIndex({ anime_id: 1, score: -1 })

// Indice per le raccomandazioni (opzionale ma consigliato)
db.recommendations.createIndex({ mal_id: 1 })
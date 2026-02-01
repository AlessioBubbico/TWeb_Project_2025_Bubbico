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

La cartella `data` presente nel repository serve come punto di montaggio per i dataset.
Poiché i file CSV originali sono molto pesanti, **non sono inclusi** nel repository e vanno aggiunti manualmente.

### Struttura della Cartella Data
Per far funzionare l'applicazione, scaricare i dataset e posizionarli così:

```text
data/
├── mongo/
│   ├── favs.csv
│   ├── ratings.csv
│   ├── recommendations.csv
│   └── stats.csv
├── .gitkeep
├── character_anime_works.csv
├── character_nicknames.csv
├── characters.csv
├── details.csv
├── person_alternate_names.csv
├── person_anime_works.csv
├── person_details.csv
├── person_voice_works.csv
└── profiles.csv
```
### MongoDB Indexes & Performance
Per garantire che il sistema gestisca milioni di voti senza rallentamenti, è **fondamentale** creare i seguenti indici.
Possono essere eseguiti nella shell di Mongo (`mongosh`), direttamente dentro MongoDB Compass (Tab "Indexes") o come in questo caso nei file all'interno della cartella models del server "rating-server".
Sono ottimizzati per le operazioni più critiche del sistema di votazione e raccomandazione.

```javascript
use anime_ratings

// 1. Performance Liste & Ordinamento
// Serve per paginare velocemente le recensioni (ordinate per voto)
db.ratings.createIndex({ anime_id: 1, score: -1 });

// 2. Unicità Voto & Velocità Inserimento (CRITICO)
// Fondamentale per:
// - Impedire che un utente voti due volte lo stesso anime.
// - Rendere istantanea la verifica "l'utente ha già votato?".
// - Eliminare i rallentamenti durante il salvataggio (upsert).
db.ratings.createIndex({ anime_id: 1, username: 1 }, { unique: true });

// 3. Raccomandazioni (Opzionale)
// Migliora le performance delle raccomandazioni basate su mal_id
db.recommendations.createIndex({ mal_id: 1 });
```
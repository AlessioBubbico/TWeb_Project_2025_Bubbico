package it.unito.tweb.catalogservice.dto;

/**
 * Data Transfer Object representing a work (anime) associated with a person.
 */
public interface WorkDTO {
    String getTitle();      // Titolo Anime
    String getImage();      // Immagine Anime
    String getRole();       // Ruolo (es. "Director" o "Main")
    Integer getAnimeId();      // ID per il link
}
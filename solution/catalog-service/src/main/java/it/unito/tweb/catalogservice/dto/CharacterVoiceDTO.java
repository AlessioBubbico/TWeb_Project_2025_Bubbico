package it.unito.tweb.catalogservice.dto;

/**
 * Data Transfer Object representing a character voice associated with a person.
 *
 */
public interface CharacterVoiceDTO {
    String getLanguage();

    Integer getId();
    String getName();
    String getImage();
}
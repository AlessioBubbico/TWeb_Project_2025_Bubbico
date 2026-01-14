package it.unito.tweb.catalogservice.dto;
/**
 * Data Transfer Object representing a character role associated with a person.
 */
public interface CharacterRoleDTO {
    Integer getId();
    String getName();
    String getImage();
    String getRole(); // e.g., "Actor", "Director"
}
package it.unito.tweb.catalogservice.dto;

// DTO for retrieving character roles in a movie or series
public interface CharacterRoleDTO {
    Integer getId();
    String getName();
    String getImage();
    String getRole(); // e.g., "Actor", "Director"
}
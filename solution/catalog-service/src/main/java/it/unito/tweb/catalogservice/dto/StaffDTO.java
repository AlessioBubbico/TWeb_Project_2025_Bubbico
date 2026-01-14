package it.unito.tweb.catalogservice.dto;

/**
 * Data Transfer Object representing a staff member in the catalog service.
 */
public interface StaffDTO {
    Integer getId();
    String getName();
    String getImage();
    String getPosition();
}
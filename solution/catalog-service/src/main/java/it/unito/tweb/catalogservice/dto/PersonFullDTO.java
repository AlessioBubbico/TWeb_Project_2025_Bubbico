package it.unito.tweb.catalogservice.dto;

import it.unito.tweb.catalogservice.model.Person;
import java.util.List;

/**
 * Data Transfer Object representing a full person profile,
 * including alternate names, staff positions, and voice roles.
 */
public class PersonFullDTO {
    private Person person;
    private List<String> alternateNames;
    private List<WorkDTO> staffPositions;
    private List<WorkDTO> voiceRoles;

    public PersonFullDTO(Person person, List<String> alternateNames,
                         List<WorkDTO> staffPositions, List<WorkDTO> voiceRoles) {
        this.person = person;
        this.alternateNames = alternateNames;
        this.staffPositions = staffPositions;
        this.voiceRoles = voiceRoles;
    }

    public Person getPerson() { return person; }
    public List<String> getAlternateNames() { return alternateNames; }
    public List<WorkDTO> getStaffPositions() { return staffPositions; }
    public List<WorkDTO> getVoiceRoles() { return voiceRoles; }
}